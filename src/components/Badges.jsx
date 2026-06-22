import { ShieldCheck, BadgeCheck, ThumbsUp } from "lucide-react";

// Trio of trust badges (warranty / license / satisfaction).
export default function Badges({ className = "" }) {
  const items = [
    { icon: ShieldCheck, title: "15-Year Warranty", text: "Industry-leading coverage on every install." },
    { icon: BadgeCheck, title: "Licensed & Insured", text: "Fully credentialed and protected crews." },
    { icon: ThumbsUp, title: "Satisfaction Guaranteed", text: "We're not done until you love your lawn." },
  ];
  return (
    <div className={`grid gap-4 sm:grid-cols-3 ${className}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-start gap-3 rounded-xl border border-brand-gold/30 bg-brand-cream p-5">
          <Icon size={28} className="shrink-0 text-brand-gold" />
          <div>
            <p className="font-bold text-brand-green">{title}</p>
            <p className="text-sm text-slate-600">{text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
