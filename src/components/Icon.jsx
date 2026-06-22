import {
  Droplets, PawPrint, Sparkles, Leaf, Zap, ShieldCheck,
  ClipboardList, PencilRuler, Hammer, PartyPopper,
  Heart, Gem, Rocket,
} from "lucide-react";

// Maps the string icon names used in siteData.js to lucide components.
const MAP = {
  Droplets, PawPrint, Sparkles, Leaf, Zap, ShieldCheck,
  ClipboardList, PencilRuler, Hammer, PartyPopper,
  Heart, Gem, Rocket,
};

export default function Icon({ name, ...props }) {
  const Cmp = MAP[name] || Sparkles;
  return <Cmp {...props} />;
}
