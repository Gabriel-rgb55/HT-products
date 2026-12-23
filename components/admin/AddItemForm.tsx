"use client";

import { useActionState, useEffect, useRef } from "react";
import { addItem } from "@/app/admin/actions";

const field = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500";
const label = "mb-1.5 block text-sm font-medium text-slate-300";

export default function AddItemForm() {
  const [state, action, pending] = useActionState(addItem, undefined);
  const formRef = useRef<HTMLFormElement>(null);
  const wasPending = useRef(false);

  // Töm formuläret när en sparning gått bra.
  useEffect(() => {
    if (wasPending.current && !pending && !state?.error) formRef.current?.reset();
    wasPending.current = pending;
  }, [pending, state]);

  return (
    <form ref={formRef} action={action} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-white">Lägg till vara</h2>
      <p className="mt-1 text-sm text-slate-400">Finns varan redan med samma namn och storlek läggs antalet till på befintligt saldo.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-2">
          <label htmlFor="name" className={label}>Produkt</label>
          <input id="name" name="name" required maxLength={120} placeholder="t.ex. CONCEPT SE-C 0W/20" className={field} />
        </div>
        <div>
          <label htmlFor="size" className={label}>Förpackning</label>
          <input id="size" name="size" maxLength={40} placeholder="t.ex. 20 L" className={field} />
        </div>
        <div>
          <label htmlFor="category" className={label}>Kategori</label>
          <input id="category" name="category" maxLength={60} placeholder="t.ex. Oljor" className={field} />
        </div>
        <div>
          <label htmlFor="quantity" className={label}>Antal</label>
          <input id="quantity" name="quantity" type="number" min={0} step={1} defaultValue={0} required className={field} />
        </div>
        <div>
          <label htmlFor="min_level" className={label}>Varna under</label>
          <input id="min_level" name="min_level" type="number" min={0} step={1} defaultValue={0} required className={field} />
        </div>
      </div>

      {state?.error && <p role="alert" className="mt-4 text-sm text-red-400">{state.error}</p>}

      <button type="submit" disabled={pending} className="mt-5 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50">
        {pending ? "Sparar..." : "Lägg till"}
      </button>
    </form>
  );
}
