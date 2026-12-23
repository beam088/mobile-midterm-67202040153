export const CATEGORIES = ["เค้ก", "คุกกี้คอร์นเฟลก", "คุกกี้ธัญพืช"];

export const PRODUCTS = [
  { id: "jam-cake", category: "เค้ก", name: "เค้กแยม", label: "เค้กแยม", unit: "ก้อน", price: 200, emoji: "🍓" },
  { id: "cream-cake", category: "เค้ก", name: "เค้กครีม", label: "เค้กครีม", unit: "ก้อน", price: 200, emoji: "🎂" },
  { id: "milk-cake", category: "เค้ก", name: "เค้กนมสด", label: "เค้กนมสด", unit: "ก้อน", price: 220, emoji: "🥛" },
  { id: "cornflake-190", category: "คุกกี้คอร์นเฟลก", name: "คุกกี้คอร์นเฟลก 190 กรัม", label: "ขนาด 190 กรัม", unit: "ถุง", price: 100, emoji: "🍪" },
  { id: "cornflake-280", category: "คุกกี้คอร์นเฟลก", name: "คุกกี้คอร์นเฟลก 280 กรัม", label: "ขนาด 280 กรัม", unit: "ถุง", price: 150, emoji: "🍪" },
  { id: "grain-190", category: "คุกกี้ธัญพืช", name: "คุกกี้ธัญพืช 190 กรัม", label: "ขนาด 190 กรัม", unit: "ถุง", price: 100, emoji: "🌾" },
  { id: "grain-280", category: "คุกกี้ธัญพืช", name: "คุกกี้ธัญพืช 280 กรัม", label: "ขนาด 280 กรัม", unit: "ถุง", price: 150, emoji: "🌾" },
];

export const DISCOUNT_MIN = 500;     // ยอดสินค้าขั้นต่ำที่ได้ส่วนลด
export const DISCOUNT_RATE = 0.1;    // ลด 10%
export const DEPOSIT_RATE = 0.5;     // มัดจำ 50%
export const DELIVERY_FEE = 40;      // ค่าจัดส่ง (ตั้งเป็น 0 ได้)
export const MAX_QTY = 99;

// คืนข้อความ error ของช่องจำนวน ("" = ถูกต้อง หรือยังไม่ได้กรอก)
export function validateQty(value) {
  if (value === "" || value === undefined) return "";
  const n = Number(value);
  if (!Number.isFinite(n)) return "กรุณากรอกตัวเลข";
  if (n < 0) return "จำนวนต้องไม่ติดลบ";
  if (n === 0) return "จำนวนต้องมากกว่า 0";
  if (!Number.isInteger(n)) return "กรุณากรอกจำนวนเต็ม";
  if (n > MAX_QTY) return `สั่งได้ไม่เกิน ${MAX_QTY} ต่อรายการ`;
  return "";
}

export function calculate(quantities, method) {
  const items = PRODUCTS.flatMap((p) => {
    const raw = quantities[p.id];
    if (raw === undefined || raw === "" || validateQty(raw)) return [];
    const qty = Number(raw);
    return [{ ...p, qty, lineTotal: qty * p.price }];
  });
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  // เงื่อนไขส่วนลด: ยอดสินค้าตั้งแต่ 500 บาทขึ้นไป ลด 10% (ไม่รวมค่าส่ง)
  const discount = subtotal >= DISCOUNT_MIN ? Math.round(subtotal * DISCOUNT_RATE * 100) / 100 : 0;
  const deliveryFee = method === "delivery" && subtotal > 0 ? DELIVERY_FEE : 0;
  const total = subtotal - discount + deliveryFee;
  const deposit = Math.ceil(total * DEPOSIT_RATE);
  const balance = Math.round((total - deposit) * 100) / 100;
  return { items, subtotal, discount, deliveryFee, total, deposit, balance };
}

export const baht = (n) => `฿${n.toLocaleString("th-TH", { maximumFractionDigits: 2 })}`;
