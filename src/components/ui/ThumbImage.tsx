"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export function ThumbImage({ src, alt = "", ...props }: ImageProps) {
  const [failure, setFailure] = useState<{src: ImageProps["src"]; count: number}>({src, count: 0});
  const count = failure.src === src ? failure.count : 0;
  const youtube = typeof src === "string" && src.startsWith("https://i.ytimg.com/vi/");
  const actual = count === 0 ? src : youtube && count === 1 ? (src as string).replace(/[^/]+\.jpg$/, "default.jpg") : "/images/reel-neutral.webp";
  return <Image {...props} alt={alt} src={actual} onError={() => { if (actual !== "/images/reel-neutral.webp") setFailure({src,count:count+1}); }} />;
}
