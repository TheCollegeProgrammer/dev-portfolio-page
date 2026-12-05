import Image from "next/image";
import { cn } from "@/lib/utils";

export function DisplayHeading({
  src,
  alt,
  width,
  height,
  className,
  sizes = "100vw",
  priority = false,
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      priority={priority}
      sizes={sizes}
      className={cn("block h-auto w-full", className)}
    />
  );
}
