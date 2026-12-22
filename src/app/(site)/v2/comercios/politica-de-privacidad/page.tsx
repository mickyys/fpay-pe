import type { Metadata } from "next";
import { LegalV2 } from "@/components/LegalV2";
import blocks from "@/content/privacidad.json";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function Page() {
  return <LegalV2 title="Política de privacidad" blocks={blocks as { t: "h" | "p" | "li"; text: string }[]} />;
}
