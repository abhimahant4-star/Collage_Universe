/**
 * Picks the right-sized file for every next/image, without Vercel's image
 * resizer (its free monthly limit ran out and photos stopped showing).
 *  - Unsplash and Pexels resize and compress on their own servers.
 *  - Photos in /public use the ready-made sizes in /public/img, created by
 *    scripts/image-sizes.mjs (runs before every dev start and build).
 */
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (src.startsWith("https://images.unsplash.com/")) {
    return `${src.split("?")[0]}?auto=format&fit=crop&w=${width}&q=${Math.min(quality ?? 65, 70)}`;
  }
  if (src.startsWith("https://images.pexels.com/")) {
    return `${src.split("?")[0]}?auto=compress&cs=tinysrgb&fm=webp&w=${width}`;
  }
  if (/^\/.+\.(webp|png|jpe?g)$/i.test(src)) {
    return `/img${src.replace(/\.\w+$/, "")}-${width}.webp`;
  }
  return src;
}
