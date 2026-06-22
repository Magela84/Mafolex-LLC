import { Link } from "react-router-dom";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center bg-brand-cream px-4 text-center">
      <div>
        <p className="font-display text-7xl font-bold text-brand-green">404</p>
        <h1 className="mt-3 text-2xl font-bold text-brand-green">Page not found</h1>
        <p className="mt-2 text-slate-600">Looks like this turf hasn't been laid yet.</p>
        <Link to="/" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-gold px-6 py-3 font-bold text-brand-green hover:bg-brand-gold-light">
          <Home size={18} /> Back Home
        </Link>
      </div>
    </section>
  );
}
