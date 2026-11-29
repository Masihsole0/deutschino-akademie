
"use client";

import type { ReactNode } from "react";

type Props = {
  href: string;
  ariaLabel: string;
  className: string;
  location: string;
  children: ReactNode;
};

export default function TrackedWhatsAppLink({
  href,
  ariaLabel,
  className,
  location,
  children,
}: Props) {
  const handleClick = () => {
    const gtag = (
      window as Window & {
        gtag?: (...args: unknown[]) => void;
      }
    ).gtag;

    gtag?.("event", "whatsapp_click", {
      event_category: "engagement",
      event_label: location,
      page_location: window.location.href,
    });
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={className}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
