import Link from "next/link";
import Image from "next/image";
import type { MenuItem } from "../lib/menu-data";
import { categoryBySlug } from "../lib/site";
import { PRODUCT_IMAGES, ILLUSTRATIVE_CAPTION } from "../lib/menu/images";

/**
 * Menu card. Publication rules (Phase 6B-1):
 * - A verified price is NEVER shown bare: the store + verification-date
 *   context from the item's price note always accompanies it.
 * - Verified nutrition shows the verified values with their check date.
 * - When a field is not verified, the card says so plainly instead of
 *   implying a value.
 */
export default function MenuCard({ item }: { item: MenuItem }) {
  const cat = categoryBySlug(item.category);
  const image = PRODUCT_IMAGES[item.id];
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm transition hover:shadow-md">
      {image ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-orange-50">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <div
          className="flex h-28 items-center justify-center bg-gradient-to-br from-orange-50 to-amber-100 text-4xl font-black text-brand"
          role="img"
          aria-label={`Illustration placeholder for ${item.name}`}
        >
          {item.name.charAt(0)}
        </div>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap gap-2 text-xs">
          <span className="rounded-full bg-orange-100 px-2 py-0.5 font-semibold text-orange-800">{cat?.label}</span>
          {item.limitedTime && (
            <span className="rounded-full bg-amber-100 px-2 py-0.5 font-semibold text-amber-900">Limited time — verify availability</span>
          )}
          {item.verificationStatus === "verified" && (
            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">Verified at Store #111</span>
          )}
        </div>
        <h3 className="text-lg font-bold leading-snug text-charcoal">
          {item.pageHref ? (
            <Link href={item.pageHref} className="hover:underline">{item.name}</Link>
          ) : (
            item.name
          )}
        </h3>
        <p className="text-sm leading-relaxed text-stone-600">{item.description}</p>
        <p className="text-xs text-stone-500">Availability: {item.availability}</p>
        {item.priceUsd !== null ? (
          <p className="text-sm text-charcoal">
            <span className="font-bold">${item.priceUsd.toFixed(2)}</span>{" "}
            <span className="text-xs text-stone-500">· {item.priceNote}</span>
          </p>
        ) : (
          <p className="text-xs text-stone-500">Price: {item.priceNote}</p>
        )}
        {item.calories !== null ? (
          <p className="text-xs text-stone-600">
            Nutrition (verified {item.lastChecked}): <span className="font-semibold text-charcoal">{item.calories} Cal</span>
            {item.proteinGrams !== null && <> · {item.proteinGrams} g protein</>}
            {item.sodiumMg !== null && <> · {item.sodiumMg} mg sodium</>}
          </p>
        ) : item.nutritionNote ? (
          <p className="text-xs text-stone-500">{item.nutritionNote}</p>
        ) : (
          <p className="text-xs text-stone-500">
            Nutrition: not yet verified for this item — see the Nutrition page for how to check official values.
          </p>
        )}
        <p className="mt-auto pt-2 text-xs text-stone-400">
          Checked {item.lastChecked} · {image ? ILLUSTRATIVE_CAPTION : item.imageNote}
        </p>
        <Link href={`/menu/${item.category}`} className="text-sm font-semibold text-orange-700 hover:underline">
          See all {cat?.label} →
        </Link>
        {item.pageHref && (
          <Link href={item.pageHref} className="text-sm font-semibold text-orange-700 hover:underline">
            Full details, nutrition &amp; ingredients →
          </Link>
        )}
      </div>
    </article>
  );
}
