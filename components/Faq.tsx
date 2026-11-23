export default function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((f) => (
        <details key={f.q} className="rounded-xl border border-orange-100 bg-white p-4">
          <summary className="cursor-pointer font-semibold">{f.q}</summary>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
