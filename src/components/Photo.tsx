"use client";

import Image, { type ImageProps } from "next/image";
import unsplashLoader, { isUnsplashId } from "@/lib/image-loader";

/** next/image wrapper: takes an Unsplash photo id or a local /images/... path. */
export function Photo({ id, alt, className, sizes = "(min-width: 1024px) 50vw, 100vw", priority, ...rest }: Omit<ImageProps, "src" | "loader"> & { id: string }) {
  return (
    <Image
      src={id}
      loader={isUnsplashId(id) ? unsplashLoader : undefined}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className ?? ""}`}
      {...rest}
    />
  );
}
