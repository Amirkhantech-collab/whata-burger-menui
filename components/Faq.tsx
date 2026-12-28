export default function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="questions">
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
