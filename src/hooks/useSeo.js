import { useEffect } from "react";

const DEFAULT_TITLE = "Mafolex LLC | Artificial Turf Installation in Metro Atlanta, GA";

function setMeta(name, content) {
  if (!content) return;
  let el = document.querySelector(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setRobots(noindex) {
  let el = document.querySelector('meta[name="robots"]');
  if (noindex) {
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute("name", "robots");
      document.head.appendChild(el);
    }
    el.setAttribute("content", "noindex, nofollow");
  } else if (el) {
    el.setAttribute("content", "index, follow");
  }
}

// Sets the document <title>, meta description, and robots per page for SEO.
export default function useSeo({ title, description, noindex = false } = {}) {
  useEffect(() => {
    document.title = title ? `${title}` : DEFAULT_TITLE;
    setMeta("description", description);
    setRobots(noindex);
    return () => setRobots(false);
  }, [title, description, noindex]);
}
