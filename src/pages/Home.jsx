import { Link } from "react-router-dom";
import { CalendarCheck, Images, ArrowRight, Phone } from "lucide-react";
import { BRAND, telHref, WHY_CHOOSE, SERVICES } from "../data/siteData.js";
import BeforeAfterSlider from "../components/BeforeAfterSlider.jsx";
import TrustBar from "../components/TrustBar.jsx";
import Icon from "../components/Icon.jsx";
import Img from "../components/Img.jsx";
import Reveal from "../components/Reveal.jsx";
import ROICalculator from "../components/ROICalculator.jsx";
import Testimonials from "../components/Testimonials.jsx";
import FAQ from "../components/FAQ.jsx";
import CTASection from "../components/CTASection.jsx";
import useSeo from "../hooks/useSeo.js";

export default function Home() {
  useSeo({
    title: "Mafolex LLC | Artificial Turf Installation in Metro Atlanta, GA",
    description:
      "Premium artificial turf installed by local experts Nick & Racheal. Pet-friendly lawns, putting greens, commercial & athletic turf across metro Atlanta. Free estimates — 770-560-1362.",
  });
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-brand-green">
        <div className="absolute inset-0 opacity-[0.13] [background-image:radial-gradient(circle_at_12%_18%,#d4a017_0,transparent_42%),radial-gradient(circle_at_88%_82%,#2a6b41_0,transparent_45%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 md:py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-gold-light ring-1 ring-white/15">
              ⭐ 5-Star Rated · Licensed &amp; Insured
            </span>
            <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-white">
              Your Dream Lawn,<br />
              <span className="text-brand-gold">Zero Maintenance</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-white/80">
              Meet {BRAND.experts} — your local turf experts. We transform tired, patchy yards
              into lush, evergreen lawns that look incredible all year, without the mowing,
              watering, or mud.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-gold px-7 py-3.5 text-base font-bold text-brand-green shadow-lg hover:bg-brand-gold-light hover:scale-[1.02] transition-all">
                <CalendarCheck size={20} /> Get Free Estimate
              </Link>
              <Link to="/gallery" className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/30 px-7 py-3.5 text-base font-bold text-white hover:bg-white/10 transition-colors">
                <Images size={20} /> View Our Work
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-white/80">
              <span className="font-semibold">Call now:</span>
              {BRAND.phones.map((p) => (
                <a key={p} href={telHref(p)} className="inline-flex items-center gap-1.5 font-bold text-white hover:text-brand-gold-light">
                  <Phone size={15} /> {p}
                </a>
              ))}
            </div>
          </div>

          <Reveal>
            <BeforeAfterSlider className="aspect-[4/3]" />
            <p className="mt-3 text-center text-sm text-white/60">
              ← Drag to see the Mafolex transformation →
            </p>
          </Reveal>
        </div>
      </section>

      <TrustBar />

      {/* WHY CHOOSE US */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">Why Mafolex</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-brand-green">
              Why Homeowners &amp; Businesses Choose Us
            </h2>
            <p className="mt-3 text-slate-600">
              Premium turf, expert installation, and the kind of personal service you only
              get from a local team that cares.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE.map((card, i) => (
              <Reveal key={card.title} delay={i * 60}>
                <div className="group h-full rounded-2xl border border-slate-100 bg-white p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all">
                  <div className="grid h-14 w-14 place-items-center rounded-xl bg-brand-green/8 text-brand-green group-hover:bg-brand-green group-hover:text-brand-gold transition-colors">
                    <Icon name={card.icon} size={28} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-brand-green">{card.title}</h3>
                  <p className="mt-2 text-slate-600 leading-relaxed">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">What We Do</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-brand-green">Our Turf Services</h2>
            <p className="mt-3 text-slate-600">From backyards to ballfields — we install it all.</p>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={i * 60}>
                <div className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all">
                  <div className="aspect-[4/3] overflow-hidden">
                    <Img src={s.image} fallback={s.imageFallback} alt={s.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-brand-green">{s.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{s.short}</p>
                    <Link to="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-brand-gold hover:gap-2 transition-all">
                      Learn More <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ROICalculator />
      <Testimonials />
      <FAQ />
      <CTASection />
    </>
  );
}
