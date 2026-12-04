
"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function LanguageDirection() {
  const pathname = usePathname();

  useEffect(() => {
    const isEnglish =
      pathname === "/en" || pathname.startsWith("/en/");

    document.documentElement.lang = isEnglish ? "en" : "fa";
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
  }, [pathname]);

  return null;
}
