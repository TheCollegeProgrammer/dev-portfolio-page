import Image from "next/image";
import { cn } from "@/lib/utils";

export function BrandMark({ className, style }) {
  return (
    <Image
      src="/images/brand/logo.png"
      alt=""
      aria-hidden="true"
      width={1254}
      height={1254}
      quality={95}
      sizes="64px"
      className={cn("h-8 w-8 object-contain", className)}
      style={style}
    />
  );
}
