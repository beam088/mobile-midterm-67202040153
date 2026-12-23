"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import SummaryCard from "@/components/SummaryCard";
import { useOrder } from "@/components/OrderProvider";
import { calculate, baht } from "@/lib/pricing.mjs";

const field = "mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-base";

export default function SummaryPage() {
  const router = useRouter();
  const { order, ready, update } = useOrder();
  const [error, setError] = useState("");
  const result = calculate(order.quantities, order.method);
  const delivery = order.method === "delivery";

  if (!ready) return <p className="p-4">กำลังโหลด…</p>;
  if (result.items.length === 0) {
    return (
      <>
        <Header step={2} title="สรุปยอด" back="/" />
        <div className="p-4 text-center">
          <p className="py-8">ยังไม่มีสินค้าในรายการ</p>
          <Link href="/" className="grid h-12 place-items-center rounded-xl bg-berry font-bold text-white">ไปเลือกสินค้า</Link>
        </div>
      </>
    );
  }

  function submit(e) {
    e.preventDefault();
    if (!order.name.trim()) return setError("กรุณากรอกชื่อผู้สั่ง");
    if (!/^0\d{8,9}$/.test(order.phone)) return setError("กรุณากรอกเบอร์โทร 9–10 หลัก ขึ้นต้นด้วย 0");
    if (delivery && !order.address.trim()) return setError("กรุณากรอกที่อยู่จัดส่ง");
    const d = new Date();
    const date = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("");
    const code = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
    update({ orderId: `STVC-${date}-${code}` });
    router.push("/confirm");
  }

  return (
    <>
      <Header step={2} title="สรุปยอดและการชำระ" back="/" />
      <form noValidate onSubmit={submit} className="flex flex-1 flex-col">
        <div className="flex-1 space-y-4 p-4">
          <SummaryCard result={result} />
          <section className="space-y-3">
            <h2 className="font-bold">ข้อมูลผู้สั่ง · {delivery ? "จัดส่ง" : "รับที่จุดจำหน่าย"}</h2>
            <label className="block text-sm">ชื่อ-นามสกุล
              <input className={field} autoComplete="name" value={order.name} onChange={(e) => update({ name: e.target.value })} />
            </label>
            <label className="block text-sm">เบอร์โทรศัพท์
              <input className={field} type="tel" inputMode="numeric" autoComplete="tel" value={order.phone}
                onChange={(e) => update({ phone: e.target.value.replace(/\D/g, "").slice(0, 10) })} />
            </label>
            {delivery && (
              <label className="block text-sm">ที่อยู่จัดส่ง
                <textarea className={field} rows={3} autoComplete="street-address" value={order.address}
                  onChange={(e) => update({ address: e.target.value })} />
              </label>
            )}
          </section>
        </div>
        <div className="sticky bottom-0 border-t border-stone-200 bg-white p-4">
          {error && <p role="alert" className="mb-2 text-sm text-red-700">⚠ {error}</p>}
          <button className="h-12 w-full rounded-xl bg-berry font-bold text-white active:opacity-80">
            ยืนยันคำสั่งจอง · มัดจำ {baht(result.deposit)}
          </button>
        </div>
      </form>
    </>
  );
}
