// Filtering and sorting for the deal board. Pure functions over the deal
// list: no DOM here, so the same rules drive the list, the count and the
// compare strip.

import { VERDICT_ORDER } from "./data.js";

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export function defaultState() {
  return { query: "", category: "all", store: "all", minOff: 0, verdict: "all", sort: "discount" };
}

export function applyFilters(all, state) {
  const q = state.query.trim().toLowerCase();
  return all.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (state.category !== "all" && d.category !== state.category) return false;
    if (state.store !== "all" && d.store !== state.store) return false;
    if (state.verdict !== "all" && d.verdict !== state.verdict) return false;
    if (percentOff(d) < state.minOff) return false;
    return true;
  });
}

export function sortDeals(shown, sort) {
  const list = [...shown];
  if (sort === "discount") return list.sort((a, b) => percentOff(b) - percentOff(a) || a.price - b.price);
  if (sort === "price") return list.sort((a, b) => a.price - b.price || percentOff(b) - percentOff(a));
  if (sort === "verdict") {
    // New lows first, then strong prices, and within a verdict the bigger cut wins.
    return list.sort(
      (a, b) => VERDICT_ORDER.indexOf(a.verdict) - VERDICT_ORDER.indexOf(b.verdict) || percentOff(b) - percentOff(a),
    );
  }
  return list;
}

// Groups of the same product sold at two or more stores, with the cheapest
// entry first, for the cross-store comparison strip. A product at a single
// store has no group to compare, so it never appears here.
export function compareGroups(all) {
  const byGroup = new Map();
  for (const d of all) {
    if (!d.group) continue;
    if (!byGroup.has(d.group)) byGroup.set(d.group, []);
    byGroup.get(d.group).push(d);
  }
  return [...byGroup.values()]
    .filter((g) => g.length > 1)
    .map((g) => [...g].sort((a, b) => a.price - b.price));
}
