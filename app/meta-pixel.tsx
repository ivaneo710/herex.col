"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Meta dataset "DATOS DE HEREX" (business portfolio Herex, ad account 3193332954023406).
export const META_PIXEL_ID = "1081120314255601";

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

export function trackMetaEvent(event: string, params?: Record<string, unknown>) {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", event, params);
  }
}

// The base pixel (init + first PageView) loads synchronously from <head> in layout.tsx,
// so fbq is always defined before any component mounts and mount-time events
// (InitiateCheckout, Purchase) fire reliably. This component only handles the
// single-page-app route changes and the WhatsApp-click Contact event.
export function MetaPixel() {
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    trackMetaEvent("PageView");
  }, [pathname]);

  // Count every WhatsApp click (wa.me / api.whatsapp.com links) as a Contact lead.
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.href || "";
      if (/(^https?:\/\/)?(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(href)) {
        trackMetaEvent("Contact", { content_name: "WhatsApp" });
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
