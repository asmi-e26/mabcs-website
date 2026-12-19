import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section style={{ paddingTop: 170, minHeight: "70svh" }}>
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">Error 404</span>
          <h1 className="h">Page not found</h1>
          <p>The page you are looking for does not exist or has moved.</p>
        </div>
        <Link href="/" className="btn btn-primary">
          Back to Home
          <ArrowRight />
        </Link>
      </div>
    </section>
  );
}