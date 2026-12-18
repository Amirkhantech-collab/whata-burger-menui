export default function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-2">
      {faqs.map((f) => (
        <details key={f.q} className="rounded-lg border border-orange-100 bg-white px-3 py-2.5">
          <summary className="cursor-pointer font-semibold">{f.q}</summary>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
