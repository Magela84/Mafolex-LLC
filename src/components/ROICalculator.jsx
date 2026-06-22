import { useState } from "react";
import { Calculator, Droplets, Clock, DollarSign, Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import { useLeads } from "../context/LeadsContext.jsx";
import Reveal from "./Reveal.jsx";

// Rough industry estimates used for the calculator outputs.
const GALLONS_PER_SQFT_YEAR = 55; // water typically used on irrigated lawn per sq ft / yr
const MAINT_HOURS_PER_SQFT_YEAR = 0.012; // mowing/edging/etc.
const WATER_COST_PER_GALLON = 0.004; // ~$4 per 1,000 gal

export default function ROICalculator() {
  const { addLead } = useLeads();
  const [sqft, setSqft] = useState(1000);
  const [email, setEmail] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");

  const gallons = Math.round(sqft * GALLONS_PER_SQFT_YEAR);
  const hours = Math.round(sqft * MAINT_HOURS_PER_SQFT_YEAR);
  const dollars = Math.round(gallons * WATER_COST_PER_GALLON);

  const handleReveal = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    // Capture as a soft lead for the dashboard.
    addLead({
      fullName: "(ROI Calculator Lead)",
      phone: "",
      email,
      propertyType: "Other",
      service: "Not Sure",
      sqft: Number(sqft),
      heardAbout: "ROI Calculator",
      message: `Used the savings calculator for a ${sqft} sq ft lawn.`,
    });
    setRevealed(true);
  };

  return (
    <section className="bg-brand-green py-20">
      <div className="mx-auto max-w-5xl px-4">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-brand-gold-light">
            <Calculator size={16} /> Savings Calculator
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-white">
            See How Much You'll Save with Turf
          </h2>
          <p className="mt-3 text-white/75">
            Enter your lawn size to estimate your yearly water and maintenance savings.
          </p>
        </Reveal>

        <Reveal className="mt-10 grid items-center gap-6 md:grid-cols-2">
          {/* Input side */}
          <div className="rounded-2xl bg-white p-7 shadow-xl">
            <label className="block">
              <span className="font-semibold text-brand-green">Your Lawn Size (sq ft)</span>
              <input
                type="number" min={50} max={50000} value={sqft}
                onChange={(e) => setSqft(Math.max(0, Number(e.target.value)))}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-lg font-semibold focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none"
              />
            </label>
            <input
              type="range" min={100} max={10000} step={50} value={Math.min(sqft, 10000)}
              onChange={(e) => setSqft(Number(e.target.value))}
              className="mt-4 w-full accent-brand-gold"
            />
            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>100</span><span>5,000</span><span>10,000+</span>
            </div>

            {!revealed && (
              <form onSubmit={handleReveal} className="mt-6 rounded-xl bg-brand-cream p-4">
                <p className="flex items-center gap-2 text-sm font-semibold text-brand-green">
                  <Lock size={15} /> Enter your email to reveal your savings
                </p>
                <div className="mt-3 flex flex-col sm:flex-row gap-2">
                  <input
                    type="email" value={email} placeholder="you@email.com"
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/20"
                  />
                  <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-gold px-4 py-2.5 font-bold text-brand-green hover:bg-brand-gold-light transition-colors">
                    Reveal <ArrowRight size={16} />
                  </button>
                </div>
                {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
              </form>
            )}
          </div>

          {/* Results side */}
          <div className="grid gap-4">
            {[
              { icon: Droplets, label: "Water Saved / Year", value: revealed ? `${gallons.toLocaleString()} gal` : "•••••", tint: "text-sky-300" },
              { icon: Clock, label: "Maintenance Hours Saved / Year", value: revealed ? `${hours} hrs` : "•••••", tint: "text-brand-gold-light" },
              { icon: DollarSign, label: "Est. Water Bill Savings / Year", value: revealed ? `$${dollars.toLocaleString()}` : "•••••", tint: "text-emerald-300" },
            ].map(({ icon: Icon, label, value, tint }) => (
              <div key={label} className="flex items-center gap-4 rounded-2xl bg-white/10 p-5 ring-1 ring-white/15 backdrop-blur">
                <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 ${tint}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-white/70">{label}</p>
                  <p className={`text-2xl font-bold ${revealed ? "text-white" : "text-white/40 blur-[2px]"}`}>{value}</p>
                </div>
              </div>
            ))}
            {revealed && (
              <p className="flex items-center gap-2 text-sm text-emerald-200">
                <CheckCircle2 size={16} /> Results sent! Nick or Racheal can firm these up with a free estimate.
              </p>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
