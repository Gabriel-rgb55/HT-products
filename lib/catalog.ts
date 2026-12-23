import { coolants } from "@/data/coolants";
import { greases } from "@/data/greases";
import { oils } from "@/data/oils";
import { washerFluids } from "@/data/washerFluids";

export type CatalogEntry = { name: string; size: string; category: string };

// "Förfrågan" betyder att förpackningsstorlek saknas i sortimentet; lagras som tom storlek.
const normalizeSize = (size: string) => (size === "Förfrågan" ? "" : size);

const groups: [string, { name: string; sizes: string[] }[]][] = [
  ["Oljor", oils],
  ["Smörjfett", greases],
  ["Spolarvätska", washerFluids],
  ["Kylarvätska", coolants],
];

// Alla produkter och förpackningar i sortimentet, så att lagret fylls i automatiskt.
export function getCatalogEntries(): CatalogEntry[] {
  return groups.flatMap(([category, products]) =>
    products.flatMap((product) =>
      product.sizes.map((size) => ({ name: product.name, size: normalizeSize(size), category })),
    ),
  );
}

export const stockKey = (name: string, size: string) => `${name}\u0000${size}`;
