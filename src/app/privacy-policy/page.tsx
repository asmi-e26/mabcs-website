import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" }; // use "Terms of Use" in terms/page.tsx

export default function PrivacyPage() {
  return (
    <section style={{ paddingTop: 150 }}>
      <div className="wrap">
        <div className="sec-head"><h1 className="h">Privacy Policy</h1></div>
        <div className="prose">
          <p>Paste the approved policy text here.</p>
        </div>
      </div>
    </section>
  );
}