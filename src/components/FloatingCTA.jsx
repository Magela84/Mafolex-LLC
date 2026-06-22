import { Link, useLocation } from "react-router-dom";
import { Phone } from "lucide-react";

// Mobile-only floating CTA pinned to the bottom of the screen.
export default function FloatingCTA() {
  const location = useLocation();
  // Hide on the contact page (form already there) and the hidden dashboard.
  if (location.pathname === "/contact" || location.pathname === "/mafolex-leads") return null;

  return (
    <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 p-3 pointer-events-none">
      <Link
        to="/contact"
        className="pointer-events-auto flex items-center justify-center gap-2 rounded-xl bg-brand-gold px-5 py-3.5 text-base font-bold text-brand-green shadow-2xl ring-1 ring-black/5 active:scale-[0.98] transition-transform"
      >
        <Phone size={18} /> Get Your Free Estimate
      </Link>
    </div>
  );
}
