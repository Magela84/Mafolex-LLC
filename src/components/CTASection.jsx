import { Link } from "react-router-dom";
import { Phone, CalendarCheck } from "lucide-react";
import { BRAND, telHref } from "../data/siteData.js";
import Reveal from "./Reveal.jsx";

// Full-width green CTA banner reused at the bottom of every page.
export default function CTASection({
  title = "Ready to transform your yard?",
  subtitle = "Limited install slots available this season — book your free estimate today.",
}) {
  return (
    <section className="relative overflow-hidden bg-brand-green">
      <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_20%_20%,#d4a017_0,transparent_40%),radial-gradient(circle_at_80%_80%,#d4a017_0,transparent_40%)]" />
      <Reveal className="relative mx-auto max-w-5xl px-4 py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
        <p className="mt-4 text-lg text-white/80 max-w-2xl mx-auto">{subtitle}</p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-gold px-7 py-3.5 text-base font-bold text-brand-green shadow-lg hover:bg-brand-gold-light hover:scale-[1.02] transition-all"
          >
            <CalendarCheck size={20} /> Schedule a Free Estimate
          </Link>
          <div className="flex items-center gap-3">
            {BRAND.phones.map((p) => (
              <a
                key={p}
                href={telHref(p)}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 px-5 py-3 text-base font-bold text-white hover:bg-white/10 transition-colors"
              >
                <Phone size={18} /> {p}
              </a>
            ))}
          </div>
        </div>
        <p className="mt-5 text-sm text-white/70">Ask for {BRAND.experts}</p>
      </Reveal>
    </section>
  );
}
