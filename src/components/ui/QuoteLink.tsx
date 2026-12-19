"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useQuote } from "@/context/QuoteContext";

type Props = {
  service?: string;
  href?: string;
  className?: string;
  children: ReactNode;
};

/** Goes to the quote form and pre-selects the service */
export default function QuoteLink({
  service,
  href = "/contact-us/#contact",
  className = "btn btn-primary",
  children,
}: Props) {
  const { setService } = useQuote();
  return (
    <Link href={href} className={className} onClick={() => service && setService(service)}>
      {children}
    </Link>
  );
}