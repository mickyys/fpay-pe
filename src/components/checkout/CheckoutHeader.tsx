import Image from "next/image";
import { asset } from "@/lib/site";

export function CheckoutHeader() {
  return (
    <header className="h-20 bg-[#fcfcfc]">
      <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between px-6 lg:px-0">
        <span className="flex h-20 w-[50px] items-center justify-center bg-ck-lime">
          <Image src={asset("/img/fpay-logo-v1.svg")} alt="Fpay" width={34} height={34} className="brightness-0 invert" />
        </span>
        <p className="text-right text-sm leading-[17px] tracking-[0.25px]">
          ¿Necesitas ayuda?<br />Llámanos al 600 380
        </p>
      </div>
    </header>
  );
}
