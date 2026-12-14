/* PMP Practice Studio · application logic (no external dependencies) */
(function(){
"use strict";

const KEY = "pmp_studio_v2";
const DOMAIN = {P:"People", R:"Process", B:"Business Environment"};
const DCLS = {P:"p", R:"r", B:"b"};
const LETTERS = ["A","B","C","D"];
const ROUTES = [
  ["home","Home","⌂"], ["mocks","Mocks","✎"], ["drills","Drills","⇄"], ["notes","Notes","≡"],
  ["plan","Plan","◷"], ["mindset","Mindset","◎"], ["progress","Progress","▲"]
];

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = (a) => { a = a.slice(); for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
const examMinutes = (m) => Math.round(240 * m.qs.length / 180);
const fmt = (ms) => { const t = Math.max(0, Math.floor(ms/1000)), h = Math.floor(t/3600), m = Math.floor(t%3600/60), s = t%60; return (h ? h+":" : "") + String(m).padStart(2,"0") + ":" + String(s).padStart(2,"0"); };
const pctClass = (p) => p >= 70 ? "ok" : p >= 50 ? "warn" : "bad";
const scoreColor = (p) => p >= 70 ? "var(--ok)" : p >= 50 ? "var(--warn)" : "var(--bad)";
const mockTitle = (m) => m.title.replace(/^Mock \d+ · /, "");
const domainCount = (m) => { const c = {P:0,R:0,B:0}; m.qs.forEach(r => c[r[0]]++); return c; };
const toQ = (row) => ({d:row[0], t:row[1], q:row[2], o:row[3], a:row[4], e:row[5]});

let STATE = loadState();
let S = {view:null};          // exam / result state
let DRILL = null;             // open drill state
let ERASE_ARMED = false;

function loadState(){
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (s && Array.isArray(s.attempts)) return {attempts: s.attempts, drills: s.drills || {}};
  } catch(e) {}
  return {attempts: [], drills: {}};
}
function saveState(){ try { localStorage.setItem(KEY, JSON.stringify(STATE)); } catch(e) {} }

function bestFor(id){ const a = STATE.attempts.filter(x => x.mockId === id); return a.length ? Math.max(...a.map(x => x.pct)) : null; }
function totalsByDomain(){
  const t = {P:[0,0], R:[0,0], B:[0,0]};
  STATE.attempts.forEach(a => { for (const k in a.dom) { t[k][0] += a.dom[k][0]; t[k][1] += a.dom[k][1]; } });
  return t;
}
function weakestDomain(t){
  let w = null;
  Object.keys(DOMAIN).forEach(k => { const [c,n] = t[k]; if (n) { const p = c/n; if (!w || p < w.p) w = {k, p}; } });
  return w;
}

/* ---------- routing & chrome ---------- */
function currentRoute(){ return (location.hash || "").replace(/^#/, "") || "home"; }

function renderChrome(){
  const r = currentRoute();
  const active = r.startsWith("mock-") ? "mocks" : r;
  $("#tabs").innerHTML = ROUTES.map(([k,l]) => `<a class="tab" href="#${k}" ${active===k?'aria-current="page"':''}>${l}</a>`).join("");
  $("#bottomnav").innerHTML = ROUTES.map(([k,l,i]) => `<a href="#${k}" ${active===k?'aria-current="page"':''}><span class="ico">${i}</span><span>${l}</span></a>`).join("");
  const slot = $("#timerSlot");
  if (S.view === "exam") {
    if (S.practice) {
      slot.innerHTML = `<span class="timer">Practice</span><button class="sm ghost" data-act="exitExam">Exit</button>`;
    } else {
      slot.innerHTML = `<span class="timer" id="timer">${fmt(S.limit - (Date.now() - S.start))}</span><button class="sm" data-act="submit">Submit</button><button class="sm ghost" data-act="exitExam">Exit</button>`;
    }
  } else {
    slot.innerHTML = "";
  }
}

const PAGES = {
  home: homePage, mocks: mocksPage, drills: drillsPage, notes: notesPage,
  plan: planPage, mindset: mindsetPage, progress: progressPage
};

function render(){
  document.body.classList.toggle("in-exam", S.view === "exam");
  renderChrome();
  const root = $("#app");
  if (S.view === "exam") { root.innerHTML = examView(); return; }
  if (S.view === "result") { root.innerHTML = resultView(); return; }
  const r = currentRoute();
  if (/^mock-\d+$/.test(r) && MOCKS.some(m => m.id === +r.slice(5))) { root.innerHTML = mockPage(+r.slice(5)); return; }
  const page = PAGES[r] || homePage;
  root.innerHTML = page();
}

window.addEventListener("hashchange", () => {
  if (S.view === "exam" && !S.done) { render(); return; }
  S = {view:null}; DRILL = null; ERASE_ARMED = false;
  render(); window.scrollTo({top:0});
});

/* ---------- pages ---------- */
function homePage(){
  const done = new Set(STATE.attempts.map(a => a.mockId)).size;
  const next = MOCKS.find(m => bestFor(m.id) === null) || MOCKS[0];
  const t = totalsByDomain();
  const w = weakestDomain(t);
  const best = STATE.attempts.length ? Math.max(...STATE.attempts.map(a => a.pct)) : null;
  const snapshot = STATE.attempts.length
    ? Object.keys(DOMAIN).map(k => domainRow(k, t[k])).join("")
    : `<p class="muted">Finish a mock and your domain balance will appear here.</p>`;
  return `
  <section class="hero">
    <div class="hero-card">
      <div class="eyebrow" style="color:#fff;opacity:.85">PMP® exam practice</div>
      <h1>Practise the way the exam asks you to think</h1>
      <p>Nine timed mocks with 180 original scenario questions, drills for matching and ordering items, and study notes mapped to the 2026 Examination Content Outline.</p>
      <div class="row" style="margin-top:16px">
        <button class="btn-light" data-act="go" data-arg="mock-${next.id}">${done ? "Continue with" : "Start with"} Mock ${next.id}</button>
        <button class="ghost" style="color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.7)" data-act="go" data-arg="notes">Open study notes</button>
      </div>
    </div>
    <div class="card stack">
      <div class="stats">
        <div class="stat"><b>${MOCKS.length}</b><span class="small muted">mocks</span></div>
        <div class="stat"><b>${MOCKS.reduce((n,m)=>n+m.qs.length,0)}</b><span class="small muted">questions</span></div>
        <div class="stat"><b>${DRILLS.length}</b><span class="small muted">drills</span></div>
      </div>
      <div class="row" style="margin-top:8px">
        <span class="chip">${done} of ${MOCKS.length} mocks tried</span>
        ${best!==null?`<span class="chip">Best ${best}%</span>`:""}
      </div>
      <p class="small muted" style="margin:6px 0 0">Exam facts: 180 questions (170 scored), 240 minutes, about 40% predictive items and 60% adaptive or hybrid.</p>
    </div>
  </section>

  <div class="grid" style="margin-bottom:var(--gap)">
    ${tile("Mocks","Nine timed or practice sets, each balanced across the three domains.","mocks","Open mocks")}
    ${tile("Drills","Matching and ordering items, the formats that trip up plain multiple-choice prep.","drills","Open drills")}
    ${tile("Study notes","Searchable notes on the exam structure, EVM, risk, contracts and change control.","notes","Read notes")}
    ${tile("Study plan","A four-week plan with a daily routine you can adjust to your timeline.","plan","See the plan")}
    ${tile("Mindset","How to think about situational judgment questions before you start.","mindset","Read mindset")}
    ${tile("Progress","Domain accuracy across all finished mocks, plus your history.","progress","View progress")}
  </div>

  <div class="grid-2">
    <section class="card">
      <h3>Your domain balance</h3>
      ${snapshot}
      ${w ? `<p class="tip" style="margin-top:12px">Weakest so far: <b>${DOMAIN[w.k]}</b>.</p>` : ""}
    </section>
    <section class="card">
      <h3>Before you rely on this</h3>
      <ul class="small">
        <li>Questions here are original practice items written to the outline. They are not PMI exam questions.</li>
        <li>Scores predict nothing about the real exam. Use them to find weak domains.</li>
        <li>Results stay in this browser only.</li>
        <li>PMP is a registered mark of the Project Management Institute. This site is not affiliated with PMI.</li>
      </ul>
    </section>
  </div>`;
}
function tile(title, desc, route, cta){
  return `<article class="card mock-card"><h3>${title}</h3><p class="focus">${desc}</p><div><button class="ghost sm" data-act="go" data-arg="${route}">${cta}</button></div></article>`;
}
function domainRow(k, [c, n]){
  const p = n ? Math.round(c/n*100) : 0;
  return `<div class="domain-row"><div><b>${DOMAIN[k]}</b><div class="small muted">${n ? c+" of "+n+" correct" : "No data yet"}</div></div><div class="bar ${n?pctClass(p):""}"><span style="width:${p}%"></span></div><b class="score-pill" style="color:${n?scoreColor(p):"var(--muted)"}">${n?p+"%":"—"}</b></div>`;
}

function mocksPage(){
  return `
  <div class="page-head">
    <div class="eyebrow">Mock exams</div>
    <h1>Nine mocks, 20 questions each</h1>
    <p>Every mock keeps the outline's balance: 7 People, 8 Process and 5 Business Environment questions. Timed mode scales the 240-minute exam, so each mock gets ${examMinutes(MOCKS[0])} minutes. Practice mode shows answers and explanations as you go.</p>
  </div>
  <div class="grid">
    ${MOCKS.map(m => {
      const c = domainCount(m); const b = bestFor(m.id);
      return `<article class="card mock-card">
        <div class="row spread"><span class="small muted">Mock ${m.id}</span>${b===null ? '<span class="small muted">Not taken</span>' : `<span class="score-pill" style="color:${scoreColor(b)}">Best ${b}%</span>`}</div>
        <h3>${esc(mockTitle(m))}</h3>
        <p class="focus">${esc(m.focus)}</p>
        <div class="row"><span class="chip p">People ${c.P}</span><span class="chip r">Process ${c.R}</span><span class="chip b">Business ${c.B}</span></div>
        <div class="row"><button data-act="go" data-arg="mock-${m.id}">Open mock</button><button class="ghost sm" data-act="startPractice" data-arg="${m.id}">Practice</button></div>
      </article>`;
    }).join("")}
  </div>`;
}

function mockPage(id){
  const m = MOCKS.find(x => x.id === id);
  const c = domainCount(m);
  const mine = STATE.attempts.filter(a => a.mockId === id).slice().reverse();
  return `
  <div class="page-head">
    <div class="eyebrow">Mock ${id} of ${MOCKS.length}</div>
    <h1>${esc(mockTitle(m))}</h1>
    <p>${esc(m.focus)}</p>
  </div>
  <div class="grid-2">
    <section class="card stack">
      <h3>Before you start</h3>
      <ul>
        <li>${m.qs.length} questions · ${examMinutes(m)} minutes in timed mode</li>
        <li>Domain mix: ${c.P} People, ${c.R} Process, ${c.B} Business Environment</li>
        <li>One best answer per question. No negative marking.</li>
        <li>Flag anything you are unsure of, then come back before you submit.</li>
      </ul>
      <div class="row"><button data-act="startTimed" data-arg="${id}">Start timed mock</button><button class="ghost" data-act="startPractice" data-arg="${id}">Practice with answers</button></div>
    </section>
    <section class="card stack">
      <h3>Your attempts</h3>
      ${mine.length ? mine.map(a => `<div class="row spread"><span class="small muted">${new Date(a.date).toLocaleString()}</span><b class="score-pill" style="color:${scoreColor(a.pct)}">${a.pct}% (${a.correct}/${a.total})</b></div>`).join("") : '<p class="muted">No attempts yet. Your first timed score will appear here.</p>'}
    </section>
  </div>
  <div class="row" style="margin-top:16px"><button class="ghost sm" data-act="go" data-arg="mocks">← All mocks</button></div>`;
}

/* ---------- notes, plan, mindset ---------- */
function notesPage(){
  return `
  <div class="page-head">
    <div class="eyebrow">Study notes</div>
    <h1>Notes mapped to the outline</h1>
    <p>Each section ties to part of the 2026 Examination Content Outline. Search for a term, or jump to a section from the contents list.</p>
  </div>
  <div class="row" style="margin-bottom:14px"><input type="search" placeholder="Search, e.g. CPI, change control, hybrid" aria-label="Search notes" data-notes-search style="max-width:520px"></div>
  <div class="notes-layout">
    <nav class="toc card" aria-label="Notes contents" style="padding:8px">
      ${NOTES.map(n => `<button data-act="jumpNote" data-arg="${n.id}">${esc(n.title)}</button>`).join("")}
    </nav>
    <div>
      ${NOTES.map((n,i) => `<details class="note" id="note-${n.id}" data-note ${i===0?"open":""}>
        <summary><div><h3>${esc(n.title)}</h3><div class="sub">${esc(n.summary)}</div></div></summary>
        <div class="body">${n.body}</div>
      </details>`).join("")}
    </div>
  </div>`;
}

function planPage(){
  return `
  <div class="page-head">
    <div class="eyebrow">Study plan</div>
    <h1>Four weeks, adjustable to your date</h1>
    <p>Shape the weeks to the time you have left. The order matters more than the exact days: diagnose, fill gaps, practise the new formats, then simulate the exam.</p>
  </div>
  <div class="grid">
    ${PLAN.map(w => `<article class="card week"><div class="num">${esc(w.w)}</div><h3>${esc(w.goal)}</h3><ul>${w.tasks.map(t => `<li>${esc(t)}</li>`).join("")}</ul></article>`).join("")}
  </div>
  <div class="grid-2" style="margin-top:var(--gap)">
    <article class="card"><h3>Daily 90-minute routine</h3><ol>${DAILY.map(x => `<li>${esc(x)}</li>`).join("")}</ol></article>
    <article class="card"><h3>Readiness check</h3>
      <p class="muted">Use these as your own checks before booking. They are not a pass prediction.</p>
      <ul>
        <li>Two timed full-length runs in a row, with a target you set for each domain.</li>
        <li>Every missed question explained in your own words.</li>
        <li>Matching and ordering drills answered from memory.</li>
      </ul>
    </article>
  </div>`;
}

function mindsetPage(){
  return `
  <div class="page-head">
    <div class="eyebrow">Mindset</div>
    <h1>Think like the exam asks you to</h1>
    <p>The PMP is a situational judgment exam. These habits matter as much as the notes.</p>
  </div>
  <div class="grid-2">
    ${MINDSET.map((m,i) => `<article class="card mind"><div class="dot">${i+1}</div><div><h3>${esc(m.t)}</h3><p class="muted" style="margin:0">${esc(m.x)}</p></div></article>`).join("")}
  </div>`;
}

/* ---------- drills ---------- */
function drillsPage(){
  if (DRILL) return drillView();
  return `
  <div class="page-head">
    <div class="eyebrow">Question formats</div>
    <h1>Matching and ordering drills</h1>
    <p>The live exam includes matching and drag-and-drop items. These drills use drop-down menus instead, so they work on a phone too. Answer every item, then check.</p>
  </div>
  <div class="grid">
    ${DRILLS.map(d => {
      const b = STATE.drills[d.id];
      return `<article class="card drill-card">
        <div class="row spread"><span class="chip ${d.type==="match"?"p":"r"}">${d.type==="match"?"Matching":"Ordering"}</span>${b ? `<span class="small score-pill" style="color:${scoreColor(b.pct)}">Last ${b.pct}%</span>` : '<span class="small muted">Not tried</span>'}</div>
        <h3>${esc(d.title)}</h3>
        <p class="muted" style="margin:0">${esc(d.desc)}</p>
        <div><button data-act="drillOpen" data-arg="${d.id}">${b ? "Try again" : "Start drill"}</button></div>
      </article>`;
    }).join("")}
  </div>`;
}

function openDrill(id){
  const d = DRILLS.find(x => x.id === id);
  DRILL = {
    id, ans:{}, checked:false, msg:"", result:null,
    defs: d.type === "match" ? shuffle(d.pairs.map(p => p[1])) : null,
    order: d.type === "order" ? shuffle(d.steps.map((_,i) => i)) : null
  };
  render(); window.scrollTo({top:0});
}

function drillView(){
  const d = DRILLS.find(x => x.id === DRILL.id);
  const total = d.type === "match" ? d.pairs.length : d.steps.length;
  let rows;
  if (d.type === "match") {
    rows = d.pairs.map((p,i) => {
      const ans = DRILL.ans[i];
      const ok = DRILL.checked && ans === p[1];
      const cls = DRILL.checked ? (ok ? "right" : "wrong") : "";
      const verdict = DRILL.checked ? (ok ? '<div class="verdict good">Correct</div>' : `<div class="verdict bad">Correct answer: ${esc(p[1])}</div>`) : "";
      return `<div class="drill-row ${cls}">
        <div class="term">${esc(p[0])}</div>
        <div><select aria-label="Match for ${esc(p[0])}" data-drill-match="${i}" ${DRILL.checked?"disabled":""}>
          <option value="">Choose a match…</option>
          ${DRILL.defs.map(df => `<option value="${esc(df)}" ${ans===df?"selected":""}>${esc(df)}</option>`).join("")}
        </select>${verdict}</div>
      </div>`;
    }).join("");
  } else {
    rows = DRILL.order.map(si => {
      const ans = DRILL.ans[si];
      const ok = DRILL.checked && ans === si+1;
      const cls = DRILL.checked ? (ok ? "right" : "wrong") : "";
      const verdict = DRILL.checked ? (ok ? '<div class="verdict good">In the right place</div>' : `<div class="verdict bad">Belongs in position ${si+1}</div>`) : "";
      return `<div class="order-row ${cls}">
        <select aria-label="Position of: ${esc(d.steps[si])}" data-drill-order="${si}" ${DRILL.checked?"disabled":""}>
          <option value="">#</option>
          ${Array.from({length:total}, (_,k) => `<option value="${k+1}" ${ans===k+1?"selected":""}>${k+1}</option>`).join("")}
        </select>
        <div>${esc(d.steps[si])}${verdict}</div><span></span>
      </div>`;
    }).join("");
  }
  const res = DRILL.result;
  const summary = res ? `<div class="tip" style="margin:12px 0"><b>${res.correct} of ${res.total} correct (${res.pct}%).</b> ${res.pct===100 ? "Clean run. Come back to it later to check it sticks." : "Read the correct answers above, then try again from scratch."}</div>` : "";
  return `
  <div class="page-head">
    <div class="eyebrow">${d.type==="match"?"Matching":"Ordering"} drill</div>
    <h1>${esc(d.title)}</h1>
    <p>${esc(d.desc)}</p>
  </div>
  <section class="card">
    ${rows}
    ${DRILL.msg ? `<p class="small" style="color:var(--warn);margin:12px 0 0">${esc(DRILL.msg)}</p>` : ""}
    ${summary}
    <div class="row" style="margin-top:14px">
      ${DRILL.checked
        ? `<button data-act="drillReset">Try again</button>`
        : `<button data-act="drillCheck">Check answers</button>`}
      <button class="ghost" data-act="drillBack">← All drills</button>
    </div>
  </section>`;
}

function checkDrill(){
  const d = DRILLS.find(x => x.id === DRILL.id);
  const total = d.type === "match" ? d.pairs.length : d.steps.length;
  const answered = d.type === "match"
    ? d.pairs.filter((_,i) => DRILL.ans[i]).length
    : d.steps.filter((_,si) => DRILL.ans[si]).length;
  if (answered < total) { DRILL.msg = `Answer all ${total} items first (${answered} done).`; render(); return; }
  const correct = d.type === "match"
    ? d.pairs.filter((p,i) => DRILL.ans[i] === p[1]).length
    : d.steps.filter((_,si) => DRILL.ans[si] === si+1).length;
  const pct = Math.round(correct/total*100);
  DRILL.checked = true; DRILL.msg = ""; DRILL.result = {correct, total, pct};
  STATE.drills[d.id] = {pct, date: new Date().toISOString()};
  saveState(); render();
}

/* ---------- progress ---------- */
function progressPage(){
  const t = totalsByDomain();
  const hasAny = STATE.attempts.length > 0;
  const w = weakestDomain(t);
  const hint = w ? `Focus next on <b>${DOMAIN[w.k]}</b>: read its notes, then run a practice mock and review every miss.` : "Finish a mock to see which domain needs the most work.";
  const history = STATE.attempts.length
    ? `<div class="table-wrap"><table class="data"><thead><tr><th>Mock</th><th>Date</th><th>Score</th><th>Time</th></tr></thead><tbody>${STATE.attempts.slice().reverse().map(a => `<tr><td>${esc(a.title)}</td><td>${new Date(a.date).toLocaleString()}</td><td><b style="color:${scoreColor(a.pct)}">${a.pct}%</b> (${a.correct}/${a.total})</td><td>${a.minutes} min${a.auto?" · auto-submitted":""}</td></tr>`).join("")}</tbody></table></div>`
    : `<p class="muted">No attempts yet.</p>`;
  const drillRows = DRILLS.map(d => { const b = STATE.drills[d.id]; return `<tr><td>${esc(d.title)}</td><td>${b ? `<b style="color:${scoreColor(b.pct)}">${b.pct}%</b>` : "—"}</td></tr>`; }).join("");
  return `
  <div class="page-head">
    <div class="eyebrow">Progress</div>
    <h1>Where your marks are coming from</h1>
    <p>Totals across every finished timed mock. Stored in this browser only.</p>
  </div>
  <div class="grid-2">
    <section class="card">
      <h3>Domain accuracy</h3>
      ${hasAny ? Object.keys(DOMAIN).map(k => domainRow(k, t[k])).join("") : '<p class="muted">Your domain balance appears after your first finished timed mock.</p>'}
      <p class="tip" style="margin-top:12px">${hint}</p>
    </section>
    <section class="card">
      <h3>Best score per mock</h3>
      ${MOCKS.map(m => { const b = bestFor(m.id); return `<div class="domain-row"><div>Mock ${m.id}</div><div class="bar ${b===null?"":pctClass(b)}"><span style="width:${b||0}%"></span></div><b class="score-pill">${b===null?"—":b+"%"}</b></div>`; }).join("")}
    </section>
  </div>
  <section class="card" style="margin-top:var(--gap)">
    <div class="row spread" style="margin-bottom:8px"><h3 style="margin:0">Attempt history</h3>
      ${STATE.attempts.length ? `<button class="ghost sm" data-act="erase">${ERASE_ARMED ? "Click again to erase everything" : "Erase history"}</button>` : ""}
    </div>
    ${history}
  </section>
  <section class="card" style="margin-top:var(--gap)"><h3>Drill scores</h3><div class="table-wrap"><table class="data"><thead><tr><th>Drill</th><th>Last score</th></tr></thead><tbody>${drillRows}</tbody></table></div></section>`;
}

function eraseHistory(){
  if (!ERASE_ARMED) {
    ERASE_ARMED = true; render();
    setTimeout(() => { if (ERASE_ARMED) { ERASE_ARMED = false; if (currentRoute() === "progress" && !S.view) render(); } }, 6000);
    return;
  }
  STATE = {attempts: [], drills: {}}; ERASE_ARMED = false; saveState(); render();
}

/* ---------- exam ---------- */
function startMock(id, practice){
  const m = MOCKS.find(x => x.id === id);
  const qs = m.qs.map(toQ).map(q => ({...q, order: shuffle([0,1,2,3]), sel: null, flag: false}));
  if (S.iv) clearInterval(S.iv);
  S = {view:"exam", mock:m, qs, cur:0, practice, start:Date.now(), limit:examMinutes(m)*60*1000, done:false, iv:null, filter:"all"};
  if (!practice) S.iv = setInterval(tick, 1000);
  DRILL = null;
  render(); window.scrollTo({top:0});
}
function tick(){
  if (S.view !== "exam" || S.done) return;
  const left = S.limit - (Date.now() - S.start);
  if (left <= 0) { finish(true); return; }
  const el = document.getElementById("timer");
  if (el) { el.textContent = fmt(left); el.classList.toggle("low", left < 5*60*1000); }
}
function exitExam(){
  if (S.iv) clearInterval(S.iv);
  S = {view:null}; DRILL = null;
  if (currentRoute() !== "mocks" && location.hash !== "#mocks") { location.hash = "mocks"; }
  render();
}
function goQ(i){ S.cur = i; render(); window.scrollTo({top:0}); }
function next(){ if (S.cur < S.qs.length-1) goQ(S.cur+1); }
function prev(){ if (S.cur > 0) goQ(S.cur-1); }
function pick(orig){
  const q = S.qs[S.cur];
  if (S.practice && q.sel !== null) return;
  q.sel = orig; render();
}
function toggleFlag(){ const q = S.qs[S.cur]; q.flag = !q.flag; render(); }
function confirmSubmit(){
  const un = S.qs.filter(q => q.sel === null).length;
  showModal(`<h3>Submit this mock?</h3>
    <p class="muted">${un ? `${un} question${un>1?"s are":" is"} unanswered and will score zero. ` : ""}You cannot change answers after you submit.</p>
    <div class="row"><button data-act="submitNow">Submit now</button><button class="ghost" data-act="closeModal">Keep working</button></div>`);
}
function showModal(html){ $("#modal").innerHTML = `<div class="modal" role="dialog" aria-modal="true"><div class="modal-box">${html}</div></div>`; }
function closeModal(){ $("#modal").innerHTML = ""; }

function finish(auto){
  if (S.view !== "exam" || S.done) return;
  S.done = true; if (S.iv) clearInterval(S.iv); closeModal();
  const dom = {P:[0,0], R:[0,0], B:[0,0]}; let correct = 0;
  S.qs.forEach(q => { dom[q.d][1]++; if (q.sel === q.a) { correct++; dom[q.d][0]++; } });
  const pct = Math.round(correct/S.qs.length*100);
  const att = {mockId:S.mock.id, title:S.mock.title, pct, correct, total:S.qs.length, dom,
    date:new Date().toISOString(), minutes:Math.max(1, Math.round((Date.now()-S.start)/60000)), auto, practice:S.practice};
  if (!S.practice) { STATE.attempts.push(att); saveState(); }
  S.result = att; S.view = "result"; S.filter = "all";
  render(); window.scrollTo({top:0});
}

function examView(){
  const q = S.qs[S.cur], n = S.qs.length;
  const answered = S.qs.filter(x => x.sel !== null).length;
  const showAns = S.practice && q.sel !== null;
  const opts = q.order.map((orig,k) => {
    let cls = "opt";
    if (q.sel === orig) cls += " on";
    if (showAns) { if (orig === q.a) cls += " right"; else if (q.sel === orig) cls += " wrong"; }
    return `<button class="${cls}" data-act="pick" data-arg="${orig}" aria-pressed="${q.sel===orig}"><span class="letter">${LETTERS[k]}</span><span>${esc(q.o[orig])}</span></button>`;
  }).join("");
  const exp = showAns ? `<div class="explain ${q.sel===q.a?"good":"bad"}"><b>${q.sel===q.a ? "Correct." : "Not this time."}</b> ${esc(q.e)}</div>` : "";
  const navBtns = S.qs.map((x,i) => `<button class="qn ${x.sel!==null?"ans":""} ${x.flag?"flag":""} ${i===S.cur?"cur":""}" data-act="goQ" data-arg="${i}" aria-label="Question ${i+1}${x.flag?", flagged":""}">${i+1}</button>`).join("");
  const last = S.cur === n-1;
  const finalBtn = last ? (S.practice
      ? `<button data-act="submitNow">Finish &amp; see score</button>`
      : `<button data-act="submit">Review &amp; submit</button>`)
    : `<button data-act="next">Next →</button>`;
  return `
  <div class="progress-top" aria-hidden="true"><span style="width:${answered/n*100}%"></span></div>
  <div class="exam-layout">
    <section class="card qcard">
      <div class="qmeta"><span class="chip ${DCLS[q.d]}">${DOMAIN[q.d]}</span><span class="chip">${esc(q.t)}</span><span>Question ${S.cur+1} of ${n}</span>${q.flag?'<span class="chip b">Flagged</span>':""}</div>
      <p class="qtext">${esc(q.q)}</p>
      <div class="opts">${opts}</div>
      ${exp}
      <div class="qnav">
        <button class="ghost" data-act="prev" ${S.cur===0?"disabled":""}>← Previous</button>
        <button class="ghost" data-act="flag">${q.flag ? "Remove flag" : "Flag for review"}</button>
        ${finalBtn}
      </div>
      <p class="small muted" style="margin:14px 0 0">Keyboard: ← → to move, A–D or 1–4 to answer.</p>
    </section>
    <aside class="card">
      <div class="row spread"><b>${answered} of ${n} answered</b><span class="small muted">${S.qs.filter(x=>x.flag).length} flagged</span></div>
      <div class="navigator" style="margin-top:12px">${navBtns}</div>
      <div class="legend"><span class="l-ans">Answered</span><span class="l-flag">Flagged</span></div>
      ${S.practice ? "" : '<p class="small muted" style="margin:12px 0 0">Unanswered questions score zero. You can submit at any time.</p>'}
    </aside>
  </div>`;
}

function resultView(){
  const r = S.result;
  const bars = Object.keys(DOMAIN).map(k => domainRow(k, r.dom[k])).join("");
  const w = weakestDomain(r.dom);
  const counts = {
    all: S.qs.length,
    wrong: S.qs.filter(q => q.sel !== null && q.sel !== q.a).length,
    skipped: S.qs.filter(q => q.sel === null).length,
    flag: S.qs.filter(q => q.flag).length
  };
  const filters = [["all","All"],["wrong","Incorrect"],["skipped","Unanswered"],["flag","Flagged"]]
    .map(([k,l]) => `<button aria-pressed="${S.filter===k}" data-act="filter" data-arg="${k}">${l} (${counts[k]})</button>`).join("");
  const items = S.qs.map((q,i) => ({q,i})).filter(({q}) =>
      S.filter === "all" ||
      (S.filter === "wrong" && q.sel !== null && q.sel !== q.a) ||
      (S.filter === "skipped" && q.sel === null) ||
      (S.filter === "flag" && q.flag))
    .map(({q,i}) => {
      const ok = q.sel === q.a;
      const status = ok ? "Correct" : q.sel === null ? "Unanswered" : "Incorrect";
      return `<article class="review-item ${ok?"good":"bad"}">
        <div class="qmeta"><b>Q${i+1}</b><span class="chip ${DCLS[q.d]}">${DOMAIN[q.d]}</span><span class="chip">${esc(q.t)}</span><span style="color:${ok?"var(--ok)":"var(--bad)"};font-weight:700">${status}</span>${q.flag?'<span class="chip b">Flagged</span>':""}</div>
        <p style="margin:.2rem 0 .6rem;font-weight:500">${esc(q.q)}</p>
        <div class="small">
          <div>Your answer: ${q.sel===null ? "<i>none</i>" : esc(q.o[q.sel])}</div>
          ${ok ? "" : `<div>Correct answer: <b>${esc(q.o[q.a])}</b></div>`}
        </div>
        <div class="explain small" style="margin-top:10px">${esc(q.e)}</div>
      </article>`;
    }).join("") || '<p class="muted">Nothing in this filter.</p>';
  return `
  <section class="card score-hero">
    <div class="eyebrow">${esc(r.title)}</div>
    <div class="score-big" style="color:${scoreColor(r.pct)}">${r.pct}%</div>
    <p style="margin:.6rem 0 0">${r.correct} of ${r.total} correct · ${r.minutes} min${r.auto ? " · time ran out, auto-submitted" : ""}</p>
    ${r.practice ? '<p class="small muted">Practice results are not added to your progress.</p>' : ""}
    <p class="small muted" style="max-width:60ch;margin:12px auto 0">Self-check bands used here, not PMI's: 70% and above is a strong result, 50–69% means revise your weakest domain, and below 50% means return to the notes.</p>
  </section>
  <div class="grid-2" style="margin-top:var(--gap)">
    <section class="card">
      <h3>Domain breakdown</h3>
      ${bars}
      ${w ? `<p class="tip" style="margin-top:12px">Weakest here: <b>${DOMAIN[w.k]}</b>. Read its notes before the next mock.</p>` : ""}
    </section>
    <section class="card stack">
      <h3>Next steps</h3>
      <ul class="small">
        <li>Open the study notes for your weakest domain.</li>
        <li>Read the explanation for every miss, not only the right answer.</li>
        <li>Add one line per miss to your principle journal.</li>
      </ul>
      <div class="row"><button data-act="startTimed" data-arg="${r.mockId}">Retake this mock</button><button class="ghost" data-act="exitExam">Back to mocks</button></div>
    </section>
  </div>
  <section style="margin-top:var(--gap)">
    <h2>Review every question</h2>
    <div class="filters">${filters}</div>
    ${items}
  </section>`;
}

/* ---------- events ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (!el || el.disabled) return;
  const a = el.dataset.act, v = el.dataset.arg;
  switch (a) {
    case "go":
      if (location.hash === "#" + v) { S = {view:null}; DRILL = null; render(); window.scrollTo({top:0}); }
      else location.hash = v;
      break;
    case "startTimed": startMock(+v, false); break;
    case "startPractice": startMock(+v, true); break;
    case "exitExam": exitExam(); break;
    case "pick": pick(+v); break;
    case "goQ": goQ(+v); break;
    case "next": next(); break;
    case "prev": prev(); break;
    case "flag": toggleFlag(); break;
    case "submit": confirmSubmit(); break;
    case "submitNow": closeModal(); finish(false); break;
    case "closeModal": closeModal(); break;
    case "filter": S.filter = v; render(); break;
    case "jumpNote": {
      const d = document.getElementById("note-" + v);
      if (d) { d.open = true; d.scrollIntoView({behavior:"smooth", block:"start"}); }
      break;
    }
    case "drillOpen": openDrill(v); break;
    case "drillCheck": checkDrill(); break;
    case "drillReset": openDrill(DRILL.id); break;
    case "drillBack": DRILL = null; render(); break;
    case "erase": eraseHistory(); break;
  }
});

document.addEventListener("change", (e) => {
  const el = e.target;
  if (!DRILL) return;
  if (el.dataset.drillMatch !== undefined) DRILL.ans[+el.dataset.drillMatch] = el.value || undefined;
  else if (el.dataset.drillOrder !== undefined) DRILL.ans[+el.dataset.drillOrder] = el.value ? +el.value : undefined;
});

document.addEventListener("input", (e) => {
  if (!e.target.matches("[data-notes-search]")) return;
  const term = e.target.value.trim().toLowerCase();
  document.querySelectorAll("[data-note]").forEach(d => {
    const hit = !term || d.textContent.toLowerCase().includes(term);
    d.style.display = hit ? "" : "none";
    if (term && hit) d.open = true;
  });
});

document.addEventListener("keydown", (e) => {
  if (S.view !== "exam" || S.done) return;
  if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
  if (e.key === "ArrowRight") { next(); return; }
  if (e.key === "ArrowLeft") { prev(); return; }
  const map = {a:0, b:1, c:2, d:3, "1":0, "2":1, "3":2, "4":3};
  const k = map[(e.key||"").toLowerCase()];
  if (k !== undefined) pick(S.qs[S.cur].order[k]);
});

render();
})();
