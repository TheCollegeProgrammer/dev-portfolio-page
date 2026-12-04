import Image from "next/image";
import { aboutMedia } from "@/lib/data/about-media";
import { cn } from "@/lib/utils";

export function ProfileMedia({ className }) {
  return (
    <div className={cn("absolute inset-0", className)}>
      <Image
        src={aboutMedia.src}
        alt={aboutMedia.alt}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        quality={95}
        className="object-contain"
        style={{
          objectFit: aboutMedia.objectFit,
          objectPosition: aboutMedia.objectPosition,
        }}
      />
    </div>
  );
}
