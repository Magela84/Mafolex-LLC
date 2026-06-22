import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, Menu, X, CalendarCheck } from "lucide-react";
import Logo from "./Logo.jsx";
import { BRAND, telHref } from "../data/siteData.js";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "bg-white/95 shadow-md backdrop-blur" : "bg-white"
      }`}
    >
      {/* Top utility bar */}
      <div className="hidden md:block bg-brand-green text-white text-sm">
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between py-1.5">
          <span className="text-white/80">
            Ask for <span className="font-semibold text-brand-gold-light">{BRAND.experts}</span> — your local turf experts
          </span>
          <div className="flex items-center gap-4">
            {BRAND.phones.map((p) => (
              <a key={p} href={telHref(p)} className="flex items-center gap-1.5 hover:text-brand-gold-light transition-colors">
                <Phone size={14} /> {p}
              </a>
            ))}
            <a href={`mailto:${BRAND.email}`} className="hover:text-brand-gold-light transition-colors">
              {BRAND.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Logo />

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-md text-[15px] font-semibold transition-colors ${
                    isActive
                      ? "text-brand-green bg-brand-green/8"
                      : "text-slate-700 hover:text-brand-green hover:bg-slate-50"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref(BRAND.phones[0])}
              className="hidden sm:flex lg:hidden xl:flex items-center gap-1.5 px-3 py-2 rounded-md text-brand-green font-bold hover:bg-brand-green/8 transition-colors"
            >
              <Phone size={16} /> {BRAND.phones[0]}
            </a>
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-brand-gold px-4 py-2.5 text-sm font-bold text-brand-green shadow-sm hover:bg-brand-gold-light hover:shadow-md transition-all"
            >
              <CalendarCheck size={17} /> Get a Free Estimate
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden grid place-items-center h-10 w-10 rounded-md text-brand-green hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-slate-100 bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-3 flex flex-col">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-md text-base font-semibold border-b border-slate-50 ${
                    isActive ? "text-brand-green bg-brand-green/8" : "text-slate-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2">
              {BRAND.phones.map((p) => (
                <a key={p} href={telHref(p)} className="flex items-center gap-2 px-3 py-2.5 rounded-md bg-brand-green text-white font-bold">
                  <Phone size={18} /> Call {p}
                </a>
              ))}
              <Link to="/contact" className="flex items-center justify-center gap-2 px-3 py-3 rounded-md bg-brand-gold text-brand-green font-bold">
                <CalendarCheck size={18} /> Get a Free Estimate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
