import Link from "next/link";

const STEPS = ["สั่งซื้อ", "สรุปยอด", "ยืนยัน"];

export default function Header({ step, title, back }) {
  return (
    <header className="bg-berry px-4 pb-4 pt-3 text-white">
      <div className="flex min-h-11 items-center gap-2">
        {back && (
          <Link href={back} aria-label="ย้อนกลับ" className="-ml-2 grid size-11 shrink-0 place-items-center text-2xl">
            ‹
          </Link>
        )}
        <div className="min-w-0">
          <p className="text-xs opacity-80">STVC New Year Treats</p>
          <h1 className="text-xl font-bold">{title}</h1>
        </div>
      </div>
      <ol className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i + 1 === step ? "step" : undefined}
              className={`border-t-4 pt-1 ${i + 1 <= step ? "border-gold" : "border-white/30 opacity-60"}`}>
            {i + 1}. {label}
          </li>
        ))}
      </ol>
    </header>
  );
}
