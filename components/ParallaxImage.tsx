"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/lib/gsap";

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  strength?: number;
  priority?: boolean;
  sizes?: string;
};

export default function ParallaxImage({
  src,
  alt,
  className = "",
  strength = 18,
  priority = false,
  sizes = "(min-width: 1024px) 636px, 100vw",
}: ParallaxImageProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      const img = imgRef.current;
      if (!wrap || !img) return;

      gsap.fromTo(
        img,
        { yPercent: -strength, scale: 1.18 },
        {
          yPercent: strength,
          scale: 1.18,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      // Curtain-wipe reveal: the image unmasks from the bottom edge up.
      gsap.fromTo(
        wrap,
        { clipPath: "inset(0 0 100% 0)" },
        {
          clipPath: "inset(0 0 0% 0)",
          duration: 1.2,
          ease: "power4.inOut",
          scrollTrigger: {
            trigger: wrap,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: wrapRef, dependencies: [strength] }
  );

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div ref={imgRef} className="absolute inset-0 h-full w-full">
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} quality={90} className="object-cover" />
      </div>
    </div>
  );
}
