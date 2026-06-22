import { useMemo, useState } from "react";
import { Quote, Star, BadgeCheck, X, Send, ThumbsUp } from "lucide-react";
import { BRAND } from "../data/siteData.js";
import { useLeads } from "../context/LeadsContext.jsx";
import Stars from "./Stars.jsx";
import Reveal from "./Reveal.jsx";

const AVATAR_COLORS = [
  "bg-brand-green", "bg-brand-gold text-brand-green", "bg-emerald-700",
  "bg-amber-600", "bg-teal-700", "bg-yellow-600 text-brand-green",
];

function initials(name) {
  return name.split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
}

function TestimonialCard({ t, idx }) {
  return (
    <article className="flex w-[88vw] sm:w-[360px] shrink-0 flex-col rounded-2xl border border-slate-100 bg-white p-7 shadow-sm">
      <Quote size={40} className="text-brand-gold/80 fill-brand-gold/20" />
      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-700">"{t.text}"</p>
      <Stars count={t.rating || 5} className="mt-5" />
      <div className="mt-4 flex items-center gap-3 border-t border-slate-100 pt-4">
        <div className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold text-white ${AVATAR_COLORS[idx % AVATAR_COLORS.length]}`}>
          {initials(t.name)}
        </div>
        <div className="min-w-0">
          <p className="font-bold text-brand-green truncate">{t.name}</p>
          <p className="text-xs text-slate-500 truncate">{t.city} · {t.type}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 ring-1 ring-emerald-100">
          <BadgeCheck size={12} /> Verified
        </span>
      </div>
    </article>
  );
}

function ReviewModal({ open, onClose }) {
  const { addReview } = useLeads();
  const [form, setForm] = useState({ name: "", city: "", type: "", rating: 5, text: "" });
  const [hover, setHover] = useState(0);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    addReview({ ...form, type: form.type || "Residential" });
    setDone(true);
  };

  const close = () => {
    setDone(false);
    setForm({ name: "", city: "", type: "", rating: 5, text: "" });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} />
      <div className="relative w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl">
        <button onClick={close} className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full text-slate-400 hover:bg-slate-100" aria-label="Close">
          <X size={20} />
        </button>

        {done ? (
          <div className="py-8 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <ThumbsUp size={30} />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-brand-green">Thank you!</h3>
            <p className="mt-2 text-slate-600">
              Your review means the world to {BRAND.experts}. It's been added below.
            </p>
            <button onClick={close} className="mt-6 rounded-lg bg-brand-green px-6 py-2.5 font-bold text-white hover:bg-brand-green-light">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3 className="text-2xl font-bold text-brand-green">Submit Your Review</h3>
            <p className="mt-1 text-sm text-slate-500">Loved your new turf? Tell us about it!</p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">Name</span>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none" />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-700">City</span>
                <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Atlanta, GA"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none" />
              </label>
            </div>

            <label className="mt-4 block">
              <span className="text-sm font-semibold text-slate-700">Property Type</span>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 bg-white focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none">
                <option value="">Select…</option>
                <option>Residential – Backyard</option>
                <option>Residential – Front Yard</option>
                <option>Residential – Pet Turf</option>
                <option>Putting Green</option>
                <option>Commercial</option>
              </select>
            </label>

            <div className="mt-4">
              <span className="text-sm font-semibold text-slate-700">Star Rating</span>
              <div className="mt-1 flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button type="button" key={i}
                    onMouseEnter={() => setHover(i + 1)} onMouseLeave={() => setHover(0)}
                    onClick={() => setForm({ ...form, rating: i + 1 })} aria-label={`${i + 1} stars`}>
                    <Star size={28} className={(hover || form.rating) > i ? "fill-brand-gold text-brand-gold" : "fill-slate-200 text-slate-200"} />
                  </button>
                ))}
              </div>
            </div>

            <label className="mt-4 block">
              <span className="text-sm font-semibold text-slate-700">Review</span>
              <textarea required rows={4} value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })}
                placeholder="Tell us about your experience with Mafolex LLC…"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-brand-green focus:ring-2 focus:ring-brand-green/20 outline-none" />
            </label>

            <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-bold text-brand-green hover:bg-brand-gold-light transition-colors">
              <Send size={18} /> Submit Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function Testimonials({ heading = true }) {
  const { reviews } = useLeads();
  const [modal, setModal] = useState(false);

  // Only show real, customer-submitted reviews (no fictional samples).
  const all = reviews;
  // Duplicate the list so the marquee loops seamlessly.
  const loop = useMemo(() => [...all, ...all], [all]);

  return (
    <section className="bg-brand-cream py-20">
      {heading && (
        <Reveal className="mx-auto max-w-3xl px-4 text-center">
          <Stars className="justify-center" size={22} />
          <h2 className="mt-3 text-3xl md:text-4xl font-bold text-brand-green">What Our Clients Are Saying</h2>
          <p className="mt-3 text-lg text-slate-600">
            We let our work — and our customers — speak for us. Read our reviews on Facebook.
          </p>
        </Reveal>
      )}

      {all.length > 0 ? (
        /* Auto-scrolling marquee, pauses on hover */
        <div className="marquee-pause mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
          <div className="marquee-track flex w-max gap-6 px-3">
            {loop.map((t, i) => (
              <TestimonialCard key={i} t={t} idx={i} />
            ))}
          </div>
        </div>
      ) : (
        <Reveal className="mx-auto max-w-xl px-4 mt-10">
          <div className="rounded-2xl border border-brand-gold/30 bg-white p-8 text-center shadow-sm">
            <Quote size={40} className="mx-auto text-brand-gold/80 fill-brand-gold/20" />
            <p className="mt-3 text-lg font-semibold text-brand-green">
              Recently worked with us? Be the first to leave a review!
            </p>
            <p className="mt-2 text-slate-600">
              Your feedback helps other homeowners discover {BRAND.experts} and Mafolex LLC.
            </p>
          </div>
        </Reveal>
      )}

      <div className="mx-auto max-w-3xl px-4 mt-12 text-center">
        <a href={BRAND.social.facebook} target="_blank" rel="noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-brand-green hover:text-brand-gold transition-colors">
          See &amp; leave reviews on our Facebook page →
        </a>
        <div className="mt-5">
          <button onClick={() => setModal(true)}
            className="inline-flex items-center gap-2 rounded-lg border-2 border-brand-green px-6 py-3 font-bold text-brand-green hover:bg-brand-green hover:text-white transition-colors">
            <Star size={18} /> Submit Your Review
          </button>
        </div>
      </div>

      <ReviewModal open={modal} onClose={() => setModal(false)} />
    </section>
  );
}
