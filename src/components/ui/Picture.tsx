import { IMAGES, type ImageId } from "@/data/images";

type Props = {
  id: ImageId;
  /** Atributo `sizes` para escoger el ancho correcto. */
  sizes: string;
  /** Recorte alternativo para móvil (art direction, < 768 px). */
  mobileId?: ImageId;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
};

const srcSet = (id: ImageId, ext: "avif" | "webp") =>
  IMAGES[id].widths.map((w) => `/img/${id}-${w}.${ext} ${w}w`).join(", ");

/**
 * <picture> con AVIF + WebP en 640/1024/1600/2400 (generados por scripts/optimize-images.mjs).
 * En export estático no hay optimizador de Next: por eso este componente propio.
 */
export default function Picture({ id, sizes, mobileId, priority = false, className, imgClassName }: Props) {
  const img = IMAGES[id];
  const mobile = mobileId ? IMAGES[mobileId] : undefined;
  const fallback = img.widths.find((w) => w >= 1024) ?? img.widths[img.widths.length - 1];

  return (
    <picture className={className}>
      {mobile && (
        <>
          <source
            media="(max-width: 767px)"
            type="image/avif"
            srcSet={srcSet(mobile.id, "avif")}
            sizes="100vw"
            width={mobile.width}
            height={mobile.height}
          />
          <source
            media="(max-width: 767px)"
            type="image/webp"
            srcSet={srcSet(mobile.id, "webp")}
            sizes="100vw"
            width={mobile.width}
            height={mobile.height}
          />
        </>
      )}
      <source type="image/avif" srcSet={srcSet(id, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(id, "webp")} sizes={sizes} />
      <img
        src={`/img/${id}-${fallback}.webp`}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : undefined}
        className={imgClassName}
      />
    </picture>
  );
}
