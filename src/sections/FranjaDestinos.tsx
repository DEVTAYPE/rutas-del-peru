import Marquee from "@/components/motion/Marquee";
import { MARQUEE } from "@/data/site";

/** Franja de destinos (patrón de la referencia 1), recta y sobria. */
export default function FranjaDestinos() {
  return <Marquee items={MARQUEE} label="Lugares que visitamos" className="bg-secondary text-text-inverse" />;
}
