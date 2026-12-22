import type { Metadata } from "next";
import { LegalV2 } from "@/components/LegalV2";
import blocks from "@/content/cookies.json";

export const metadata: Metadata = { title: "Política de cookies" };

export default function Page() {
  return <LegalV2 title="Política de cookies" blocks={blocks as { t: "h" | "p" | "li"; text: string }[]} />;
}
