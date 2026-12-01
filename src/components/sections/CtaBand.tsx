import Link from "next/link";
import { financeHref } from "@/lib/site";

export default function CtaBand() {
  return (
    <section className="cta-wrap">
      <div className="container">
        <div className="cta-panel">
          <div>
            <h2>Ready to plan your container build?</h2>
            <p>Tell us where it is going and which unit you have in mind. We will come back with a written quote and a delivery estimate. Financing is available through Acorn Finance.</p>
          </div>
          <div className="cta-actions">
            <Link href="/contact#quote" className="btn btn-gold">
              Request a Quote
            </Link>
            <Link href="/models" className="btn btn-outline-white">
              Browse Units
            </Link>
            <a href={financeHref} className="btn btn-outline-white" target="_blank" rel="noopener">
              Apply for Financing
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
