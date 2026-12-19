import { services } from "@/data/services";

export default function Ticker() {
  // The list is rendered twice so the marquee loops seamlessly.
  const items = [...services, ...services];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {items.map((s, i) => (
          <span key={`${s.slug}-${i}`}>{s.cardTitle}</span>
        ))}
      </div>
    </div>
  );
}
