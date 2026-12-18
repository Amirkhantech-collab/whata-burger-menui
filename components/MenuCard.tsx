import Link from "next/link";
import Image from "next/image";
import type { MenuItem } from "../lib/menu-data";
import { categoryBySlug } from "../lib/site";
import { CATEGORY_IMAGES, PRODUCT_IMAGES } from "../lib/menu/images";

export default function MenuCard({ item }: { item: MenuItem }) {
  const category = categoryBySlug(item.category);
  const image = PRODUCT_IMAGES[item.id] ?? CATEGORY_IMAGES[item.category];
  const href = item.pageHref ?? `/menu/${item.category}`;

  return (
    <article className="group relative aspect-[4/3] min-h-64 overflow-hidden rounded-xl bg-gradient-to-br from-orange-900 to-stone-950 shadow-sm">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/35 to-stone-950/5" aria-hidden="true" />
      <div className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-charcoal shadow-sm">
        <span className="text-sm font-extrabold tabular-nums">
          {item.priceUsd !== null ? `$${item.priceUsd.toFixed(2)}` : "Price unverified"}
        </span>
      </div>
      <div className="absolute right-3 top-3 flex flex-wrap justify-end gap-1">
        <span className="rounded-full bg-stone-950/60 px-2 py-1 text-[10px] font-medium text-white backdrop-blur">
          Illustrative photo
        </span>
        {item.limitedTime && (
          <span className="rounded-full bg-amber-300 px-2 py-1 text-[10px] font-bold text-stone-900">
            Limited time
          </span>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-orange-200">{category?.label}</p>
        <h3 className="mt-1 text-lg font-bold leading-tight sm:text-xl">
          <Link href={href} className="rounded-sm hover:underline">{item.name}</Link>
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/85 sm:text-sm">{item.description}</p>
        {item.calories !== null && (
          <p className="mt-1 text-xs font-medium text-white/80">{item.calories} Cal</p>
        )}
        <Link href={href} className="mt-2 inline-flex rounded-sm text-sm font-bold text-white underline decoration-white/60 underline-offset-4 hover:decoration-white">
          See more
        </Link>
      </div>
    </article>
  );
}
