import { NextResponse } from "next/server";
import { Resend } from "resend";

type QuoteItem = {
  name: string;
  size: string;
  quantity: number;
};

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    const quoteEmail = process.env.QUOTE_EMAIL;

    if (!apiKey || !quoteEmail) {
      console.error("Quote email is not configured.");
      return NextResponse.json(
        { error: "Offertfunktionen är inte konfigurerad ännu." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const body = await request.json();

    const {
      name,
      company,
      email,
      phone,
      message,
      items,
    } = body;

    if (!name || !company || !email || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Obligatoriska uppgifter saknas." },
        { status: 400 }
      );
    }

    const productList = items
      .map(
        (item: QuoteItem) => `
          <div style="margin-bottom: 16px;">
            <strong>${item.name}</strong><br />
            Storlek: ${item.size}<br />
            Antal: ${item.quantity}
          </div>
        `
      )
      .join("");

    const { data, error } = await resend.emails.send({
      from: "HT Products <onboarding@resend.dev>",

      // Vi byter denna till företagets riktiga adress senare.
      to: [quoteEmail],

      replyTo: email,

      subject: `Ny offertförfrågan - ${company}`,

      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px;">
          <h1>Ny offertförfrågan</h1>

          <h2>Kunduppgifter</h2>

          <p>
            <strong>Namn:</strong> ${name}<br />
            <strong>Företag:</strong> ${company}<br />
            <strong>E-post:</strong> ${email}<br />
            <strong>Telefon:</strong> ${phone || "Ej angivet"}
          </p>

          <hr />

          <h2>Produkter</h2>

          ${productList}

          <hr />

          <h2>Meddelande</h2>

          <p>${message || "Inget meddelande angivet."}</p>
        </div>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { error: "Kunde inte skicka offertförfrågan." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error("Quote API error:", error);

    return NextResponse.json(
      { error: "Något gick fel." },
      { status: 500 }
    );
  }
}
