import { Star, Award, ShieldCheck, BadgeCheck, Sparkles, Users } from "lucide-react";

const ITEMS = [
  { icon: Star, text: "5-Star Rated" },
  { icon: Award, text: "Hundreds of Happy Yards" },
  { icon: ShieldCheck, text: "15-Year Warranty" },
  { icon: BadgeCheck, text: "Licensed & Insured" },
  { icon: Sparkles, text: "No-Mess Installation" },
  { icon: Users, text: "Ask for Nick or Racheal" },
];

export default function TrustBar() {
  return (
    <div className="border-y border-brand-green/10 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 gap-x-2">
        {ITEMS.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center justify-center gap-2 text-center">
            <Icon size={20} className="shrink-0 text-brand-gold" />
            <span className="text-sm font-semibold text-brand-green leading-tight">{text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
