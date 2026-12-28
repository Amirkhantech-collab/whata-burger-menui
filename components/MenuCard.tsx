import Link from "next/link";
import Image from "next/image";
import type { MenuItem } from "../lib/menu-data";
import { PRODUCT_IMAGES } from "../lib/menu/images";
import { Icon } from "./Icons";

export default function MenuCard({ item, compact = false }: { item: MenuItem; compact?: boolean }) {
  const image = PRODUCT_IMAGES[item.id];
  if (!item.pageHref || !image) return null;
  return (
    <article className={compact ? "surface-card menu-item menu-item--compact" : "surface-card menu-item"}>
      <Link prefetch={false} href={item.pageHref} className="item-link">
        <div className="item-photo">
          <Image src={image.src} alt={image.alt} fill loading="lazy" fetchPriority="low"
            sizes={compact ? "(min-width: 1250px) 285px, (min-width: 1024px) 23vw, (min-width: 640px) 30vw, 44vw"
              : "(min-width: 1250px) 390px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 91vw"} />
          {item.limitedTime && <span>Seasonal · Check availability</span>}
        </div>
        <div className="item-copy">
          <h3>{item.name}</h3>
          {!compact && <p>{item.description}</p>}
          <div className="item-info">
            <div>
              <strong>{item.priceUsd !== null ? `$${item.priceUsd.toFixed(2)}` : "Check price"}</strong>
              {(item.calories !== null || (compact && item.proteinGrams !== null)) && (
                <div className="item-nutrition">
                  {item.calories !== null && <span><Icon name="flame" size={13} />{item.calories} Cal</span>}
                  {compact && item.proteinGrams !== null && <span>{item.proteinGrams} g protein</span>}
                </div>
              )}
            </div>
            <span className="card-arrow"><Icon name="arrow" size={17} /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
