import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Reusable interior-page hero with breadcrumb.
export default function PageHero({ title, subtitle, crumb }) {
  return (
    <section className="relative overflow-hidden bg-brand-green">
      <div className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_15%_20%,#d4a017_0,transparent_45%),radial-gradient(circle_at_85%_70%,#2a6b41_0,transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-20 text-center">
        <nav className="flex items-center justify-center gap-1.5 text-sm text-white/70">
          <Link to="/" className="hover:text-brand-gold-light">Home</Link>
          <ChevronRight size={14} />
          <span className="text-brand-gold-light font-semibold">{crumb || title}</span>
        </nav>
        <h1 className="mt-4 text-4xl md:text-5xl font-bold text-white">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80">{subtitle}</p>}
      </div>
    </section>
  );
}
