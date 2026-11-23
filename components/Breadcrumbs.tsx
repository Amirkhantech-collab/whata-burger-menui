import Link from "next/link";

export default function Breadcrumbs({ crumbs }: { crumbs: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-stone-500">
      <ol className="flex flex-wrap gap-1">
        {crumbs.map((c, i) => (
          <li key={c.name} className="flex gap-1">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href ? <Link href={c.href} className="hover:underline">{c.name}</Link> : <span aria-current="page" className="text-stone-800">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
