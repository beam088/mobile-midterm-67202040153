"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import { useOrder } from "@/components/OrderProvider";
import { CATEGORIES, PRODUCTS, calculate, validateQty, baht } from "@/lib/pricing.mjs";

const METHODS = [
  { id: "pickup", label: "รับที่จุดจำหน่าย", icon: "🏪" },
  { id: "delivery", label: "จัดส่ง", icon: "🛵" },
];

export default function OrderPage() {
  const router = useRouter();
  const { order, update, setQty } = useOrder();
  const [formError, setFormError] = useState("");
  const result = calculate(order.quantities, order.method);

  function submit(e) {
    e.preventDefault();
    if (PRODUCTS.some((p) => validateQty(order.quantities[p.id]))) {
      return setFormError("กรุณาแก้ไขจำนวนสินค้าที่ไม่ถูกต้อง");
    }
    if (result.items.length === 0) {
      return setFormError("กรุณาเลือกสินค้าอย่างน้อย 1 ชิ้น (จำนวนต้องมากกว่า 0)");
    }
    setFormError("");
    update({ orderId: "" });
    router.push("/summary");
  }

  return (
    <>
      <Header step={1} title="เลือกสินค้า" />
      <form noValidate onSubmit={submit} className="flex flex-1 flex-col">
        <div className="flex-1 space-y-3 p-4">
          <fieldset>
            <legend className="mb-2 font-bold">วิธีรับสินค้า</legend>
            <div className="grid grid-cols-2 gap-3">
              {METHODS.map((m) => (
                <label key={m.id} className="flex min-h-12 cursor-pointer items-center justify-center gap-1 rounded-2xl border-2 border-stone-200 bg-white p-2 text-center has-checked:border-berry has-checked:bg-berry/5">
                  <input type="radio" name="method" className="sr-only" checked={order.method === m.id}
                    onChange={() => update({ method: m.id })} />
                  <span aria-hidden className="text-xl">{m.icon}</span>
                  <span className="text-sm font-bold">{m.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {CATEGORIES.map((category) => (
            <section key={category} className="rounded-2xl border border-stone-200 bg-white px-3 py-2">
              <h2 className="font-bold text-berry">{category}</h2>
              <ul className="divide-y divide-stone-100">
                {PRODUCTS.filter((p) => p.category === category).map((p) => (
                  <ProductCard key={p.id} product={p} value={order.quantities[p.id] ?? ""}
                    onChange={(v) => { setQty(p.id, v); setFormError(""); }} />
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="sticky bottom-0 border-t border-stone-200 bg-white p-4">
          {formError && <p role="alert" className="mb-2 text-sm text-red-700">⚠ {formError}</p>}
          <div className="mb-2 flex justify-between">
            <span>ยอดรวมสินค้า</span>
            <strong className="text-xl text-berry" aria-live="polite">{baht(result.subtotal)}</strong>
          </div>
          <button className="h-12 w-full rounded-xl bg-berry font-bold text-white active:opacity-80">ดูสรุปยอด</button>
        </div>
      </form>
    </>
  );
}
