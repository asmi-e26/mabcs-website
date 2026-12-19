import { Plus } from "lucide-react";

export default function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            {item.q}
            <Plus />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}