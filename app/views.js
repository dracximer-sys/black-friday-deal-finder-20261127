// HTML for the deal board, the compare strip and the deal detail page.
// Every value from the data is escaped before it goes into the page.

import { CATEGORIES, STORES, VERDICT_LABELS, deals } from "./data.js";
import { compareGroups, percentOff } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const checkedAt = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";

function option(value, label, selected) {
  return `<option value="${escape(value)}"${selected ? " selected" : ""}>${escape(label)}</option>`;
}

export function toolbar(state, count) {
  return `<section class="toolbar" aria-label="Search and filter deals">
  <div class="field grow">
    <label for="q">Search</label>
    <input id="q" type="search" placeholder="Try &quot;AirPods&quot;, &quot;OLED&quot;, &quot;vacuum&quot;&hellip;" value="${escape(state.query)}">
  </div>
  <div class="field">
    <label for="category">Category</label>
    <select id="category">
      ${option("all", "All categories", state.category === "all")}
      ${CATEGORIES.map((c) => option(c, c, state.category === c)).join("")}
    </select>
  </div>
  <div class="field">
    <label for="store">Store</label>
    <select id="store">
      ${option("all", "All stores", state.store === "all")}
      ${STORES.map((s) => option(s, s, state.store === s)).join("")}
    </select>
  </div>
  <div class="field">
    <label for="minoff">Discount</label>
    <select id="minoff">
      ${option(0, "Any discount", state.minOff === 0)}
      ${option(25, "25% off or more", state.minOff === 25)}
      ${option(40, "40% off or more", state.minOff === 40)}
      ${option(50, "50% off or more", state.minOff === 50)}
    </select>
  </div>
  <div class="field">
    <label for="verdict">Verdict</label>
    <select id="verdict">
      ${option("all", "Any verdict", state.verdict === "all")}
      ${Object.entries(VERDICT_LABELS).map(([v, l]) => option(v, l, state.verdict === v)).join("")}
    </select>
  </div>
  <div class="field">
    <label for="sort">Sort by</label>
    <select id="sort">
      ${option("discount", "Biggest discount", state.sort === "discount")}
      ${option("price", "Lowest price", state.sort === "price")}
      ${option("verdict", "Best verdict first", state.sort === "verdict")}
    </select>
  </div>
  <p class="count">${count} of ${deals.length} deals</p>
</section>`;
}

export function compareStrip() {
  const groups = compareGroups(deals);
  if (groups.length === 0) return "";
  return `<section class="compare" aria-label="Same product at several stores">
  <h2>Same product, several stores — cheapest first</h2>
  <ul>
    ${groups
      .map(
        (g) => `<li><strong>${escape(g[0].title)}</strong><br>
          ${g
            .map(
              (d, i) =>
                `<span class="${i === 0 ? "best" : "other"}">${escape(d.store)} ${usd(d.price)}</span>${i < g.length - 1 ? " &middot; " : ""}`,
            )
            .join("")}</li>`,
      )
      .join("")}
  </ul>
</section>`;
}

export function dealCard(d) {
  return `<li class="card">
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="prices"><span class="sale">${usd(d.price)}</span> <span class="was">${usd(d.was)}</span> <span class="off">${percentOff(d)}% off</span></p>
  <span class="verdict ${d.verdict === "new-low" ? "new-low" : d.verdict}">${escape(VERDICT_LABELS[d.verdict])}</span>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="checked">Checked ${checkedAt(d.checked)} &middot; via ${escape(d.source)}</p>
  <p class="checked">You save ${usd(d.was - d.price)} off the usual price.</p>
  <a class="store-link" href="${escape(d.url)}" rel="noopener">See it at ${escape(d.store)} &rsaquo;</a>
</li>`;
}

export function board(state, shown) {
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  const biggest = Math.max(...deals.map(percentOff));
  return `<section class="hero">
  <h1>Real Black Friday deals, <em>checked today.</em></h1>
  <p>Every price was read on 27 November 2026 at the store or in a deals source
  that names the store. Each deal carries an honest verdict and the evidence behind it.</p>
  <ul class="stats">
    <li><b>${deals.length}</b> deals</li>
    <li><b>${STORES.length}</b> stores</li>
    <li><b>${newLows}</b> new lows</li>
    <li>Biggest cut <b>${biggest}% off</b></li>
  </ul>
</section>
${toolbar(state, shown.length)}
${compareStrip()}
${
  shown.length === 0
    ? '<p class="empty">No deal matches those filters. Try clearing the search or lowering the discount.</p>'
    : `<ul class="deals">${shown.map(dealCard).join("")}</ul>`
}`;
}

export function detail(d) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <h1>${escape(d.title)}</h1>
  <p class="meta">${escape(d.store)} &middot; ${escape(d.category)}</p>
  <p class="prices"><span class="sale">${usd(d.price)}</span> <span class="was">${usd(d.was)}</span> <span class="off">${percentOff(d)}% off</span></p>
  <span class="verdict ${d.verdict === "new-low" ? "new-low" : d.verdict}">${escape(VERDICT_LABELS[d.verdict])}</span>
  <dl>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
    <dt>Sale price</dt><dd>${usd(d.price)}</dd>
    <dt>Usual price</dt><dd>${usd(d.was)}</dd>
    <dt>Discount</dt><dd>${percentOff(d)}% off — you save ${usd(d.was - d.price)}</dd>
    <dt>Verdict</dt><dd><strong>${escape(VERDICT_LABELS[d.verdict])}</strong> — ${escape(d.evidence)}</dd>
    <dt>Price checked</dt><dd>${checkedAt(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <a class="store-link" href="${escape(d.url)}" rel="noopener">See it at ${escape(d.store)} &rsaquo;</a>
</article>`;
}

export function missing() {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<h1>Not found</h1>
<p>There is no deal at this address.</p>`;
}
