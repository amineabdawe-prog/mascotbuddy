"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { emitMascotEvent } from "@/lib/mascotEvents";

export default function PageReady() {
  const pathname = usePathname();
  const lastPathname = useRef<string | null>(null);

  useEffect(() => {
    if (pathname === lastPathname.current) return;
    lastPathname.current = pathname;
    emitMascotEvent("page:ready", { pathname });
  }, [pathname]);

  return null;
}
