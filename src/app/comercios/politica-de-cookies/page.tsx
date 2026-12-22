import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import blocks from "@/content/cookies.json";

export const metadata: Metadata = { title: "Política de cookies" };

export default function Page() {
  return <Legal title="Política de cookies" blocks={blocks as { t: "h" | "p" | "li"; text: string }[]} />;
}
