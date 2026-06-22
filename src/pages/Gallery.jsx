import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Repeat } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES } from "../data/siteData.js";
import PageHero from "../components/PageHero.jsx";
import Reveal from "../components/Reveal.jsx";
import Img from "../components/Img.jsx";
import CTASection from "../components/CTASection.jsx";
import useSeo from "../hooks/useSeo.js";

const FILTERS = GALLERY_CATEGORIES;

export default function Gallery() {
  useSeo({
    title: "Turf Installation Gallery | Mafolex LLC — Metro Atlanta",
    description:
      "Browse real artificial turf transformations by Mafolex LLC across metro Atlanta — backyards, front lawns, putting greens, commercial spaces, and pet areas.",
  });
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null); // index into filtered
  const [showAfter, setShowAfter] = useState({}); // id -> bool (before/after toggle)

  const items = filter === "All" ? GALLERY : GALLERY.filter((g) => g.category === filter);

  const openAt = (i) => setLightbox(i);
  const close = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i - 1 + items.length) % items.length);
  const next = () => setLightbox((i) => (i + 1) % items.length);

  // For before/after demo images, show a darker/desaturated version as "before".
  const beforeSrc = (g) => `${g.img}?grayscale&blur=1`;

  return (
    <>
      <PageHero
        title="Our Work Speaks for Itself"
        crumb="Gallery"
        subtitle="Real transformations from across metro Atlanta. Hover, filter, and click to explore."
      />

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          {/* Filter bar */}
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2 justify-start sm:justify-center">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  filter === f
                    ? "bg-brand-green text-white shadow"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Masonry */}
          <div className="mt-8 columns-1 sm:columns-2 lg:columns-3 gap-4 [&>*]:mb-4">
            {items.map((g, i) => {
              const after = showAfter[g.id];
              return (
                <Reveal key={g.id} delay={(i % 6) * 50}>
                  <div className="group relative overflow-hidden rounded-xl shadow-sm break-inside-avoid cursor-pointer">
                    <Img
                      src={g.beforeAfter && !after ? beforeSrc(g) : g.img}
                      fallback={g.fallback}
                      alt={g.title}
                      onClick={() => openAt(i)}
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Green tint on hover */}
                    <div className="pointer-events-none absolute inset-0 bg-brand-green/0 group-hover:bg-brand-green/35 transition-colors" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                      <span className="text-xs font-semibold uppercase tracking-wide text-brand-gold-light">{g.category}</span>
                      <p className="text-white font-bold">{g.title}</p>
                    </div>
                    {g.beforeAfter && (
                      <button
                        onClick={(e) => { e.stopPropagation(); setShowAfter((s) => ({ ...s, [g.id]: !s[g.id] })); }}
                        className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-brand-green shadow hover:bg-white"
                      >
                        <Repeat size={13} /> {after ? "After" : "Before"}
                      </button>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && items[lightbox] && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/85 p-4" onClick={close}>
          <button className="absolute top-5 right-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={close} aria-label="Close">
            <X size={24} />
          </button>
          <button className="absolute left-4 sm:left-8 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); prev(); }} aria-label="Previous">
            <ChevronLeft size={26} />
          </button>
          <figure className="max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Img src={items[lightbox].img} fallback={items[lightbox].fallback} alt={items[lightbox].title} loading="eager" className="max-h-[80vh] w-auto rounded-lg object-contain" />
            <figcaption className="mt-3 text-center text-white">
              <span className="text-sm text-brand-gold-light font-semibold">{items[lightbox].category}</span>
              <p className="font-bold">{items[lightbox].title}</p>
            </figcaption>
          </figure>
          <button className="absolute right-4 sm:right-8 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next">
            <ChevronRight size={26} />
          </button>
        </div>
      )}

      <CTASection title="Want results like these in your yard?" />
    </>
  );
}
