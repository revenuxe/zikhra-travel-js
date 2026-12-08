/** Shared decorative photo treatment for public-page heroes. */
import { serviceImageSrcSet } from '@/lib/travel-images';
export default function HeroBackdrop({ image = "/travel/makkah.webp", prominent = false }: { image?: string; prominent?: boolean }) {
  return <>
    <img src={image} srcSet={serviceImageSrcSet(image)} sizes="(min-width: 1200px) 1152px, 100vw" alt="" width={1600} height={1200} fetchPriority="high" decoding="async" className={`absolute inset-0 -z-20 h-full w-full object-cover ${prominent ? 'opacity-90' : 'opacity-[0.58] sm:opacity-[0.54]'}`} />
    <div className={`absolute inset-0 -z-10 ${prominent ? 'bg-[linear-gradient(90deg,rgba(248,248,247,0.90)_0%,rgba(248,248,247,0.70)_45%,rgba(248,248,247,0.25)_100%)]' : 'bg-[linear-gradient(90deg,rgba(248,248,247,0.82)_0%,rgba(248,248,247,0.72)_45%,rgba(248,248,247,0.48)_100%)]'}`} />
    <div className="absolute -right-32 top-1/3 -z-10 h-80 w-80 rounded-full bg-white/40 blur-3xl" />
  </>;
}
