"use client";

import Image, { ImageProps } from "next/image";
import { useState, useCallback } from "react";

interface ClinicalImageProps extends Omit<ImageProps, "src" | "onError"> {
  src: string;
}

export default function ClinicalImage({
  src,
  alt,
  ...props
}: ClinicalImageProps) {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = useCallback(() => {
    setImgSrc((current) => {
      if (current.endsWith(".png")) {
        return current.replace(/\.png$/, ".svg");
      }
      return "/cases/placeholder.svg";
    });
  }, []);

  return (
    <Image {...props} src={imgSrc} alt={alt} onError={handleError} />
  );
}
