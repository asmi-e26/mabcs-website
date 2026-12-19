"use client";

import { useQuote } from "@/context/QuoteContext";

/** Full-card link that jumps to the form with this service pre-selected. */
export default function ServiceQuoteLink({ service }: { service: string }) {
  const { setService } = useQuote();
  return (
    <a className="quote-link" href="/#contact" onClick={() => setService(service)}>
      <span>Get a quote for {service}</span>
    </a>
  );
}
