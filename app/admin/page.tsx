import { redirect } from "next/navigation";
import AddItemForm from "@/components/admin/AddItemForm";
import StockRow, { type StockItem } from "@/components/admin/StockRow";
import { isAdmin, isAdminConfigured } from "@/lib/admin-auth";
import { getPool, isDatabaseConfigured } from "@/lib/db";
import { getCatalogEntries, stockKey } from "@/lib/catalog";
import { logout } from "./actions";

export const dynamic = "force-dynamic";

function Notice({ children }: { children: React.ReactNode }) {
  return <p className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 leading-7 text-slate-400">{children}</p>;
}

const HEAD = ["Produkt", "Förpackning", "Antal", "Justera", "Varna under", ""];

function StockTable({ title, rows, removable }: { title: string; rows: StockItem[]; removable: boolean }) {
  return (
    <div className="mt-8">
      <h2 className="mb-3 text-xl font-semibold text-white">{title}</h2>
      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/5 shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="text-slate-500">
              {HEAD.map((h, i) => (
                <th key={i} className="px-3 py-4 font-medium first:px-5">{h || <span className="sr-only">Ta bort</span>}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((item, i) => (
              <StockRow key={`${item.name}-${item.size}`} item={item} showName={i === 0 || rows[i - 1].name !== item.name} removable={removable} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default async function AdminPage() {
  if (!isAdminConfigured() || !(await isAdmin())) redirect("/admin/login");

  let stored: StockItem[] = [];
  let dbError = false;

  if (isDatabaseConfigured()) {
    try {
      const result = await getPool().query<StockItem>(
        "SELECT id, name, size, category, quantity, min_level FROM inventory_items",
      );
      stored = result.rows;
    } catch {
      dbError = true;
    }
  }

  // Hela sortimentet visas automatiskt; saldo 0 tills du fyller i det.
  const byKey = new Map(stored.map((row) => [stockKey(row.name, row.size), row]));
  const catalog = getCatalogEntries();
  const catalogKeys = new Set(catalog.map((entry) => stockKey(entry.name, entry.size)));

  const catalogRows: StockItem[] = catalog.map(
    (entry) => byKey.get(stockKey(entry.name, entry.size)) ?? { id: null, ...entry, quantity: 0, min_level: 0 },
  );
  const categories = [...new Set(catalog.map((entry) => entry.category))];
  const extraRows = stored.filter((row) => !catalogKeys.has(stockKey(row.name, row.size)));

  const allRows = [...catalogRows, ...extraRows];
  const totalUnits = allRows.reduce((sum, item) => sum + item.quantity, 0);
  const inStock = allRows.filter((item) => item.quantity > 0).length;
  const low = allRows.filter((item) => item.quantity > 0 && item.min_level > 0 && item.quantity <= item.min_level);
  const out = catalogRows.filter((item) => item.quantity === 0).length;

  return (
    <main className="min-h-screen">
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Ägare</p>
            <h1 className="mt-2 text-4xl font-bold text-white">Lager</h1>
            <p className="mt-2 text-slate-400">Hela sortimentet visas automatiskt. Fyll bara i hur många du har.</p>
          </div>
          <form action={logout}>
            <button type="submit" className="rounded-xl border border-white/10 bg-white px-5 py-2.5 text-sm font-semibold text-white transition hover:border-blue-500">Logga ut</button>
          </form>
        </div>

        {!isDatabaseConfigured() ? (
          <Notice>Databasen är inte ansluten. Sätt miljövariabeln <code>DATABASE_URL</code> och kör <code>db/schema.sql</code> mot databasen.</Notice>
        ) : dbError ? (
          <Notice>Kunde inte läsa från databasen. Kontrollera <code>DATABASE_URL</code>, brandväggsreglerna i Azure och att <code>db/schema.sql</code> har körts.</Notice>
        ) : (
          <>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["Varianter i lager", inStock, false],
                ["Enheter totalt", totalUnits, false],
                ["Lågt saldo", low.length, low.length > 0],
                ["Slut i lager", out, false],
              ].map(([term, value, warn]) => (
                <div key={String(term)} className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-sm">
                  <dt className="text-sm text-slate-500">{term}</dt>
                  <dd className={`mt-1 text-3xl font-bold ${warn ? "text-red-400" : "text-white"}`}>{value}</dd>
                </div>
              ))}
            </dl>

            {categories.map((category) => (
              <StockTable key={category} title={category} rows={catalogRows.filter((row) => row.category === category)} removable={false} />
            ))}

            {extraRows.length > 0 && <StockTable title="Övriga varor" rows={extraRows} removable />}

            <details className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-sm">
              <summary className="cursor-pointer font-semibold text-white">Lägg till vara som inte finns i sortimentet</summary>
              <div className="mt-5"><AddItemForm /></div>
            </details>
          </>
        )}
      </section>
    </main>
  );
}
