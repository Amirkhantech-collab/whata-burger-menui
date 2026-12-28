import Image from "next/image";
import Link from "next/link";
import { CATEGORIES } from "../lib/site";
import { CATEGORY_IMAGES } from "../lib/menu/images";
import { Icon } from "./Icons";

export default function CategoryGrid({ all = false }: { all?: boolean }) {
  const categories = all ? CATEGORIES : CATEGORIES.slice(0, 5);
  return (
    <div className={all ? "category-grid all-categories" : "category-grid"}>
      {categories.map((c, index) => {
        const image = CATEGORY_IMAGES[c.slug];
        // The last homepage tile spans both columns on a phone.
        const phoneWidth = !all && index === categories.length - 1 ? "91vw" : "44vw";
        return (
          <Link key={c.slug} prefetch={false} href={`/menu/${c.slug}`} className="category-tile">
            <Image src={image.src} alt={image.alt} fill loading={all && index === 0 ? "eager" : "lazy"}
              fetchPriority={all && index === 0 ? "auto" : "low"}
              sizes={all ? "(min-width: 1250px) 300px, (min-width: 850px) 23vw, (min-width: 701px) 31vw, 44vw" :
                "(min-width: 1250px) 230px, (min-width: 850px) 19vw, (min-width: 701px) " + (index < 3 ? "31vw, " : "46vw, ") + phoneWidth} />
            <span>{c.label} <span className="card-arrow"><Icon name="arrow" size={17} /></span></span>
          </Link>
        );
      })}
      {all && <Link prefetch={false} href="/meal-calculator" className="category-tile calculator-tile">
        <Icon name="calculator" size={36}/>
        <span>Meal calculator <span className="card-arrow"><Icon name="arrow" size={17} /></span></span>
      </Link>}
    </div>
  );
}
