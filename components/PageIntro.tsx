import Image from "next/image";
import type { ReactNode } from "react";
import type { SiteImage } from "../lib/menu/images";

export default function PageIntro({
  title, description, image, actions, tone = "warm",
}: {
  title: string;
  description: ReactNode;
  image: SiteImage;
  actions?: ReactNode;
  tone?: "warm" | "dark";
}) {
  return (
    <section className="page-intro photo-hero" data-tone={tone} aria-labelledby="page-title">
      <div className="page-intro-image photo-hero-media">
        <Image src={image.src} alt="" fill preload sizes="100vw" />
      </div>
      <div className="page-intro-copy photo-hero-copy site-width">
        <h1 id="page-title">{title}</h1>
        <p>{description}</p>
        {actions && <div className="page-intro-actions">{actions}</div>}
      </div>
    </section>
  );
}
