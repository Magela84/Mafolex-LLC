import { Link } from "react-router-dom";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { BRAND, telHref, STATS, CORE_VALUES } from "../data/siteData.js";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import Img from "../components/Img.jsx";
import Icon from "../components/Icon.jsx";
import Testimonials from "../components/Testimonials.jsx";
import CTASection from "../components/CTASection.jsx";
import useSeo from "../hooks/useSeo.js";

const TEAM = [
  {
    name: "Nick",
    title: "Turf Expert & Co-Founder",
    img: "/images/team-nick.jpg",
    bio: "Nick brings hands-on installation mastery to every project, personally overseeing job sites to make sure each lawn is flawless.",
  },
  {
    name: "Racheal",
    title: "Turf Expert & Co-Founder",
    img: "/images/team-racheal.jpg",
    bio: "Racheal guides every customer through product selection and design, known for fast responses and genuine, no-pressure care.",
  },
];

export default function About() {
  useSeo({
    title: "About Nick & Racheal | Mafolex LLC Artificial Turf",
    description:
      "Meet Nick & Racheal, the local turf experts behind Mafolex LLC. Honest pricing, premium products, and personal service for every artificial turf project in metro Atlanta.",
  });
  return (
    <>
      <PageHero title="Meet the Team Behind Your Lawn" crumb="About" />

      {/* Mission */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold leading-tight text-brand-green">
              "We're {BRAND.experts} — and we built {BRAND.name} to give every homeowner and
              business a lawn they're <span className="text-brand-gold">proud of</span>."
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-brand-cream py-16">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 lg:grid-cols-2 items-center">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <Img src="/images/about-story.jpg" fallback="/images/gallery/old-42.jpg" alt="Premium Mafolex turf install with stepping stones beside a pool" className="w-full aspect-[4/5] object-cover" />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">Our Story</span>
            <h3 className="mt-2 text-3xl font-bold text-brand-green">Local roots, premium results</h3>
            <div className="mt-4 space-y-4 text-slate-600 leading-relaxed">
              <p>
                Mafolex LLC started with a simple belief: every family and business deserves a
                beautiful outdoor space without the endless upkeep. After years in the
                landscaping and turf industry, Nick and Racheal set out to do it better — with
                premium products, honest pricing, and the kind of personal service big crews
                just can't offer.
              </p>
              <p>
                Today we've transformed hundreds of yards across metro Atlanta. From pet-friendly
                backyards to commercial courtyards and tour-quality putting greens, we treat
                every project like it's our own home. When you call, you talk to Nick or
                Racheal — not a call center.
              </p>
            </div>
            <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-bold text-brand-green hover:bg-brand-gold-light transition-colors">
              Work With Us <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-green py-14">
        <div className="mx-auto max-w-6xl px-4 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <p className="text-4xl md:text-5xl font-bold text-brand-gold">{s.value}</p>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-white/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-4">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">Your Turf Experts</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-brand-green">Nick &amp; Racheal</h2>
            <p className="mt-3 text-slate-600">The friendly faces behind every Mafolex install.</p>
          </Reveal>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
                  <div className="aspect-square overflow-hidden">
                    <img src={m.img} alt={m.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-2xl font-bold text-brand-green">{m.name}</h3>
                    <p className="text-sm font-semibold text-brand-gold">{m.title}</p>
                    <p className="mt-3 text-slate-600">{m.bio}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="bg-brand-cream py-20">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-gold">What We Stand For</span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-brand-green">Our Core Values</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <div className="h-full rounded-2xl bg-white p-7 text-center shadow-sm">
                  <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-brand-green/8 text-brand-green">
                    <Icon name={v.icon} size={28} />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-brand-green">{v.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Mini contact strip */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <p className="text-lg font-semibold text-brand-green">Have a question? Just ask for {BRAND.experts}:</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {BRAND.phones.map((p) => (
              <a key={p} href={telHref(p)} className="inline-flex items-center gap-1.5 font-bold text-brand-green hover:text-brand-gold">
                <Phone size={16} /> {p}
              </a>
            ))}
            <a href={`mailto:${BRAND.email}`} className="inline-flex items-center gap-1.5 font-bold text-brand-green hover:text-brand-gold">
              <Mail size={16} /> {BRAND.email}
            </a>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
