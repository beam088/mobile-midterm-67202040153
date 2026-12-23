import { baht, DISCOUNT_MIN } from "@/lib/pricing.mjs";

function Row({ label, value, className = "" }) {
  return (
    <div className={`flex justify-between gap-3 ${className}`}>
      <dt>{label}</dt><dd className="shrink-0">{value}</dd>
    </div>
  );
}

export default function SummaryCard({ result }) {
  const { items, subtotal, discount, deliveryFee, total, deposit, balance } = result;
  return (
    <section className="rounded-2xl border border-stone-200 bg-white p-4">
      <ul className="space-y-1 border-b border-dashed border-stone-300 pb-3">
        {items.map((i) => (
          <li key={i.id} className="flex justify-between gap-3">
            <span>{i.name} × {i.qty}</span><span className="shrink-0">{baht(i.lineTotal)}</span>
          </li>
        ))}
      </ul>
      <dl className="space-y-1 pt-3">
        <Row label="ยอดรวมสินค้า" value={baht(subtotal)} />
        {discount > 0 ? (
          <Row label="ส่วนลด 10%" value={`-${baht(discount)}`} className="text-green-700" />
        ) : (
          <Row label="ส่วนลด" value={baht(0)} />
        )}
        {deliveryFee > 0 && <Row label="ค่าจัดส่ง" value={baht(deliveryFee)} />}
        <Row label="ยอดสุทธิ" value={baht(total)} className="border-t border-stone-200 pt-2 text-lg font-bold" />
        <Row label="มัดจำ 50% (ชำระตอนนี้)" value={baht(deposit)} className="font-bold text-berry" />
        <Row label="ยอดคงเหลือ (ชำระเมื่อรับสินค้า)" value={baht(balance)} />
      </dl>
      <p className={`mt-3 rounded-xl p-3 text-sm ${discount > 0 ? "bg-green-50 text-green-800" : "bg-cream text-amber-900"}`}>
        {discount > 0
          ? `🎉 ได้รับส่วนลด 10% เพราะยอดสินค้าครบ ${baht(DISCOUNT_MIN)}`
          : `ซื้อเพิ่มอีก ${baht(DISCOUNT_MIN - subtotal)} เพื่อรับส่วนลด 10%`}
      </p>
    </section>
  );
}
