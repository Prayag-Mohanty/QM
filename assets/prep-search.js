/* Quiz Prep search: type a name, phrase or topic and jump straight to the page
   (and the section) that covers it. The index (prep/search.json) is built by
   build.py from each page's title, summary, headings and bold terms, and is
   fetched the first time the box is used. "/" focuses the box from anywhere. */
(function () {
  "use strict";
  var box = document.querySelector(".prep-search");
  if (!box) return;
  var input = box.querySelector("input");
  var list = box.querySelector(".prep-results");
  var base = box.getAttribute("data-base") || "/";
  var docs = null, loading = null, active = -1, hits = [];

  function norm(s) {
    return (s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[\u2018\u2019']/g, "").replace(/[^a-z0-9\u0900-\u097f]+/g, " ").trim();
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; });
  }
  function load() {
    if (docs || loading) return loading;
    loading = fetch(box.getAttribute("data-index")).then(function (r) { return r.json(); }).then(function (raw) {
      docs = raw.map(function (d) {
        return {
          u: d.u, t: d.t, c: d.c, g: d.g, s: d.s,
          nt: " " + norm(d.t), ns: " " + norm(d.s), nc: " " + norm(d.c + " " + d.g),
          x: d.x.map(function (sec) {
            var terms = sec[2] ? sec[2].split(" · ") : [];
            return { id: sec[0], h: sec[1], nh: " " + norm(sec[1]), terms: terms,
                     nterms: terms.map(function (t) { return " " + norm(t); }) };
          })
        };
      });
      if (input.value) run();
    }).catch(function () { loading = null; });
    return loading;
  }
  // Points for one field: more when the word starts there, most for an exact word.
  function pts(field, tok, weight) {
    var i = field.indexOf(tok);
    if (i < 0) return 0;
    if (field.indexOf(" " + tok) < 0) return weight * 0.5;
    var exact = (" " + field + " ").indexOf(" " + tok + " ") >= 0;
    return weight * (exact ? 1.5 : 1);
  }
  function search(q) {
    var toks = norm(q).split(" ").filter(Boolean);
    if (!toks.length || !docs) return [];
    var phrase = " " + toks.join(" ");
    var out = [];
    docs.forEach(function (d) {
      var score = 0, best = null, bestScore = 0, bestTerms = [];
      // Each section: how well its heading and bold terms match the query.
      d.x.forEach(function (sec) {
        var s = 0, matched = [];
        toks.forEach(function (tok) {
          var p = pts(sec.nh, tok, 4);
          sec.nterms.forEach(function (nt, k) {
            var tp = pts(nt, tok, 3);
            if (tp) { p = Math.max(p, tp); if (matched.length < 4 && matched.indexOf(sec.terms[k]) < 0) matched.push(sec.terms[k]); }
          });
          s += p;
        });
        if (toks.length > 1) {
          if (sec.nh.indexOf(phrase) >= 0) s += 8;
          sec.nterms.forEach(function (nt) { if (nt.indexOf(phrase) >= 0) s += 6; });
        }
        if (s > bestScore) { bestScore = s; best = sec; bestTerms = matched; }
      });
      // Every word of the query has to appear somewhere on the page.
      var all = toks.every(function (tok) {
        return d.nt.indexOf(tok) >= 0 || d.ns.indexOf(tok) >= 0 || d.nc.indexOf(tok) >= 0 ||
          d.x.some(function (sec) { return sec.nh.indexOf(tok) >= 0 || sec.nterms.some(function (nt) { return nt.indexOf(tok) >= 0; }); });
      });
      if (!all) return;
      toks.forEach(function (tok) { score += pts(d.nt, tok, 12) + pts(d.ns, tok, 2) + pts(d.nc, tok, 2); });
      if (d.nt.indexOf(phrase) >= 0) score += 25;
      score += bestScore;
      out.push({ d: d, score: score, sec: best, terms: bestTerms, titleHit: toks.every(function (t) { return d.nt.indexOf(t) >= 0; }) });
    });
    out.sort(function (a, b) { return b.score - a.score || a.d.t.length - b.d.t.length; });
    return out.slice(0, 12);
  }
  function mark(text, q) {
    var toks = norm(q).split(" ").filter(Boolean);
    var html = esc(text);
    toks.forEach(function (tok) {
      if (tok.length < 2) return;
      var re = new RegExp("(" + tok.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      html = html.replace(/(^|>)([^<]*)/g, function (m, a, b) { return a + b.replace(re, "<mark>$1</mark>"); });
    });
    return html;
  }
  function render(q) {
    if (!q.trim()) { list.hidden = true; list.innerHTML = ""; input.setAttribute("aria-expanded", "false"); return; }
    if (!docs) { list.hidden = false; list.innerHTML = '<li class="prep-results-note">Loading…</li>'; return; }
    hits = search(q);
    active = hits.length ? 0 : -1;
    if (!hits.length) {
      list.innerHTML = '<li class="prep-results-note">No prep page matches “' + esc(q) + '”.</li>';
    } else {
      list.innerHTML = hits.map(function (h, i) {
        var url = base + "prep/" + h.d.u + "/" + (h.sec && h.sec.id && !h.titleHit ? "#" + h.sec.id : "");
        var where = h.sec && h.sec.h && !h.titleHit ? ' <span class="prep-hit-sec">› ' + mark(h.sec.h, q) + "</span>" : "";
        var terms = h.terms.length && !h.titleHit ? '<span class="prep-hit-terms">' + h.terms.map(function (t) { return mark(t, q); }).join(" · ") + "</span>" : "";
        var sum = !terms && h.d.s ? '<span class="prep-hit-terms">' + mark(h.d.s.length > 140 ? h.d.s.slice(0, 137) + "…" : h.d.s, q) + "</span>" : "";
        return '<li role="option" id="prep-hit-' + i + '"' + (i === active ? ' aria-selected="true"' : "") + '><a href="' + esc(url) + '">' +
          '<span class="prep-hit-title">' + mark(h.d.t, q) + where + "</span>" + terms + sum +
          '<span class="prep-hit-cat">' + esc(h.d.c + (h.d.g ? " · " + h.d.g : "")) + "</span></a></li>";
      }).join("");
    }
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-activedescendant", active >= 0 ? "prep-hit-" + active : "");
  }
  function run() { render(input.value); }
  function move(step) {
    if (!hits.length) return;
    active = (active + step + hits.length) % hits.length;
    [].forEach.call(list.children, function (li, i) { li.setAttribute("aria-selected", i === active ? "true" : "false"); });
    var li = list.children[active];
    if (li) li.scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", "prep-hit-" + active);
  }

  input.addEventListener("focus", load);
  input.addEventListener("input", function () { load(); run(); });
  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter") {
      e.preventDefault();
      var a = list.children[active >= 0 ? active : 0];
      a = a && a.querySelector("a");
      if (a) location.href = a.href;
    } else if (e.key === "Escape") { input.value = ""; run(); }
  });
  box.addEventListener("submit", function (e) { e.preventDefault(); });
  document.addEventListener("click", function (e) { if (!box.contains(e.target)) { list.hidden = true; input.setAttribute("aria-expanded", "false"); } });
  input.addEventListener("click", function () { if (input.value) run(); });
  document.addEventListener("keydown", function (e) {
    var t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); input.focus(); }
  });
  // ?q=... on the Quiz Prep page fills the box (and lets browsers add it as a search engine).
  var start = new URLSearchParams(location.search).get("q");
  if (start) { input.value = start; load(); run(); }
})();
