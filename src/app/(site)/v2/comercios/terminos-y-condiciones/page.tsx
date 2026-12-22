import type { Metadata } from "next";
import { LegalV2 } from "@/components/LegalV2";
import blocks from "@/content/terminos.json";

export const metadata: Metadata = { title: "Términos y condiciones de uso" };

export default function Page() {
  return <LegalV2 title="Términos y condiciones de uso" blocks={blocks as { t: "h" | "p" | "li"; text: string }[]} />;
}
