// Deal Beacon: wires the board to the page. The deals live in data.js, the
// filter and sort rules in filters.js, the HTML in views.js — this file only
// reads the controls, re-renders, and routes.
//
//   #/            the board, with search and filters
//   #/deal/<id>   one deal, with every check behind it
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters, defaultState, sortDeals } from "./filters.js";
import { board, detail, missing } from "./views.js";

const app = document.getElementById("app");
const state = defaultState();

function renderBoard() {
  const shown = sortDeals(applyFilters(deals, state), state.sort);
  app.innerHTML = board(state, shown);
  const q = app.querySelector("#q");
  const category = app.querySelector("#category");
  const store = app.querySelector("#store");
  const minoff = app.querySelector("#minoff");
  const verdict = app.querySelector("#verdict");
  const sort = app.querySelector("#sort");
  q.addEventListener("input", () => {
    state.query = q.value;
    renderBoard();
    // Re-rendering rebuilds the search box, so put the caret back where it was.
    const next = app.querySelector("#q");
    next.focus();
    next.setSelectionRange(next.value.length, next.value.length);
  });
  for (const [el, key, parse] of [
    [category, "category", (v) => v],
    [store, "store", (v) => v],
    [minoff, "minOff", (v) => Number(v)],
    [verdict, "verdict", (v) => v],
    [sort, "sort", (v) => v],
  ]) {
    el.addEventListener("change", () => {
      state[key] = parse(el.value);
      renderBoard();
    });
  }
  document.title = "Deal Beacon — Black Friday 2026 deal finder";
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Beacon`;
    app.innerHTML = found ? detail(found) : missing();
  } else {
    renderBoard();
  }
  window.scrollTo(0, 0);
  // Rendering is synchronous, so the page is on screen by the time this runs.
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
