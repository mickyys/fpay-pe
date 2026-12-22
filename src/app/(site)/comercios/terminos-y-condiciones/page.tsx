import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import blocks from "@/content/terminos.json";

export const metadata: Metadata = { title: "Términos y condiciones de uso" };

export default function Page() {
  return <Legal title="Términos y condiciones de uso" blocks={blocks as { t: "h" | "p" | "li"; text: string }[]} />;
}
