import { baht, validateQty, MAX_QTY } from "@/lib/pricing.mjs";

export default function ProductCard({ product, value, onChange }) {
  const error = validateQty(value);
  const qty = error ? 0 : Number(value || 0);
  const step = (d) => {
    const next = Math.min(MAX_QTY, Math.max(0, Math.floor(Number(value) || 0) + d));
    onChange(next === 0 ? "" : String(next));
  };
  const btn = "size-11 shrink-0 rounded-xl border border-berry text-xl font-bold text-berry active:bg-berry/10";

  return (
    <li className="py-2">
      <div className="flex items-center gap-2">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-lg bg-cream text-xl">{product.emoji}</span>
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-bold">{product.label}</h3>
          <p className="text-sm text-stone-600">{baht(product.price)}</p>
        </div>
        <button type="button" className={btn} onClick={() => step(-1)} aria-label={`ลด ${product.name}`}>−</button>
        <input
          type="number" inputMode="numeric" min="1" max={MAX_QTY} placeholder="0"
          aria-label={`จำนวน ${product.name}`} aria-invalid={!!error}
          value={value} onChange={(e) => onChange(e.target.value)}
          className={`h-11 w-14 shrink-0 rounded-xl border text-center text-lg ${error ? "border-red-600" : "border-stone-300"}`}
        />
        <button type="button" className={btn} onClick={() => step(1)} aria-label={`เพิ่ม ${product.name}`}>+</button>
      </div>
      {error && <p role="alert" className="mt-1 text-right text-sm text-red-700">⚠ {error}</p>}
    </li>
  );
}
