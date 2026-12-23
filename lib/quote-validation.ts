import { coolants } from "@/data/coolants";
import { greases } from "@/data/greases";
import { oils } from "@/data/oils";
import { washerFluids } from "@/data/washerFluids";
import { QUOTE_LIMITS } from "@/lib/quote-limits";

export type QuoteRequest = {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  items: { name: string; size: string; quantity: number }[];
};

// The keys must match the slugs that the product pages put in the quote cart.
const catalog = new Map(
  [
    ...oils.map((p) => [p.slug, p] as const),
    ...greases.map((p) => [p.slug, p] as const),
    ...coolants.map((p) => [`kylarvatska-${p.slug}`, p] as const),
    ...washerFluids.map((p) => [`spolarvatska-${p.slug}`, p] as const),
  ].map(([slug, p]) => [slug, { name: p.name, sizes: p.sizes }]),
);

const EMAIL_PATTERN = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Returns the trimmed text, or null if it is not a string or is too long.
function text(value: unknown, maxLength: number) {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string" || value.length > maxLength) return null;
  return value.trim();
}

function singleLine(value: unknown, maxLength: number) {
  const result = text(value, maxLength);
  return result === null ? null : result.replace(/[\u0000-\u001f\u007f]+/g, " ");
}

export function parseQuoteRequest(body: unknown): QuoteRequest | null {
  if (!isRecord(body)) return null;

  const name = singleLine(body.name, QUOTE_LIMITS.name);
  const company = singleLine(body.company, QUOTE_LIMITS.company);
  const email = singleLine(body.email, QUOTE_LIMITS.email);
  const phone = singleLine(body.phone, QUOTE_LIMITS.phone);
  const message = text(body.message, QUOTE_LIMITS.message);

  if (!name || !company || !email || phone === null || message === null) {
    return null;
  }

  if (!EMAIL_PATTERN.test(email)) return null;

  const { items } = body;

  if (
    !Array.isArray(items) ||
    items.length === 0 ||
    items.length > QUOTE_LIMITS.items
  ) {
    return null;
  }

  const parsedItems: QuoteRequest["items"] = [];

  for (const item of items) {
    if (!isRecord(item)) return null;

    const { slug, size, quantity } = item;

    if (typeof slug !== "string" || typeof size !== "string") return null;

    const product = catalog.get(slug);

    if (!product || !product.sizes.includes(size)) return null;

    if (
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > QUOTE_LIMITS.quantity
    ) {
      return null;
    }

    parsedItems.push({ name: product.name, size, quantity });
  }

  return { name, company, email, phone, message, items: parsedItems };
}
