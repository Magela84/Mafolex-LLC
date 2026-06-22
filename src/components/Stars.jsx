import { Star } from "lucide-react";

export default function Stars({ count = 5, size = 18, className = "" }) {
  return (
    <div className={`flex items-center gap-0.5 ${className}`} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < count ? "fill-brand-gold text-brand-gold" : "fill-slate-200 text-slate-200"}
        />
      ))}
    </div>
  );
}
