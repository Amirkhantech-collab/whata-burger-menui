"use client";
import { useState } from "react";
import { CONTACT_EMAIL } from "../lib/site";

export default function ContactForm() {
  const [topic, setTopic] = useState("Correction");
  const [message, setMessage] = useState("");
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`[${topic}] Whataburger Menu Guide`)}&body=${encodeURIComponent(message)}`;
  return (
    <form onSubmit={(e) => { e.preventDefault(); window.location.href = mailto; }}>
      <label className="block text-sm font-semibold" htmlFor="topic">Topic</label>
      <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className="mt-1 w-full rounded-lg border border-orange-200 px-3 py-2">
        <option>Correction</option><option>Missing item</option><option>Other</option>
      </select>
      <label className="mt-4 block text-sm font-semibold" htmlFor="message">Message</label>
      <textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} required rows={6} placeholder="Describe the correction, including the page and the official source if you have one." className="mt-1 w-full rounded-lg border border-orange-200 px-3 py-2" />
      <p className="mt-2 text-xs text-stone-500">This opens your email app — nothing is sent until you send it there.</p>
      <button type="submit" className="mt-4 rounded-full bg-orange-700 px-5 py-2 font-semibold text-white hover:bg-orange-800">Open in my email app</button>
    </form>
  );
}
