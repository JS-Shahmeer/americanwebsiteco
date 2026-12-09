import Image, { type ImageProps } from "next/image";

/** next/image wrapper for Unsplash photo ids (see lib/image-loader). */
export function Photo({ id, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", priority, ...rest }: Omit<ImageProps, "src"> & { id: string }) {
  return (
    <Image
      src={id}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className ?? ""}`}
      {...rest}
    />
  );
}
