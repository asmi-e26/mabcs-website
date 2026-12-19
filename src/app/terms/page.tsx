import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Use" }; // use "Terms of Use" in terms/page.tsx

export default function TermsPage() {
  return (
    <section style={{ paddingTop: 150 }}>
      <div className="wrap">
        <div className="sec-head"><h1 className="h">Terms of Use</h1></div>
        <div className="prose">
          <p>Paste the approved terms text here.</p>
        </div>
      </div>
    </section>
  );
}