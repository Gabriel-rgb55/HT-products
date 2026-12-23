import DeleteButton from "@/components/admin/DeleteButton";
import { adjustQuantity, deleteItem, setMinLevel, setQuantity } from "@/app/admin/actions";

export type StockItem = {
  id: number | null;
  name: string;
  size: string;
  category: string;
  quantity: number;
  min_level: number;
};

const stepBtn = "flex h-9 min-w-9 items-center justify-center rounded-lg border border-white/10 bg-white px-2 text-sm font-semibold text-white transition hover:border-blue-500";
const smallInput = "h-9 w-20 rounded-lg border border-white/10 bg-white/5 px-2 text-white outline-none focus:border-blue-500";
const okBtn = "h-9 rounded-lg border border-white/10 bg-white px-3 text-xs font-semibold text-white transition hover:border-blue-500";

function Identity({ item }: { item: StockItem }) {
  return (
    <>
      <input type="hidden" name="name" value={item.name} />
      <input type="hidden" name="size" value={item.size} />
      <input type="hidden" name="category" value={item.category} />
    </>
  );
}

export default function StockRow({ item, showName, removable }: { item: StockItem; showName: boolean; removable: boolean }) {
  const isOut = item.quantity === 0;
  const isLow = !isOut && item.min_level > 0 && item.quantity <= item.min_level;
  const label = `${item.name} ${item.size}`.trim();
  const key = `${item.name}-${item.size}`.replace(/\W+/g, "-");

  return (
    <tr className={`border-white/10 ${showName ? "border-t" : ""}`}>
      <td className="px-5 py-3 font-semibold text-white">{showName ? item.name : ""}</td>
      <td className="px-3 py-3 text-slate-300">{item.size || "–"}</td>
      <td className="px-3 py-3">
        <span className={`text-lg font-bold ${isOut ? "text-slate-500" : isLow ? "text-red-400" : "text-white"}`}>{item.quantity}</span>
        {isLow && <span className="ml-2 text-xs font-semibold text-red-400">Lågt</span>}
      </td>
      <td className="px-3 py-3">
        <div className="flex items-center gap-2">
          {[-10, -1, 1, 10].map((delta) => (
            <form key={delta} action={adjustQuantity}>
              <Identity item={item} />
              <input type="hidden" name="delta" value={delta} />
              <button type="submit" aria-label={`${delta > 0 ? "Öka" : "Minska"} ${label} med ${Math.abs(delta)}`} className={stepBtn}>
                {delta > 0 ? `+${delta}` : `−${Math.abs(delta)}`}
              </button>
            </form>
          ))}
          <form action={setQuantity} className="ml-2 flex items-center gap-2">
            <Identity item={item} />
            <label className="sr-only" htmlFor={`q-${key}`}>Sätt antal för {label}</label>
            <input id={`q-${key}`} name="quantity" type="number" min={0} step={1} required placeholder="Sätt" className={smallInput} />
            <button type="submit" className={okBtn}>OK</button>
          </form>
        </div>
      </td>
      <td className="px-3 py-3">
        <form action={setMinLevel} className="flex items-center gap-2">
          <Identity item={item} />
          <label className="sr-only" htmlFor={`m-${key}`}>Varna under, {label}</label>
          <input id={`m-${key}`} name="min_level" type="number" min={0} step={1} required defaultValue={item.min_level} className={smallInput} />
          <button type="submit" className={okBtn}>OK</button>
        </form>
      </td>
      <td className="px-5 py-3 text-right">
        {removable && item.id !== null && (
          <form action={deleteItem}>
            <input type="hidden" name="id" value={item.id} />
            <DeleteButton label={label} />
          </form>
        )}
      </td>
    </tr>
  );
}
