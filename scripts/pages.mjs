#!/usr/bin/env node
// pages.mjs — build static GitHub Pages site into site/dist (multi-model runs)
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { walkEntries } from "./lib/provider.mjs";
import { buildCatalog, writeCatalog } from "./lib/catalog.mjs";
import { listRuns, pickDefaultRun } from "./lib/runs.mjs";
import { CATEGORIES } from "./lib/helpers.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const OUT_FINAL = path.join(ROOT, "site", "dist");
// Build locally first — kio-fuse/SFTP often EIO on deep wipe/write in site/dist.
const OUT = process.env.PAGES_OUT || path.join(os.tmpdir(), "dpc-pages-dist");
const CAT_ORDER = CATEGORIES;

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escAttr(s) {
  return esc(s).replaceAll("'", "&#39;");
}

/** Short chip label from model id / slug (drop quant suffixes). */
function shortModel(modelOrSlug) {
  const raw = String(modelOrSlug || "unknown");
  let s = raw
    .replace(/-ud-q\d.*$/i, "")
    .replace(/_ud_q\d.*$/i, "")
    .replace(/-q\d[_-]k.*$/i, "");
  if (s.includes("/")) s = s.split("/").pop();
  s = s.replace(/[_]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  if (s.length > 28) s = s.slice(0, 26) + "…";
  return s || raw.slice(0, 24);
}

function copyFile(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  let names = [];
  try {
    names = fs.readdirSync(src);
  } catch {
    return;
  }
  for (const name of names) {
    // Evidence files are not needed on the public site.
    if (/\.rejected\./i.test(name) || name.endsWith(".rejected.png")) continue;
    const s = path.join(src, name);
    const d = path.join(dest, name);
    let st;
    try {
      st = fs.statSync(s);
    } catch {
      continue;
    }
    if (st.isDirectory()) copyDir(s, d);
    else {
      try {
        fs.copyFileSync(s, d);
      } catch (err) {
        if (err.code !== "ENOENT") throw err;
      }
    }
  }
}

function shell({ title, body, root, scripts = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${esc(title)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
  <link rel="stylesheet" href="${root}/assets/site.css"/>
</head>
<body>
${body}
${scripts}
</body>
</html>
`;
}

function writeCss() {
  fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
  fs.writeFileSync(
    path.join(OUT, "assets", "site.css"),
    `:root{--bg:#0c0f12;--ink:#f2efe8;--muted:#9aa3ad;--line:#24303a;--accent:#7ec8c3;--card:#141a20;--chip:#1a232c;--chip-on:#243a3a}
*{box-sizing:border-box}html,body{margin:0;background:var(--bg);color:var(--ink);font-family:"IBM Plex Sans",system-ui,sans-serif}
a{color:var(--accent);text-decoration:none}a:hover{text-decoration:underline}
.wrap{width:min(1180px,calc(100% - 2.5rem));margin:0 auto}
header.site{padding:2.5rem 0 1.5rem;border-bottom:1px solid var(--line);margin-bottom:1.5rem}
header.site .brand{font-family:Fraunces,Georgia,serif;font-size:clamp(1.8rem,4vw,2.6rem);font-weight:700;letter-spacing:-.02em;color:var(--ink);text-decoration:none}
header.site p{color:var(--muted);max-width:42rem;line-height:1.5;margin:.6rem 0 0}
.nav-cats{display:flex;flex-wrap:wrap;gap:.75rem 1.25rem;margin-top:1rem;font-size:.9rem}
.toolbar{display:flex;flex-direction:column;gap:1rem;padding:0 0 1.5rem;border-bottom:1px solid var(--line);margin-bottom:1.75rem}
.toolbar-row{display:flex;flex-wrap:wrap;align-items:center;gap:.55rem .65rem}
.toolbar-label{font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);min-width:4.5rem}
.chip{appearance:none;border:1px solid var(--line);background:var(--chip);color:var(--ink);padding:.35rem .7rem;font:inherit;font-size:.82rem;cursor:pointer;border-radius:0}
.chip:hover{border-color:var(--accent)}
.chip[aria-pressed="true"],.chip.is-on{background:var(--chip-on);border-color:var(--accent);color:var(--accent)}
.chip .n{color:var(--muted);font-size:.75rem;margin-left:.25rem}
.toolbar select{background:var(--chip);color:var(--ink);border:1px solid var(--line);padding:.35rem .55rem;font:inherit;font-size:.85rem}
.toolbar .status{color:var(--muted);font-size:.85rem;margin-left:auto}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.25rem;padding-bottom:1rem}
.card{background:var(--card);border:1px solid var(--line);overflow:hidden;display:flex;flex-direction:column}
.card[hidden]{display:none!important}
.card img{width:100%;aspect-ratio:1200/630;object-fit:cover;display:block;background:#000}
.card .thumb-slot{position:relative}
.card .thumb-fallback{aspect-ratio:1200/630;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.35rem;color:var(--muted);border-bottom:1px solid var(--line);text-decoration:none;background:var(--card);font-size:.85rem;text-align:center;padding:1rem}
.card .thumb-fallback strong{color:var(--ink);font-weight:500;font-size:.9rem}
.card img.thumb[hidden],.card .thumb-fallback[hidden]{display:none!important}
.card .body{padding:1rem 1.1rem 1.2rem;display:flex;flex-direction:column;gap:.55rem;flex:1}
.card h2{font-family:Fraunces,Georgia,serif;font-size:1.15rem;margin:0;font-weight:600}
.card .summary{color:var(--muted);font-size:.9rem;line-height:1.45;margin:0;flex:1}
.card .meta{font-size:.75rem;color:var(--muted);letter-spacing:.04em;text-transform:uppercase}
.card .links{display:flex;flex-wrap:wrap;gap:.75rem;font-size:.85rem;align-items:center}
.model-dots{display:flex;flex-wrap:wrap;gap:.3rem}
.model-dots span{border:1px solid var(--line);padding:.12rem .4rem;font-size:.68rem;color:var(--muted);letter-spacing:.02em;text-transform:none}
.model-dots span.is-active{border-color:var(--accent);color:var(--accent)}
.section-head{display:flex;align-items:baseline;justify-content:space-between;gap:1rem;margin:0 0 1rem}
.section-head h2{font-family:Fraunces,Georgia,serif;font-size:1.4rem;margin:0}
.section-head .count{color:var(--muted);font-size:.85rem}
.cat-section[hidden]{display:none!important}
.empty-hint{color:var(--muted);padding:2rem 0;display:none}
.empty-hint.is-visible{display:block}
h1.page{font-family:Fraunces,Georgia,serif;font-size:clamp(1.6rem,3vw,2.2rem);margin:0 0 .5rem}
.entry-layout{display:grid;gap:1.5rem;padding-bottom:3rem}
@media(min-width:960px){.entry-layout{grid-template-columns:minmax(0,1.55fr) minmax(260px,.85fr);align-items:start}}
.side{display:flex;flex-direction:column;gap:1rem}
.side .prompt{background:var(--card);border:1px solid var(--line);padding:1rem;overflow:auto;max-height:28rem;font-size:.82rem;line-height:1.45;white-space:pre-wrap}
.tags{display:flex;flex-wrap:wrap;gap:.4rem}
.tags span{border:1px solid var(--line);padding:.2rem .5rem;font-size:.75rem;color:var(--muted)}
.run-label{font-size:.8rem;color:var(--muted);margin:.25rem 0 .5rem}
.frame-wrap{border:1px solid var(--line);background:#000;aspect-ratio:1200/630;overflow:hidden;position:relative}
.frame-wrap img,.frame-wrap iframe{width:100%;height:100%;border:0;display:block;background:#000;object-fit:cover}
.frame-wrap .no-media{color:var(--muted);display:flex;align-items:center;justify-content:center;height:100%;font-size:.9rem;padding:1rem;text-align:center}
.compare-bar{display:flex;flex-wrap:wrap;align-items:center;gap:.65rem;margin:1rem 0 .85rem}
.compare-bar .mode-toggle{display:inline-flex;border:1px solid var(--line)}
.compare-bar .mode-toggle button{appearance:none;background:var(--chip);color:var(--muted);border:0;border-right:1px solid var(--line);padding:.4rem .75rem;font:inherit;font-size:.82rem;cursor:pointer}
.compare-bar .mode-toggle button:last-child{border-right:0}
.compare-bar .mode-toggle button[aria-pressed="true"]{background:var(--chip-on);color:var(--accent)}
.compare-bar .hint{color:var(--muted);font-size:.8rem}
.shots-gallery{display:grid;gap:1rem;grid-template-columns:1fr}
@media(min-width:720px){.shots-gallery{grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}}
.shots-gallery[hidden],.live-compare[hidden]{display:none!important}
.shot-card{min-width:0;margin:0}
.shot-card figcaption{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.4rem;margin-top:.45rem;font-size:.8rem;color:var(--muted)}
.shot-card figcaption strong{color:var(--ink);font-weight:500}
.compare-mobile-tabs{display:none;gap:.4rem;margin-bottom:.75rem}
.compare-grid{display:grid;gap:1rem}
@media(min-width:720px){.compare-grid.is-duo{grid-template-columns:1fr 1fr}}
@media(max-width:719px){
  .compare-mobile-tabs{display:flex}
  .compare-grid.is-duo .pane[data-pane="b"]{display:none}
  .compare-grid.is-duo.show-b .pane[data-pane="a"]{display:none}
  .compare-grid.is-duo.show-b .pane[data-pane="b"]{display:block}
}
.pane{min-width:0}
.pane-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.5rem;margin-bottom:.5rem}
.pane-head select{background:var(--chip);color:var(--ink);border:1px solid var(--line);padding:.35rem .5rem;font:inherit;font-size:.82rem;max-width:100%}
.pane-meta{font-size:.75rem;color:var(--muted)}
.pane-actions{display:flex;flex-wrap:wrap;gap:.65rem;margin-top:.45rem;font-size:.82rem}
footer.site{border-top:1px solid var(--line);padding:1.5rem 0 2.5rem;color:var(--muted);font-size:.85rem;margin-top:2rem}
`
  );
}

function writeCatalogJs() {
  fs.writeFileSync(
    path.join(OUT, "assets", "catalog.js"),
    `(() => {
  const params = new URLSearchParams(location.search);
  const cards = [...document.querySelectorAll(".card[data-id]")];
  const sections = [...document.querySelectorAll(".cat-section")];
  const statusEl = document.getElementById("filter-status");
  const emptyEl = document.getElementById("empty-hint");
  const modelBar = document.getElementById("filter-models");
  const catBar = document.getElementById("filter-cats");
  const sortSel = document.getElementById("filter-sort");
  const compareBtn = document.getElementById("filter-compare");

  let models = new Set((params.get("model") || "").split(",").filter(Boolean));
  let cats = new Set((params.get("cat") || "").split(",").filter(Boolean));
  let compareOnly = params.get("compare") === "1";
  let sort = params.get("sort") || "category";

  function syncChips(bar, selected) {
    if (!bar) return;
    bar.querySelectorAll(".chip[data-value]").forEach((btn) => {
      const on = selected.has(btn.dataset.value);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-on", on);
    });
  }

  function writeUrl() {
    const p = new URLSearchParams();
    if (models.size) p.set("model", [...models].sort().join(","));
    if (cats.size) p.set("cat", [...cats].sort().join(","));
    if (compareOnly) p.set("compare", "1");
    if (sort && sort !== "category") p.set("sort", sort);
    const q = p.toString();
    history.replaceState(null, "", q ? "?" + q : location.pathname);
  }

  function cardModels(card) {
    return (card.dataset.models || "").split(",").filter(Boolean);
  }

  function pickPreview(card) {
    let map = {};
    try { map = JSON.parse(card.dataset.previews || "{}"); } catch {}
    const def = card.dataset.defaultSlug;
    const cardMs = cardModels(card);
    // Honest binding: never show model B's shot while claiming model A.
    // With a model filter: only a filtered slug that actually has a shot.
    // Without: default if it has a shot, else any available shot.
    let owner = null;
    let src = "";
    if (models.size) {
      owner = [...models].find((m) => map[m] && cardMs.includes(m)) || null;
      src = owner ? map[owner] : "";
    } else {
      if (def && map[def]) owner = def;
      else owner = Object.keys(map)[0] || null;
      src = (owner && map[owner]) || card.dataset.fallbackPreview || "";
      if (!owner && src) owner = def || null;
    }
    const img = card.querySelector("img.thumb");
    const fallback = card.querySelector(".thumb-fallback");
    const metaEl = card.querySelector("[data-preview-meta]");
    if (src && img) {
      img.src = src;
      img.hidden = false;
      if (fallback) fallback.hidden = true;
    } else {
      if (img) img.hidden = true;
      if (fallback) {
        fallback.hidden = false;
        const filtered = models.size ? [...models].filter((m) => cardMs.includes(m)) : [];
        const label = filtered[0] || def || "run";
        const hasDemo = (card.dataset.demos || "").split(",").includes(label);
        fallback.innerHTML = hasDemo
          ? "<strong>No shot yet</strong><span>Demo ready — open to compare live</span>"
          : "<strong>No preview</strong><span>Shot / demo missing</span>";
      }
    }
    if (metaEl) {
      const shown = owner || (models.size ? [...models].find((m) => cardMs.includes(m)) : def) || "";
      const short = shown
        ? (card.querySelector('.model-dots span[data-slug="' + CSS.escape(shown) + '"]')?.textContent || shown)
        : "";
      metaEl.textContent = short ? (src ? short + " shot" : short + " · no shot") : "";
    }
    card.querySelectorAll(".model-dots span").forEach((dot) => {
      const active = owner
        ? dot.dataset.slug === owner
        : models.size
          ? models.has(dot.dataset.slug)
          : dot.dataset.slug === def;
      dot.classList.toggle("is-active", Boolean(active));
    });
  }

  function sortCards() {
    const collator = new Intl.Collator("en", { sensitivity: "base" });
    const bySection = new Map();
    for (const card of cards) {
      const cat = card.dataset.category;
      if (!bySection.has(cat)) bySection.set(cat, []);
      bySection.get(cat).push(card);
    }
    for (const [, list] of bySection) {
      list.sort((a, b) => {
        if (sort === "title") return collator.compare(a.dataset.title || "", b.dataset.title || "");
        if (sort === "updated") return (b.dataset.updated || "").localeCompare(a.dataset.updated || "");
        if (sort === "runs") return (Number(b.dataset.runCount) || 0) - (Number(a.dataset.runCount) || 0);
        return collator.compare(a.dataset.title || "", b.dataset.title || "");
      });
      const grid = list[0]?.parentElement;
      if (!grid) continue;
      for (const c of list) grid.appendChild(c);
    }
  }

  function apply() {
    syncChips(modelBar, models);
    syncChips(catBar, cats);
    if (compareBtn) {
      compareBtn.setAttribute("aria-pressed", compareOnly ? "true" : "false");
      compareBtn.classList.toggle("is-on", compareOnly);
    }
    if (sortSel) sortSel.value = sort;
    sortCards();

    let visible = 0;
    for (const card of cards) {
      const ms = cardModels(card);
      const modelOk = !models.size || ms.some((m) => models.has(m));
      const catOk = !cats.size || cats.has(card.dataset.category);
      const compareOk = !compareOnly || Number(card.dataset.runCount) >= 2;
      const show = modelOk && catOk && compareOk;
      card.hidden = !show;
      if (show) {
        visible++;
        pickPreview(card);
      }
    }
    for (const sec of sections) {
      const any = [...sec.querySelectorAll(".card")].some((c) => !c.hidden);
      sec.hidden = !any;
      const count = sec.querySelector(".count");
      if (count) {
        const n = [...sec.querySelectorAll(".card")].filter((c) => !c.hidden).length;
        count.textContent = n + (n === 1 ? " entry" : " entries");
      }
    }
    if (statusEl) statusEl.textContent = visible + " / " + cards.length + " shown";
    if (emptyEl) emptyEl.classList.toggle("is-visible", visible === 0);
    writeUrl();
  }

  function toggleSet(set, value) {
    if (set.has(value)) set.delete(value);
    else set.add(value);
  }

  modelBar?.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip[data-value]");
    if (!btn) return;
    toggleSet(models, btn.dataset.value);
    apply();
  });
  catBar?.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip[data-value]");
    if (!btn) return;
    toggleSet(cats, btn.dataset.value);
    apply();
  });
  compareBtn?.addEventListener("click", () => {
    compareOnly = !compareOnly;
    apply();
  });
  sortSel?.addEventListener("change", () => {
    sort = sortSel.value || "category";
    apply();
  });
  document.getElementById("filter-clear")?.addEventListener("click", () => {
    models = new Set();
    cats = new Set();
    compareOnly = false;
    sort = "category";
    apply();
  });

  apply();
})();
`
  );
}

function writeEntryJs() {
  fs.writeFileSync(
    path.join(OUT, "assets", "entry.js"),
    `(() => {
  const root = document.getElementById("compare-root");
  if (!root) return;
  let runs = [];
  try { runs = JSON.parse(root.dataset.runs || "[]"); } catch { runs = []; }
  if (!runs.length) return;

  const modeStill = root.querySelector('[data-mode="still"]');
  const modeLive = root.querySelector('[data-mode="live"]');
  const gallery = root.querySelector(".shots-gallery");
  const live = root.querySelector(".live-compare");
  const grid = root.querySelector(".compare-grid");
  const mobileTabs = root.querySelectorAll("[data-mobile-pane]");
  const panes = {
    a: root.querySelector('[data-pane="a"]'),
    b: root.querySelector('[data-pane="b"]'),
  };

  const params = new URLSearchParams(location.search);
  let mode = params.get("view") === "live" ? "live" : "still";
  let sel = {
    a: params.get("a") || runs[0]?.slug,
    b: params.get("b") || runs[1]?.slug || runs[0]?.slug,
  };
  if (sel.a === sel.b && runs.length > 1) {
    sel.b = runs.find((r) => r.slug !== sel.a)?.slug || sel.b;
  }

  function runBySlug(slug) {
    return runs.find((r) => r.slug === slug) || runs[0];
  }

  function writeUrl() {
    const p = new URLSearchParams();
    if (mode === "live") p.set("view", "live");
    if (mode === "live" && sel.a) p.set("a", sel.a);
    if (mode === "live" && panes.b && sel.b) p.set("b", sel.b);
    const q = p.toString();
    history.replaceState(null, "", q ? "?" + q : location.pathname);
  }

  function renderPane(key) {
    const pane = panes[key];
    if (!pane) return;
    const run = runBySlug(sel[key]);
    if (!run) return;
    sel[key] = run.slug;
    const select = pane.querySelector("select");
    if (select) select.value = run.slug;
    const meta = pane.querySelector(".pane-meta");
    if (meta) {
      const bits = [run.label || run.slug];
      if (run.score != null) bits.push("score " + run.score);
      meta.textContent = bits.join(" · ");
    }
    const frame = pane.querySelector(".frame-wrap");
    if (!frame) return;
    frame.innerHTML = "";
    if (run.demo) {
      const iframe = document.createElement("iframe");
      iframe.src = run.demo;
      iframe.title = run.label || run.slug;
      iframe.loading = "lazy";
      frame.appendChild(iframe);
    } else {
      const miss = document.createElement("div");
      miss.className = "no-media";
      miss.textContent = "No demo for this run";
      frame.appendChild(miss);
    }
    const open = pane.querySelector("[data-open-demo]");
    if (open) {
      if (run.demo) {
        open.href = run.demo;
        open.hidden = false;
      } else {
        open.hidden = true;
      }
    }
  }

  function setMode(next) {
    mode = next;
    const isLive = mode === "live";
    modeStill?.setAttribute("aria-pressed", !isLive ? "true" : "false");
    modeLive?.setAttribute("aria-pressed", isLive ? "true" : "false");
    if (gallery) gallery.hidden = isLive;
    if (live) live.hidden = !isLive;
    if (isLive) {
      renderPane("a");
      renderPane("b");
    }
    writeUrl();
  }

  modeStill?.addEventListener("click", () => setMode("still"));
  modeLive?.addEventListener("click", () => setMode("live"));
  root.querySelectorAll("[data-go-live]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slug = btn.dataset.goLive;
      if (slug) sel.a = slug;
      setMode("live");
    });
  });

  for (const [key, pane] of Object.entries(panes)) {
    pane?.querySelector("select")?.addEventListener("change", (e) => {
      sel[key] = e.target.value;
      if (key === "a" && sel.b === sel.a && runs.length > 1) {
        const other = runs.find((r) => r.slug !== sel.a);
        if (other && panes.b) sel.b = other.slug;
      }
      renderPane("a");
      renderPane("b");
      writeUrl();
    });
  }

  mobileTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      const which = btn.dataset.mobilePane;
      mobileTabs.forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
      grid?.classList.toggle("show-b", which === "b");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.matches("input, textarea, select")) return;
    if (e.key === "l" || e.key === "L") setMode(mode === "live" ? "still" : "live");
    if (mode !== "live") return;
    if (e.key === "1" && panes.a) {
      grid?.classList.remove("show-b");
      mobileTabs.forEach((b) => b.setAttribute("aria-pressed", b.dataset.mobilePane === "a" ? "true" : "false"));
    }
    if (e.key === "2" && panes.b) {
      grid?.classList.add("show-b");
      mobileTabs.forEach((b) => b.setAttribute("aria-pressed", b.dataset.mobilePane === "b" ? "true" : "false"));
    }
  });

  setMode(mode);
})();
`
  );
}

function runPayload(r) {
  return {
    slug: r.slug,
    label: shortModel(r.model || r.slug),
    model: r.model || r.slug,
    demo: r.has_demo ? `runs/${r.slug}/${r.demo_name || "demo/index.html"}` : null,
    preview: r.preview_name ? `runs/${r.slug}/${r.preview_name}` : null,
    score: r.review_score != null && Number.isFinite(r.review_score) ? r.review_score : null,
  };
}

function modelOptions(runs, selected) {
  return runs
    .map(
      (r) =>
        `<option value="${escAttr(r.slug)}"${r.slug === selected ? " selected" : ""}>${esc(
          shortModel(r.model || r.slug)
        )}${r.review_score != null ? ` (${r.review_score})` : ""}</option>`
    )
    .join("");
}

function paneHtml(key, runs, selected) {
  const run = runs.find((r) => r.slug === selected) || runs[0];
  return `<div class="pane" data-pane="${key}">
  <div class="pane-head">
    <select aria-label="Model ${key.toUpperCase()}">${modelOptions(runs, run?.slug)}</select>
    <span class="pane-meta"></span>
  </div>
  <div class="frame-wrap"></div>
  <div class="pane-actions">
    <a data-open-demo href="#" target="_blank" rel="noopener">open demo</a>
  </div>
</div>`;
}

function shotsGalleryHtml(runs) {
  return runs
    .map((r) => {
      const label = shortModel(r.model || r.slug);
      const metaBits = [];
      if (r.review_score != null && Number.isFinite(r.review_score)) {
        metaBits.push(`score ${r.review_score}`);
      }
      if (r.has_demo) {
        metaBits.push(
          `<a href="runs/${esc(r.slug)}/${esc(r.demo_name || "demo/index.html")}" target="_blank" rel="noopener">open demo</a>`
        );
      }
      const media = r.preview_name
        ? `<img src="runs/${esc(r.slug)}/${esc(r.preview_name)}" alt="${esc(label)} preview" loading="lazy"/>`
        : `<div class="no-media">No shot yet${
            r.has_demo
              ? `<br/><button type="button" class="chip" data-go-live="${escAttr(r.slug)}" style="margin-top:.6rem">View live</button>`
              : ""
          }</div>`;
      return `<figure class="shot-card">
  <div class="frame-wrap">${media}</div>
  <figcaption><strong>${esc(label)}</strong><span>${metaBits.join(" · ")}</span></figcaption>
</figure>`;
    })
    .join("\n");
}

function sleep(ms) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    /* sync backoff for fuse retries */
  }
}

function syncDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  let names = [];
  try {
    names = fs.readdirSync(src);
  } catch {
    return;
  }
  const keep = new Set(names);
  // Remove stale entries in dest (best-effort on fuse).
  try {
    for (const name of fs.readdirSync(dest)) {
      if (keep.has(name)) continue;
      try {
        fs.rmSync(path.join(dest, name), { recursive: true, force: true });
      } catch {
        /* ignore */
      }
    }
  } catch {
    /* ignore */
  }
  for (const name of names) {
    const s = path.join(src, name);
    const d = path.join(dest, name);
    let st;
    try {
      st = fs.statSync(s);
    } catch {
      continue;
    }
    if (st.isDirectory()) syncDir(s, d);
    else {
      for (let i = 0; i < 5; i++) {
        try {
          fs.copyFileSync(s, d);
          break;
        } catch (err) {
          if (i === 4) throw err;
          sleep(150 * (i + 1));
        }
      }
    }
  }
}

function main() {
  if (fs.existsSync(OUT)) fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  writeCss();
  writeCatalogJs();
  writeEntryJs();
  writeCatalog(ROOT, buildCatalog(ROOT));

  const entries = walkEntries(ROOT)
    .filter((e) => e.status !== "archived")
    .map((e) => {
      e.runs = listRuns(e.dir, e.rel).filter(
        (r) => r.status !== "abandoned" && r.status !== "rebuild"
      );
      e.default_run_obj = pickDefaultRun(e.runs, e.default_run);
      return e;
    });

  const byCat = Object.fromEntries(CAT_ORDER.map((c) => [c, []]));
  for (const e of entries) (byCat[e.category] || (byCat[e.category] = [])).push(e);

  const modelCounts = new Map();
  for (const e of entries) {
    for (const r of e.runs || []) {
      modelCounts.set(r.slug, (modelCounts.get(r.slug) || 0) + 1);
    }
  }
  const modelList = [...modelCounts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

  for (const e of entries) {
    const dest = path.join(OUT, "entries", e.category, e.id);
    fs.mkdirSync(dest, { recursive: true });
    const previewRel = e.preview && e.preview !== "null" ? e.preview : null;
    if (previewRel) {
      const previewSrc = path.join(e.dir, previewRel);
      if (fs.existsSync(previewSrc)) {
        copyFile(previewSrc, path.join(dest, path.basename(previewSrc)));
      }
    }
    copyFile(path.join(e.dir, "prompt.md"), path.join(dest, "prompt.md"));
    copyFile(path.join(e.dir, "prompt.full.md"), path.join(dest, "prompt.full.md"));
    const runsSrc = path.join(e.dir, "runs");
    if (fs.existsSync(runsSrc)) copyDir(runsSrc, path.join(dest, "runs"));

    const promptText = fs.readFileSync(path.join(e.dir, "prompt.md"), "utf8");
    const root = "../../..";
    const runs = e.runs || [];
    const payload = runs.map(runPayload);
    const canCompare = runs.length >= 2;

    let mediaBlock = "";
    if (!runs.length) {
      mediaBlock = previewRel
        ? `<img src="${esc(previewRel)}" alt="${esc(e.title)}" style="width:100%;border:1px solid var(--line)"/>
      <p style="color:var(--muted)">No model runs — <code>npm run ai:build -- --id ${esc(e.id)}</code></p>`
        : `<p style="color:var(--muted)">No demo/preview yet — <code>npm run ai:build -- --id ${esc(e.id)}</code></p>`;
    } else {
      const a = runs[0].slug;
      const b = canCompare ? runs[1].slug : null;
      mediaBlock = `
<div id="compare-root" data-runs="${escAttr(JSON.stringify(payload))}">
  <div class="compare-bar">
    <div class="mode-toggle" role="group" aria-label="Preview mode">
      <button type="button" data-mode="still" aria-pressed="true">All shots</button>
      <button type="button" data-mode="live" aria-pressed="false">Live compare</button>
    </div>
    <span class="hint">${runs.length} model${runs.length === 1 ? "" : "s"} · <kbd>L</kbd> toggle live</span>
  </div>
  <div class="shots-gallery">
    ${shotsGalleryHtml(runs)}
  </div>
  <div class="live-compare" hidden>
    ${
      canCompare
        ? `<div class="compare-mobile-tabs" role="tablist">
    <button type="button" class="chip" data-mobile-pane="a" aria-pressed="true">A</button>
    <button type="button" class="chip" data-mobile-pane="b" aria-pressed="false">B</button>
  </div>`
        : ""
    }
    <div class="compare-grid${canCompare ? " is-duo" : ""}">
      ${paneHtml("a", runs, a)}
      ${canCompare ? paneHtml("b", runs, b) : ""}
    </div>
  </div>
</div>`;
    }

    const body = `
<header class="site"><div class="wrap">
  <a class="brand" href="${root}/index.html">Design Prompt Collection</a>
  <p><a href="${root}/index.html">← Catalog</a> · ${esc(e.category)}${
      canCompare ? ` · <a href="?a=${escAttr(runs[0].slug)}&amp;b=${escAttr(runs[1].slug)}">compare</a>` : ""
    }</p>
</div></header>
<main class="wrap entry-layout">
  <section>
    <h1 class="page">${esc(e.title)}</h1>
    <p style="color:var(--muted)">${esc(e.summary)}</p>
    ${mediaBlock}
  </section>
  <aside class="side">
    <div class="tags">${(e.tags || []).map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    ${e.source_model && e.source_model !== "null" ? `<p class="run-label">Brief by <code>${esc(e.source_model)}</code></p>` : ""}
    <div><strong>Short prompt</strong><div class="prompt">${esc(promptText)}</div></div>
    <p><a href="prompt.md">prompt.md</a> · <a href="prompt.full.md">prompt.full.md</a></p>
  </aside>
</main>
<footer class="site"><div class="wrap">Generated from repo catalog.</div></footer>`;
    fs.writeFileSync(
      path.join(dest, "index.html"),
      shell({
        title: `${e.title} · Design Prompt Collection`,
        body,
        root,
        scripts: runs.length
          ? `<script src="${root}/assets/entry.js" defer></script>`
          : "",
      })
    );
  }

  const modelChips = modelList
    .map(
      ([slug, n]) =>
        `<button type="button" class="chip" data-value="${escAttr(slug)}" aria-pressed="false">${esc(
          shortModel(slug)
        )}<span class="n">${n}</span></button>`
    )
    .join("");

  const catChips = CAT_ORDER.filter((c) => (byCat[c] || []).length)
    .map(
      (c) =>
        `<button type="button" class="chip" data-value="${escAttr(c)}" aria-pressed="false">${esc(c)}<span class="n">${
          byCat[c].length
        }</span></button>`
    )
    .join("");

  const sections = CAT_ORDER.filter((c) => (byCat[c] || []).length)
    .map((cat) => {
      const cards = byCat[cat]
        .map((e) => {
          const href = `entries/${e.category}/${e.id}/index.html`;
          const def = e.default_run_obj;
          const runs = e.runs || [];
          const previews = {};
          for (const r of runs) {
            if (r.preview_name) {
              previews[r.slug] = `entries/${e.category}/${e.id}/runs/${r.slug}/${r.preview_name}`;
            }
          }
          const demos = runs.filter((r) => r.has_demo).map((r) => r.slug);
          const fallback =
            e.preview && e.preview !== "null"
              ? `entries/${e.category}/${e.id}/${path.basename(e.preview)}`
              : "";
          // Prefer a shot that belongs to default_run; else any shot. Never pretend.
          const previewOwner =
            (def?.preview_name && def.slug) ||
            runs.find((r) => r.preview_name)?.slug ||
            null;
          const img = previewOwner
            ? previews[previewOwner]
            : fallback || null;
          const ownerRun = previewOwner
            ? runs.find((r) => r.slug === previewOwner)
            : null;
          const shotNote = ownerRun
            ? `${shortModel(ownerRun.model || ownerRun.slug)} shot`
            : def
              ? `${shortModel(def.model || def.slug)} · no shot`
              : "";
          const dots = runs
            .map(
              (r) =>
                `<span data-slug="${escAttr(r.slug)}"${
                  previewOwner
                    ? r.slug === previewOwner
                      ? ' class="is-active"'
                      : ""
                    : def && r.slug === def.slug
                      ? ' class="is-active"'
                      : ""
                }>${esc(shortModel(r.model || r.slug))}</span>`
            )
            .join("");
          const compareLink =
            runs.length >= 2
              ? `<a href="${href}?a=${escAttr(runs[0].slug)}&amp;b=${escAttr(runs[1].slug)}">Compare</a>`
              : "";
          const thumb = `<div class="thumb-slot">
  <a href="${href}"><img class="thumb" src="${esc(img || "")}" alt="${esc(e.title)}"${img ? "" : " hidden"}/></a>
  <a href="${href}" class="thumb-fallback"${img ? " hidden" : ""}>${
    demos.length
      ? "<strong>No shot yet</strong><span>Demo ready — open to compare live</span>"
      : "<strong>No preview</strong><span>Shot / demo missing</span>"
  }</a>
</div>`;
          return `<article class="card"
  data-id="${escAttr(e.id)}"
  data-title="${escAttr(e.title)}"
  data-category="${escAttr(e.category)}"
  data-models="${escAttr(runs.map((r) => r.slug).join(","))}"
  data-demos="${escAttr(demos.join(","))}"
  data-run-count="${runs.length}"
  data-updated="${escAttr(e.updated || e.created || "")}"
  data-default-slug="${escAttr(def?.slug || "")}"
  data-fallback-preview="${escAttr(fallback)}"
  data-previews="${escAttr(JSON.stringify(previews))}">
  ${thumb}
  <div class="body">
    <div class="meta">${esc(e.category)} · ${esc(e.status)}${shotNote ? ` · <span data-preview-meta>${esc(shotNote)}</span>` : `<span data-preview-meta></span>`}</div>
    <h2><a href="${href}" style="color:inherit;text-decoration:none">${esc(e.title)}</a></h2>
    <p class="summary">${esc(e.summary)}</p>
    ${dots ? `<div class="model-dots">${dots}</div>` : ""}
    <div class="links"><a href="${href}">View</a>${compareLink}<a href="entries/${e.category}/${e.id}/prompt.md">Prompt</a></div>
  </div>
</article>`;
        })
        .join("\n");
      return `<section id="${cat}" class="wrap cat-section" style="margin-bottom:2.5rem" data-category="${escAttr(cat)}">
  <div class="section-head">
    <h2>${esc(cat)}</h2>
    <span class="count">${byCat[cat].length} entries</span>
  </div>
  <div class="grid">${cards}</div>
</section>`;
    })
    .join("\n");

  fs.writeFileSync(
    path.join(OUT, "index.html"),
    shell({
      title: "Design Prompt Collection",
      root: ".",
      scripts: `<script src="./assets/catalog.js" defer></script>`,
      body: `
<header class="site"><div class="wrap">
  <a class="brand" href="./index.html">Design Prompt Collection</a>
  <p>AI-refined prompts with per-model demos — filter by model, compare runs side by side.</p>
  <nav class="nav-cats">
    ${CAT_ORDER.filter((c) => (byCat[c] || []).length)
      .map((c) => `<a href="#${c}">${esc(c)}</a>`)
      .join("")}
    <span style="color:var(--muted)">${entries.length} entries</span>
  </nav>
</div></header>
<div class="wrap toolbar" id="catalog-filters">
  <div class="toolbar-row">
    <span class="toolbar-label">Model</span>
    <div id="filter-models">${modelChips || `<span style="color:var(--muted);font-size:.85rem">no runs yet</span>`}</div>
  </div>
  <div class="toolbar-row">
    <span class="toolbar-label">Category</span>
    <div id="filter-cats">${catChips}</div>
  </div>
  <div class="toolbar-row">
    <span class="toolbar-label">Options</span>
    <button type="button" class="chip" id="filter-compare" aria-pressed="false">Has compare</button>
    <label style="font-size:.85rem;color:var(--muted)">Sort
      <select id="filter-sort" aria-label="Sort">
        <option value="category">Category / title</option>
        <option value="title">Title</option>
        <option value="updated">Updated</option>
        <option value="runs">Run count</option>
      </select>
    </label>
    <button type="button" class="chip" id="filter-clear">Clear</button>
    <span class="status" id="filter-status"></span>
  </div>
</div>
<p class="wrap empty-hint" id="empty-hint">No entries match these filters.</p>
${sections}
<footer class="site"><div class="wrap"><code>npm run pipeline</code></div></footer>`,
    })
  );

  for (const f of ["catalog.json", "index.json"]) {
    const src = path.join(ROOT, f);
    if (fs.existsSync(src)) copyFile(src, path.join(OUT, f));
  }

  if (path.resolve(OUT) !== path.resolve(OUT_FINAL)) {
    console.log(`pages: sync ${OUT} → ${OUT_FINAL}`);
    fs.mkdirSync(path.dirname(OUT_FINAL), { recursive: true });
    syncDir(OUT, OUT_FINAL);
  }

  console.log(`Pages built → ${OUT_FINAL} (${entries.length} entries, ${modelList.length} models)`);
}

main();
