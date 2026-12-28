"use client";
import type { ImageLoaderProps } from "next/image";

// scripts/hostinger.mjs creates these files from the local originals.
export default function staticImage({ src, width }: ImageLoaderProps) {
  return src.replace(/\.jpg$/, "-" + width + ".webp");
}
