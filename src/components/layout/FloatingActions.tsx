import { MessageCircle, Phone } from "lucide-react";
import { contact, whatsappLink } from "@/data/contact";

export default function FloatingActions() {
  return (
    <div className="float-actions">
      <a className="float-btn" href={`tel:${contact.phones[0].tel}`} aria-label="Call MABCS">
        <Phone />
      </a>
      <a className="float-btn float-wa" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <MessageCircle />
      </a>
    </div>
  );
}