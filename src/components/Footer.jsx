import { Link } from "react-router-dom";
import { Phone, Mail, Facebook, Instagram, MapPin, Star } from "lucide-react";
import Logo from "./Logo.jsx";
import { BRAND, telHref } from "../data/siteData.js";

export default function Footer() {
  return (
    <footer className="bg-brand-green-dark text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Premium artificial turf installation across metro Atlanta. Owned and operated
            by {BRAND.experts} — bringing you a beautiful, zero-maintenance lawn that lasts.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a href={BRAND.social.facebook} target="_blank" rel="noreferrer" className="grid place-items-center h-9 w-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-green transition-colors" aria-label="Facebook">
              <Facebook size={17} />
            </a>
            <a href={BRAND.social.instagram} target="_blank" rel="noreferrer" className="grid place-items-center h-9 w-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-green transition-colors" aria-label="Instagram">
              <Instagram size={17} />
            </a>
            <a href={BRAND.social.google} target="_blank" rel="noreferrer" className="grid place-items-center h-9 w-9 rounded-full bg-white/10 hover:bg-brand-gold hover:text-brand-green transition-colors" aria-label="Google Reviews">
              <Star size={17} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold text-base mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            {[
              ["/services", "Services"],
              ["/gallery", "Gallery"],
              ["/products", "Turf Products"],
              ["/about", "About Us"],
              ["/contact", "Free Estimate"],
            ].map(([to, label]) => (
              <li key={to}>
                <Link to={to} className="hover:text-brand-gold-light transition-colors">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-base mb-4">Service Areas</h4>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            {BRAND.serviceAreas.map((area) => (
              <li key={area} className="flex items-center gap-1.5">
                <MapPin size={13} className="text-brand-gold shrink-0" /> {area}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold text-base mb-4">Get In Touch</h4>
          <ul className="space-y-3 text-sm">
            {BRAND.phones.map((p) => (
              <li key={p}>
                <a href={telHref(p)} className="flex items-center gap-2 hover:text-brand-gold-light transition-colors">
                  <Phone size={16} className="text-brand-gold" /> {p}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${BRAND.email}`} className="flex items-center gap-2 hover:text-brand-gold-light transition-colors">
                <Mail size={16} className="text-brand-gold" /> {BRAND.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs text-white/60">
            Licensed &amp; Insured · 15-Year Warranty
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/60">
          <p>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</p>
          <p>Ask for {BRAND.experts} · Free, no-obligation estimates</p>
        </div>
      </div>
    </footer>
  );
}
