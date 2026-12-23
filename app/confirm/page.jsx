"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import SummaryCard from "@/components/SummaryCard";
import { useOrder } from "@/components/OrderProvider";
import { calculate } from "@/lib/pricing.mjs";

export default function ConfirmPage() {
  const router = useRouter();
  const { order, ready, reset } = useOrder();
  const result = calculate(order.quantities, order.method);

  if (!ready) return <p className="p-4">กำลังโหลด…</p>;
  if (!order.orderId || result.items.length === 0) {
    return (
      <>
        <Header step={3} title="ยืนยันคำสั่งซื้อ" back="/" />
        <div className="p-4 text-center">
          <p className="py-8">ยังไม่มีคำสั่งซื้อที่ยืนยัน</p>
          <Link href="/" className="grid h-12 place-items-center rounded-xl bg-berry font-bold text-white">ไปหน้าสั่งซื้อ</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <Header step={3} title="ยืนยันคำสั่งซื้อ" />
      <div className="flex-1 space-y-4 p-4">
        <section className="rounded-2xl border border-stone-200 bg-white p-4 text-center">
          <p aria-hidden className="text-5xl">✅</p>
          <h2 className="mt-2 text-lg font-bold">รับคำสั่งจองแล้ว</h2>
          <p className="mt-2 text-sm text-stone-600">รหัสคำสั่งซื้อ</p>
          <p className="break-all text-2xl font-bold tracking-wide text-berry">{order.orderId}</p>
          <p className="mt-3 inline-block rounded-full bg-cream px-4 py-1 text-sm font-bold text-amber-900">สถานะ: รอชำระมัดจำ</p>
          <p className="mt-3 text-sm text-stone-600">
            {order.name} · {order.phone}<br />
            {order.method === "delivery" ? `จัดส่ง: ${order.address}` : "รับที่จุดจำหน่าย"}
          </p>
        </section>
        <SummaryCard result={result} />
      </div>
      <div className="sticky bottom-0 border-t border-stone-200 bg-white p-4">
        <button type="button" onClick={() => { reset(); router.push("/"); }}
          className="h-12 w-full rounded-xl border-2 border-berry font-bold text-berry">สั่งรายการใหม่</button>
      </div>
    </>
  );
}
