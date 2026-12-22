"use client";
import { usePathname } from "next/navigation";
import { isV2 } from "./SiteLink";

export function ThemeScope({ children }: { children: React.ReactNode }) {
  const v2 = isV2(usePathname());
  return <div data-theme={v2 ? "v2" : undefined} className="v2-scope flex min-h-full flex-1 flex-col">{children}</div>;
}
