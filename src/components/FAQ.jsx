import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQS } from "../data/siteData.js";
import Reveal from "./Reveal.jsx";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-green/8 px-4 py-1.5 text-sm font-semibold text-brand-green">
            <HelpCircle size={16} /> Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-brand-green">
            Everything you want to know
          </h2>
          <p className="mt-3 text-slate-600">
            Still have questions? Just ask for Nick or Racheal — we're happy to help.
          </p>
        </Reveal>

        <div className="mt-10 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={i} delay={i * 40}>
                <div className={`rounded-xl border transition-colors ${isOpen ? "border-brand-green/30 bg-brand-cream" : "border-slate-200 bg-white"}`}>
                  <button
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-semibold text-brand-green">{item.q}</span>
                    <ChevronDown size={20} className={`shrink-0 text-brand-gold transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-slate-600 leading-relaxed">{item.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
