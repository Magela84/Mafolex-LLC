import { useState } from "react";
import { Phone, Mail, MapPin, Clock, CheckCircle2, CalendarCheck, Users } from "lucide-react";
import { BRAND, telHref, WEB3FORMS_ACCESS_KEY } from "../data/siteData.js";
import { useLeads } from "../context/LeadsContext.jsx";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import useSeo from "../hooks/useSeo.js";

const EMPTY = {
  fullName: "", phone: "", email: "", propertyType: "", service: "",
  sqft: "", heardAbout: "", message: "", consent: false,
};

export default function Contact() {
  const { addLead } = useLeads();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  useSeo({
    title: "Free Turf Estimate — Contact Mafolex LLC | 770-560-1362",
    description:
      "Get a free, no-obligation artificial turf estimate from Nick & Racheal at Mafolex LLC. Call 770-560-1362 or 470-812-0497, or request your estimate online today.",
  });

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Please enter your name.";
    if (!/^[0-9()+\-\s]{7,}$/.test(form.phone)) e.phone = "Please enter a valid phone number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (!form.consent) e.consent = "Please agree to be contacted so we can reach you.";
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      // focus first error
      const first = document.querySelector(`[data-field="${Object.keys(e)[0]}"]`);
      first?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const lead = {
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      propertyType: form.propertyType || "Not specified",
      service: form.service || "Not Sure",
      sqft: form.sqft ? Number(form.sqft) : "",
      heardAbout: form.heardAbout || "Not specified",
      message: form.message.trim(),
    };
    // Always save to the local Lead Tracker dashboard.
    addLead(lead);
    // If an access key is configured, email the lead to the team via Web3Forms.
    if (WEB3FORMS_ACCESS_KEY) {
      try {
        setSending(true);
        await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            subject: `New estimate request — ${lead.fullName} (${lead.service})`,
            from_name: "Mafolex LLC Website",
            "Full Name": lead.fullName,
            Phone: lead.phone,
            Email: lead.email,
            "Property Type": lead.propertyType,
            "Service Interested In": lead.service,
            "Square Footage": lead.sqft,
            "Heard About Us": lead.heardAbout,
            Message: lead.message,
          }),
        });
      } catch (err) {
        // Lead is still saved locally; surface nothing blocking to the user.
        console.error("Lead email delivery failed:", err);
      } finally {
        setSending(false);
      }
    }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const field = "mt-1 w-full rounded-lg border px-3.5 py-2.5 outline-none transition focus:ring-2 focus:ring-brand-green/20";
  const ok = "border-slate-300 focus:border-brand-green";
  const bad = "border-red-400 focus:border-red-500 bg-red-50/40";

  return (
    <>
      <PageHero
        title="Get Your Free Estimate"
        crumb="Contact"
        subtitle="Tell us about your project and Nick or Racheal will reach out within 24 hours. No pressure, no obligation."
      />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 grid gap-10 lg:grid-cols-5">
          {/* FORM */}
          <div className="lg:col-span-3">
            {submitted ? (
              <Reveal>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                  <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                    <CheckCircle2 size={34} />
                  </div>
                  <h2 className="mt-4 text-2xl font-bold text-brand-green">Thank you!</h2>
                  <p className="mt-2 text-slate-700">
                    Nick or Racheal will contact you within 24 hours. You can also reach us
                    anytime at{" "}
                    <a href={telHref(BRAND.phones[0])} className="font-bold text-brand-green underline">
                      {BRAND.phones[0]}
                    </a>.
                  </p>
                  <button
                    onClick={() => { setForm(EMPTY); setSubmitted(false); }}
                    className="mt-6 rounded-lg bg-brand-green px-6 py-2.5 font-bold text-white hover:bg-brand-green-light"
                  >
                    Submit another request
                  </button>
                </div>
              </Reveal>
            ) : (
              <Reveal>
                <form onSubmit={submit} noValidate className="rounded-2xl border border-slate-100 bg-white p-6 sm:p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-brand-green">Schedule My Free Estimate</h2>
                  <p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p>

                  <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <label className="block" data-field="fullName">
                      <span className="text-sm font-semibold text-slate-700">Full Name *</span>
                      <input value={form.fullName} onChange={(e) => set("fullName", e.target.value)}
                        className={`${field} ${errors.fullName ? bad : ok}`} placeholder="Jane Smith" />
                      {errors.fullName && <span className="mt-1 block text-xs font-semibold text-red-600">{errors.fullName}</span>}
                    </label>

                    <label className="block" data-field="phone">
                      <span className="text-sm font-semibold text-slate-700">Phone Number *</span>
                      <input value={form.phone} onChange={(e) => set("phone", e.target.value)} type="tel"
                        className={`${field} ${errors.phone ? bad : ok}`} placeholder="(770) 555-0123" />
                      {errors.phone && <span className="mt-1 block text-xs font-semibold text-red-600">{errors.phone}</span>}
                    </label>

                    <label className="block sm:col-span-2" data-field="email">
                      <span className="text-sm font-semibold text-slate-700">Email Address *</span>
                      <input value={form.email} onChange={(e) => set("email", e.target.value)} type="email"
                        className={`${field} ${errors.email ? bad : ok}`} placeholder="you@email.com" />
                      {errors.email && <span className="mt-1 block text-xs font-semibold text-red-600">{errors.email}</span>}
                    </label>

                    <label className="block">
                      <span className="text-sm font-semibold text-slate-700">Property Type</span>
                      <select value={form.propertyType} onChange={(e) => set("propertyType", e.target.value)}
                        className={`${field} ${ok} bg-white`}>
                        <option value="">Select…</option>
                        <option>Residential</option>
                        <option>Commercial</option>
                        <option>HOA</option>
                        <option>Other</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-sm font-semibold text-slate-700">Service Interested In</span>
                      <select value={form.service} onChange={(e) => set("service", e.target.value)}
                        className={`${field} ${ok} bg-white`}>
                        <option value="">Select…</option>
                        <option>Residential Turf</option>
                        <option>Commercial Turf</option>
                        <option>Putting Green</option>
                        <option>Athletic Court</option>
                        <option>Not Sure</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="text-sm font-semibold text-slate-700">Estimated Square Footage</span>
                      <input value={form.sqft} onChange={(e) => set("sqft", e.target.value)} type="number" min="0"
                        className={`${field} ${ok}`} placeholder="e.g. 1200" />
                    </label>

                    <label className="block">
                      <span className="text-sm font-semibold text-slate-700">How did you hear about us?</span>
                      <select value={form.heardAbout} onChange={(e) => set("heardAbout", e.target.value)}
                        className={`${field} ${ok} bg-white`}>
                        <option value="">Select…</option>
                        <option>Google</option>
                        <option>Facebook</option>
                        <option>Instagram</option>
                        <option>Referral</option>
                        <option>Driving By</option>
                        <option>Other</option>
                      </select>
                    </label>

                    <label className="block sm:col-span-2">
                      <span className="text-sm font-semibold text-slate-700">Message / Notes</span>
                      <textarea value={form.message} onChange={(e) => set("message", e.target.value)} rows={4}
                        className={`${field} ${ok}`} placeholder="Tell us about your yard, timeline, or any questions…" />
                    </label>
                  </div>

                  <label data-field="consent" className="mt-5 flex items-start gap-3">
                    <input type="checkbox" checked={form.consent} onChange={(e) => set("consent", e.target.checked)}
                      className="mt-1 h-5 w-5 shrink-0 accent-brand-green" />
                    <span className="text-sm text-slate-600">
                      I agree to be contacted by {BRAND.name} regarding my estimate.
                      {errors.consent && <span className="mt-1 block text-xs font-semibold text-red-600">{errors.consent}</span>}
                    </span>
                  </label>

                  <button type="submit" disabled={sending}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-gold px-6 py-4 text-lg font-bold text-brand-green shadow-lg hover:bg-brand-gold-light hover:scale-[1.01] transition-all disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100">
                    <CalendarCheck size={22} /> {sending ? "Sending…" : "Schedule My Free Estimate"}
                  </button>
                </form>
              </Reveal>
            )}
          </div>

          {/* CONTACT INFO */}
          <div className="lg:col-span-2">
            <Reveal delay={80}>
              <div className="rounded-2xl bg-brand-green p-7 text-white shadow-lg">
                <h3 className="text-xl font-bold">Talk to a Real Person</h3>
                <p className="mt-1 text-white/75 text-sm">Ask for {BRAND.experts} — your local turf experts.</p>

                <div className="mt-6 space-y-4">
                  {BRAND.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="flex items-center gap-3 rounded-xl bg-white/10 p-4 hover:bg-white/15 transition-colors">
                      <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-gold text-brand-green"><Phone size={20} /></span>
                      <span>
                        <span className="block text-xs text-white/60">Call or text</span>
                        <span className="block font-bold">{p}</span>
                      </span>
                    </a>
                  ))}
                  <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 rounded-xl bg-white/10 p-4 hover:bg-white/15 transition-colors">
                    <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-gold text-brand-green"><Mail size={20} /></span>
                    <span>
                      <span className="block text-xs text-white/60">Email us</span>
                      <span className="block font-bold break-all">{BRAND.email}</span>
                    </span>
                  </a>
                </div>

                <div className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-white/80">
                  <p className="flex items-center gap-2"><Users size={16} className="text-brand-gold" /> Ask for Nick or Racheal</p>
                  <p className="flex items-center gap-2"><Clock size={16} className="text-brand-gold" /> Mon–Sat · 8am–7pm</p>
                  <p className="flex items-center gap-2"><MapPin size={16} className="text-brand-gold" /> Serving metro Atlanta &amp; Henry County</p>
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-brand-gold/30 bg-brand-cream p-5 text-center">
                <p className="font-bold text-brand-green">⏳ Limited install slots this season</p>
                <p className="mt-1 text-sm text-slate-600">Book early to lock in your spot on our calendar.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
