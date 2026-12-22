import Image from "next/image";
import { asset } from "@/lib/site";
export function Logo({ className = "h-9 w-auto" }: { className?: string }) {
  return <Image src={asset("/img/fpay-logo-v1.svg")} alt="Fpay Perú" width={158} height={64} className={className} priority />;
}
