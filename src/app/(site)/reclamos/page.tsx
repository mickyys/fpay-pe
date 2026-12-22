import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ClaimsForm } from "@/components/ClaimsForm";

export const metadata: Metadata = { title: "Libro de reclamaciones" };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Atención al usuario" title="Libro de reclamaciones">Digital Payments Perú S.A.C. · RUC 20605857605 · Av. Paseo de la República 3220, San Isidro, Lima, Perú.</PageHero>
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6"><ClaimsForm /></section>
    </>
  );
}
