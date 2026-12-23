import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getClientIp } from "@/lib/client-ip";
import { defangLinks } from "@/lib/defang-links";
import { parseQuoteRequest } from "@/lib/quote-validation";
import { isRateLimited } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 64 * 1024;
const TEN_MINUTES = 10 * 60 * 1000;
const ONE_HOUR = 60 * 60 * 1000;

function errorResponse(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// For free text from the visitor.
function safeText(value: string) {
  return escapeHtml(defangLinks(value));
}

// Browsers always send Origin on a POST, so this blocks other websites from
// submitting the form through their visitors' browsers.
function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");

  try {
    return !!origin && new URL(origin).host === host;
  } catch {
    return false;
  }
}

// Stops reading as soon as the body is too large.
async function readBody(request: Request) {
  if (!request.body) return "";

  const decoder = new TextDecoder();
  let size = 0;
  let result = "";

  const reader = request.body.getReader();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    size += value.byteLength;

    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }

    result += decoder.decode(value, { stream: true });
  }

  return result + decoder.decode();
}

export async function POST(request: Request) {
  try {
    if (!isSameOrigin(request)) {
      return errorResponse("Otillåten förfrågan.", 403);
    }

    if (!request.headers.get("content-type")?.startsWith("application/json")) {
      return errorResponse("Fel innehållstyp.", 415);
    }

    if (isRateLimited(`ip:${getClientIp(request)}`, 5, TEN_MINUTES)) {
      return errorResponse("För många förfrågningar. Försök igen senare.", 429);
    }

    const rawBody = await readBody(request);

    if (rawBody === null) {
      return errorResponse("Förfrågan är för stor.", 413);
    }

    let body: unknown;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return errorResponse("Ogiltig förfrågan.", 400);
    }

    // Honeypot: people never see this field, so a value means it is a bot.
    if ((body as { hpField?: unknown } | null)?.hpField) {
      return NextResponse.json({ success: true });
    }

    const quote = parseQuoteRequest(body);

    if (!quote) {
      return errorResponse("Uppgifterna saknas eller är ogiltiga.", 400);
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.QUOTE_EMAIL;

    if (!apiKey || !recipient) {
      console.error("RESEND_API_KEY or QUOTE_EMAIL is not set.");
      return errorResponse("Offertfunktionen är inte konfigurerad ännu.", 503);
    }

    // Protects the inbox and the Resend quota against many IP addresses.
    if (isRateLimited("global", 50, ONE_HOUR)) {
      return errorResponse("För många förfrågningar. Försök igen senare.", 429);
    }

    const productList = quote.items
      .map(
        (item) => `
          <div style="margin-bottom: 16px;">
            <strong>${escapeHtml(item.name)}</strong><br />
            Storlek: ${escapeHtml(item.size)}<br />
            Antal: ${item.quantity}
          </div>
        `
      )
      .join("");

    const { error } = await new Resend(apiKey).emails.send({
      from: "HT Products <onboarding@resend.dev>",

      // Vi byter denna till företagets riktiga adress senare.
      to: [recipient],

      replyTo: quote.email,

      subject: `Ny offertförfrågan - ${defangLinks(quote.company)}`,

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h1>Ny offertförfrågan</h1>

          <h2>Kunduppgifter</h2>

          <p>
            <strong>Namn:</strong> ${safeText(quote.name)}<br />
            <strong>Företag:</strong> ${safeText(quote.company)}<br />
            <strong>E-post:</strong> ${escapeHtml(quote.email)}<br />
            <strong>Telefon:</strong> ${safeText(quote.phone || "Ej angivet")}
          </p>

          <hr />

          <h2>Produkter</h2>

          ${productList}

          <hr />

          <h2>Meddelande</h2>

          <p style="white-space: pre-wrap;">${safeText(
            quote.message || "Inget meddelande angivet."
          )}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return errorResponse("Kunde inte skicka offertförfrågan.", 500);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Quote API error:", error);
    return errorResponse("Något gick fel.", 500);
  }
}
