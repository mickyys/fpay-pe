"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export const isV2 = (pathname: string) => pathname === "/v2" || pathname.startsWith("/v2/");

export default function SiteLink({ href, ...props }: ComponentProps<typeof Link>) {
  const v2 = isV2(usePathname());
  const target = v2 && typeof href === "string" && href.startsWith("/") && !href.startsWith("//") && !/\.[a-z0-9]+$/i.test(href) ? `/v2${href === "/" ? "" : href}` : href;
  return <Link href={target} {...props} />;
}
