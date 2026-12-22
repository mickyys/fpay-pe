import { Check } from "lucide-react";

const steps = ["Bolsa de compras", "Despacho", "Pago"];

export function Stepper() {
  return (
    <nav aria-label="Progreso de compra" className="mx-auto mt-5 w-full max-w-[980px]">
      <ol className="grid grid-cols-3">
        {steps.map((label, i) => {
          const current = i === steps.length - 1;
          return (
            <li key={label} aria-current={current ? "step" : undefined} className="relative flex flex-col items-center gap-2">
              {i > 0 && <span aria-hidden className="absolute top-[15px] h-0.5 bg-ck-pistachio" style={{ left: "calc(-50% + 16px)", right: "calc(50% + 16px)" }} />}
              <span className={`relative flex size-8 items-center justify-center rounded-full border-2 border-ck-pistachio text-base font-bold ${current ? "bg-white text-ck-pistachio" : "bg-ck-pistachio text-[#fcfef7]"}`}>
                {current ? i + 1 : <Check aria-hidden className="size-4" strokeWidth={3} />}
              </span>
              <span className={`text-base font-bold ${current ? "text-ck-ink" : "text-ck-gray"}`}>{label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
