import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";
import { SERVICES, PROCESS_STEPS } from "../data/siteData.js";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import Img from "../components/Img.jsx";
import Icon from "../components/Icon.jsx";
import Badges from "../components/Badges.jsx";
import CTASection from "../components/CTASection.jsx";
import useSeo from "../hooks/useSeo.js";

export default function Services() {
  useSeo({
    title: "Turf Services — Residential, Commercial, Putting Greens | Mafolex LLC",
    description:
      "Expert artificial turf installation in metro Atlanta: residential lawns, commercial landscaping, putting greens, and athletic courts. Installed by Nick & Racheal. Free estimates.",
  });
  return (
    <>
      <PageHero
        title="Turf Services Built Around You"
        crumb="Services"
        subtitle="Residential, commercial, putting greens, and athletic courts — installed by Nick & Racheal and our expert crew."
      />

      {/* Service sections */}
      <div className="bg-white">
        {SERVICES.map((s, i) => (
          <section key={s.slug} className="py-16 border-b border-slate-100 last:border-0">
            <div className={`mx-auto max-w-7xl px-4 grid gap-10 lg:grid-cols-2 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <Reveal>
                <div className="overflow-hidden rounded-2xl shadow-xl">
                  <Img src={s.image} fallback={s.imageFallback} alt={s.title} className="w-full aspect-[5/4] object-cover" />
                </div>
              </Reveal>
              <Reveal delay={80}>
                <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">
                  0{i + 1} · Service
                </span>
                <h2 className="mt-2 text-3xl font-bold text-brand-green">{s.title}</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{s.short}</p>
                <ul className="mt-5 grid sm:grid-cols-2 gap-2.5">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-slate-700">
                      <Check size={18} className="mt-0.5 shrink-0 text-brand-green" /> {b}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-bold text-brand-green hover:bg-brand-gold-light transition-colors">
                  Get a Free Estimate <ArrowRight size={17} />
                </Link>
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* Process timeline */}
      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">How It Works</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-brand-green">
              Our Simple 4-Step Process
            </h2>
            <p className="mt-3 text-slate-600">From first call to forever lawn — we make it easy.</p>
          </Reveal>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 80}>
                <div className="relative text-center">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-2xl bg-brand-green text-brand-gold shadow-lg">
                    <Icon name={step.icon} size={34} />
                    <span className="absolute -top-3 -right-1 grid h-8 w-8 place-items-center rounded-full bg-brand-gold text-sm font-bold text-brand-green ring-4 ring-brand-cream">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-brand-green">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <Badges />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
