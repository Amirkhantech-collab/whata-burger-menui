/** Shared by the header, the price list and the meal planner. */
function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’®™]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim()
    .replace(/\bbarb[ae]cue\b/g, "bbq").replace(/\bjunior\b/g, "jr")
    .replace(/\bwhatachickn\b/g, "chicken")
    .replace(/\bmilkshake/g, "shake").replace(/\b(and|with)\b/g, " ").replace(/ +/g, " ").trim();
}

// Allow one insertion, omission, substitution or adjacent swap in a longer word.
function near(a: string, b: string) {
  if (a.length < 4 || b.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) ++i;
  if (a.length !== b.length) {
    return a.length > b.length ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
  }
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

export function menuMatcher(query: string) {
  const phrase = normalize(query.slice(0, 100).replace(/^\s*#\s*1\s*$/, "whataburger"))
    .replace(/\btenders?\b/g, "strips").replace(/\bnuggets?\b/g, "bites")
    .replace(/\bbob\b/g, "breakfast on a bun").replace(/\bhbcb\b/g, "honey butter chicken biscuit")
    .replace(/\b(jalapenos|burgers|sandwiches|salads|shakes|malts|biscuits|wraps|taquitos)\b/g,
      word => word === "sandwiches" ? "sandwich" : word.slice(0, -1));
  // Preserve standalone tool queries while recognizing common menu questions.
  const item = phrase.replace(/^how much (is|are) (an? |the )?/, "")
    .replace(/^(?:how many )?(?:calories|price|prices|nutrition|cost) (?:in|of|for) (?:an? |the )?/, "")
    .replace(/ (?:calories|prices?|cost|nutrition)$/, "");
  const clean = item.replace(/^whataburger (?=near me|locations|hours|breakfast|menu|kids|deals|chicken|shakes?|drinks|allergen|dessert|fries)/, "");
  const tokens = clean.split(" ");
  return (terms: string, label = "") => {
    if (!query.trim()) return 1;
    if (!clean) return 0;
    const name = normalize(label);
    if (name === clean) return 100;
    if (name.startsWith(clean)) return 90;
    if (name.includes(clean)) return 80;
    const words = normalize(terms).split(" ");
    let score = 60;
    for (const token of tokens) {
      if (words.includes(token)) continue;
      if (words.some(word => word.startsWith(token))) score -= 1;
      else if (token.length >= 3 && words.some(word => word.includes(token))) score -= 2;
      else if (score > 30 && words.some(word => near(token, word))) score -= 30;
      else return 0;
    }
    return score;
  };
}
