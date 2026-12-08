import Image from "next/image";
import { imageUrl } from "@/sanity/lib/image";
import type { Img } from "@/sanity/lib/types";

/** Fills its (relative, sized) parent with an image from Sanity or from /public. */
export function CmsImage({
  image,
  fallbackAlt = "",
  width = 1200,
  priority,
  className,
}: {
  image: Img | undefined;
  fallbackAlt?: string;
  width?: number;
  priority?: boolean;
  className?: string;
}) {
  const src = imageUrl(image, width);
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={image?.alt || fallbackAlt}
      fill
      unoptimized
      priority={priority}
      sizes="(min-width: 1024px) 50vw, 100vw"
      className={className ?? "object-cover"}
    />
  );
}
