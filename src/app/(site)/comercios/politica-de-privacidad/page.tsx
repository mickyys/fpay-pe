import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import blocks from "@/content/privacidad.json";

export const metadata: Metadata = { title: "Política de privacidad" };

export default function Page() {
  return <Legal title="Política de privacidad" blocks={blocks as { t: "h" | "p" | "li"; text: string }[]} />;
}
