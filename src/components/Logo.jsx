import { Link } from "react-router-dom";

// Brand logo: real Mafolex LLC badge image + wordmark.
export default function Logo({ light = false, className = "" }) {
  return (
    <Link to="/" className={`flex items-center gap-2.5 group ${className}`} aria-label="Mafolex LLC home">
      <img
        src="/images/logo.png"
        alt="Mafolex LLC logo"
        className="h-11 w-11 rounded-full object-contain shadow-sm ring-1 ring-black/5 group-hover:scale-105 transition-transform"
      />
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-brand-green"}`}>
          Mafolex<span className="text-brand-gold"> LLC</span>
        </span>
        <span className={`block text-[10px] font-semibold uppercase tracking-[0.18em] ${light ? "text-white/70" : "text-slate-500"}`}>
          Premium Turf Experts
        </span>
      </span>
    </Link>
  );
}
