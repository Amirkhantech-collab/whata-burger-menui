"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { SearchEntry } from "../lib/menu/search-index";
import { menuMatcher } from "../lib/menu/match";
import { Icon } from "./Icons";

const suggestions = ["patty-melt", "honey-butter", "fries", "/meal-calculator", "/menu-prices", "/locations"];

export default function SearchBox({ index, onSelect }: { index: SearchEntry[]; onSelect: () => void }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const score = menuMatcher(q);
  const size = q.toLowerCase().match(/\b(kids|small|medium|large)\b/)?.[1];
  const matches = !open ? [] : q.trim()
    ? index.map(item => ({ item, rank: score(item.terms, item.label) }))
      .filter(hit => hit.rank > 0).sort((a, b) => b.rank - a.rank).map(({ item }) => {
        const quote = size && item.sizes?.[size];
        return size && quote ? { ...item, ...quote, calories: quote.calories, detail: size[0].toUpperCase() + size.slice(1) + " · " + item.detail } : item;
      })
    : suggestions.flatMap(key => index.filter(item => item.key === key));

  function dismiss() {
    setOpen(false);
    setActive(-1);
  }

  function update(value: string) {
    setQ(value);
    setActive(-1);
    setOpen(true);
    if (results.current) results.current.scrollTop = 0;
  }

  return (
    <div className="menu-search" role="search"
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) dismiss(); }}>
      <label htmlFor="menu-search" className="sr-only">Search the menu</label>
      <Icon name="search" />
      <input id="menu-search" type="search" role="combobox" aria-autocomplete="list"
        aria-expanded={open} aria-controls={open ? "menu-options" : undefined}
        aria-activedescendant={active >= 0 ? "suggestion-" + active : undefined}
        ref={input} value={q} onFocus={() => setOpen(true)} onClick={() => setOpen(true)}
        onChange={e => update(e.target.value)} placeholder="Search menu…" autoComplete="off"
        maxLength={100} enterKeyHint="search" spellCheck={false}
        onKeyDown={e => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Escape" && open) {
            e.preventDefault();
            dismiss();
          } else if (e.key === "Enter" && open && matches.length) {
            e.preventDefault();
            results.current?.querySelectorAll("a")[Math.max(0, active)]?.click();
          } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
            if (!matches.length) return;
            const next = e.key === "ArrowDown" ? (active + 1) % matches.length :
              (active <= 0 ? matches.length : active) - 1;
            setActive(next);
            results.current?.querySelectorAll("a")[next]?.scrollIntoView({ block: "nearest", behavior: "instant" });
          }
        }} />
      {q && <button type="button" aria-label="Clear search" onMouseDown={e => e.preventDefault()}
        onClick={() => { update(""); input.current?.focus(); }}><Icon name="close" size={18} /></button>}
      {open && (
        <div ref={results} className="search-results" onMouseDown={e => e.preventDefault()}>
          <p role="status">{q.trim() ? matches.length ? matches.length + (matches.length === 1 ? " result" : " results") :
            "No matches. Try “fries”, “shake” or “locations”." : "Quick picks"}</p>
          {matches.some(item => item.price) && <p>Store #111 · Nov 22, 2026 · Local prices vary</p>}
          <div id="menu-options" role="listbox" aria-label="Menu suggestions">
            {matches.map((item, i) => (
              <Link prefetch={false} key={item.key} href={item.href}
                role="option" id={"suggestion-" + i} aria-selected={i === active} tabIndex={-1}
                onClick={() => { dismiss(); setQ(""); input.current?.blur(); onSelect(); }}>
                {item.image ? <Image src={item.image} alt="" width={48} height={48} /> :
                  <i><Icon name={item.href === "/locations" ? "pin" : "arrow"} /></i>}
                <div><strong>{item.label}</strong><span>{item.detail}</span></div>
                {item.price && <div className="search-price">{item.price}<span>{item.calories}</span></div>}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
