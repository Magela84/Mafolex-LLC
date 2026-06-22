import { Link } from "react-router-dom";
import { Check, PawPrint, Snowflake, Home, Building2, ArrowRight, Trees, Flag, Activity } from "lucide-react";
import { PRODUCTS } from "../data/siteData.js";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import CTASection from "../components/CTASection.jsx";
import useSeo from "../hooks/useSeo.js";

const BADGE_STYLE = {
  "Pet-Safe": { icon: PawPrint, cls: "bg-emerald-50 text-emerald-700 ring-emerald-100" },
  CoolFlo: { icon: Snowflake, cls: "bg-sky-50 text-sky-700 ring-sky-100" },
  Residential: { icon: Home, cls: "bg-amber-50 text-amber-700 ring-amber-100" },
  Commercial: { icon: Building2, cls: "bg-slate-100 text-slate-700 ring-slate-200" },
  Landscape: { icon: Trees, cls: "bg-green-50 text-green-700 ring-green-100" },
  Sports: { icon: Activity, cls: "bg-orange-50 text-orange-700 ring-orange-100" },
  "Putting Green": { icon: Flag, cls: "bg-teal-50 text-teal-700 ring-teal-100" },
};

function Badge({ label }) {
  const s = BADGE_STYLE[label] || BADGE_STYLE.Residential;
  const Ico = s.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${s.cls}`}>
      <Ico size={12} /> {label}
    </span>
  );
}

const SPEC_KEYS = ["Pile Height", "Face Weight", "Color", "Drainage"];

export default function Products() {
  useSeo({
    title: "Premium Turf Products — PRO Line | Mafolex LLC",
    description:
      "Explore the Mafolex PRO turf line: PRO III 65, PRO II 92/65/55, PRO SPORT 45, and PRO PUTT 42. Pet-safe, CoolFlo landscape, sports, and putting-green turf. Request a sample.",
  });
  return (
    <>
      <PageHero
        title="Premium Turf Lines Built to Last"
        crumb="Products"
        subtitle="Hand-picked, top-tier turf for every space and budget. Not sure which is right? Ask Nick or Racheal."
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p, i) => (
              <Reveal key={p.name} delay={(i % 3) * 70}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-xl transition-all">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img src={p.image} alt={p.name} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-xl font-bold text-brand-green">{p.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {p.badges.map((b) => <Badge key={b} label={b} />)}
                    </div>
                    <p className="mt-3 text-sm text-slate-600">{p.description}</p>
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm border-t border-slate-100 pt-4">
                      {Object.entries(p.specs).map(([k, v]) => (
                        <div key={k}>
                          <dt className="text-xs text-slate-400">{k}</dt>
                          <dd className="font-semibold text-slate-700">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <Link to="/contact" className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-green px-5 py-2.5 font-bold text-white hover:bg-brand-green-light transition-colors">
                      Request a Sample <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-brand-cream py-16">
        <div className="mx-auto max-w-7xl px-4">
          <Reveal className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-brand-green">Compare Our Turf Lines</h2>
            <p className="mt-3 text-slate-600">A side-by-side look at the specs that matter.</p>
          </Reveal>

          <Reveal className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[760px] text-sm">
              <thead>
                <tr className="bg-brand-green text-white text-left">
                  <th className="px-5 py-4 font-semibold">Product</th>
                  {SPEC_KEYS.map((k) => <th key={k} className="px-5 py-4 font-semibold">{k}</th>)}
                  <th className="px-5 py-4 font-semibold">Best For</th>
                </tr>
              </thead>
              <tbody>
                {PRODUCTS.map((p, i) => (
                  <tr key={p.name} className={i % 2 ? "bg-brand-cream/50" : "bg-white"}>
                    <td className="px-5 py-4 font-bold text-brand-green">{p.name}</td>
                    {SPEC_KEYS.map((k) => (
                      <td key={k} className="px-5 py-4 text-slate-600">{p.specs[k] || "—"}</td>
                    ))}
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <Check size={14} className="text-brand-green" /> {p.badges[0]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <CTASection title="Not sure which turf is right for you?" subtitle="Ask Nick or Racheal for a free, no-pressure recommendation." />
    </>
  );
}
