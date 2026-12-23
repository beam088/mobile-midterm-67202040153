# STVC New Year Treats Mobile

เว็บแอป Mobile-First สำหรับจองเบเกอรี่เทศกาลปีใหม่ (Next.js App Router + Tailwind CSS)

| รายการ | ข้อมูล |
| --- | --- |
| ชื่อ-สกุล | ศิริรัตน์ พรมเกิด |
| รหัสนักศึกษา | 67202040153 |
| ลิงก์ Figma | https://www.figma.com/design/QkBnHX7xuLPj77DEqo786T/Untitled?node-id=0-1&t=choOGuBmrMg3dyk5-1 |
| ลิงก์เว็บ (Vercel) | https://mobile-midterm-67202040153.vercel.app |

## หน้าจอ
- `/` เลือกสินค้า กรอกจำนวน และเลือกวิธีรับสินค้า
- `/summary` ยอดรวม ส่วนลด มัดจำ/คงเหลือ และข้อมูลผู้สั่ง
- `/confirm` รหัสคำสั่งซื้อและสถานะ

## เงื่อนไขการคำนวณ
- ยอดรวมสินค้า = ผลรวมของ (จำนวน × ราคาต่อหน่วย)
- ยอดสินค้าตั้งแต่ 500 บาท ลด 10%
- จัดส่งมีค่าบริการ 40 บาท (ไม่นำมาคิดส่วนลด)
- มัดจำ 50% ของยอดสุทธิ (ปัดขึ้นเป็นบาท) ที่เหลือชำระเมื่อรับสินค้า
- จำนวนต้องเป็นจำนวนเต็ม 1–99 ค่าติดลบหรือ 0 จะมีข้อความแจ้งเตือน

## Component
`components/ProductCard.jsx`, `components/SummaryCard.jsx`, `components/Header.jsx`, `components/OrderProvider.jsx`

## การรันในเครื่อง
```bash
npm install
npm run dev     # http://localhost:3000
npm test        # ทดสอบการคำนวณ
npm run build
```

แอปนี้เป็นต้นแบบ: ข้อมูลเก็บในเบราว์เซอร์เท่านั้น ไม่มีฐานข้อมูลหรือระบบรับชำระเงิน

## การออกแบบ
ไฟล์ Wireframe และ Mockup (390×844) อยู่ในโฟลเดอร์ `design/`
