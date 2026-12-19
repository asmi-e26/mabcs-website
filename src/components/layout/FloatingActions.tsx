"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { contact, whatsappLink } from "@/data/contact";
import { cn } from "@/lib/cn";

export default function FloatingActions() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = document.getElementById("contact");
    if (!el) {
      setHidden(false);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setHidden(entry.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [pathname]);

  return (
    <div className={cn("float-actions", hidden && "is-hidden")}>
      <a className="float-btn" href={`tel:${contact.phones[0].tel}`} aria-label="Call MABCS">
        <Phone />
      </a>
      <a
        className="float-btn float-wa"
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle />
      </a>
    </div>
  );
}