(() => {
  "use strict";

  const PROJECTS = window.PROJECTS || [];
  const GROUPS = window.GROUPS || [];
  const initialParams = new URLSearchParams(location.search);
  const byId = new Map(PROJECTS.map(p => [p.id, p]));
  const order = new Map(PROJECTS.map((p, i) => [p.id, i]));

  const state = {
    q: "", mode: "all", code: "all", humanoid: "all",
    sort: "rec", view: "grid", picked: new Set()
  };

  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const modeText = m => m === "real" ? "真机" : m === "sim" ? "仿真" : m === "adjacent" ? "相邻平台" : "真机（相邻）";
  const modeClass = m => m === "real" ? "real" : m === "sim" ? "sim" : m === "adjacent" ? "adjacent" : "other";
  const codeText = c => c === "open" ? "有公开代码" : c === "closed" ? "无公开代码" : "代码未声明";
  const gradeRank = { A: 0, B: 1, C: 2, D: 3 };

  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  // ---------- url state ----------
  function readUrl() {
    const u = new URLSearchParams(location.search);
    for (const k of ["q", "mode", "code", "humanoid", "sort", "view"]) {
      if (u.has(k)) state[k] = u.get(k);
    }
    if (!["grid", "table"].includes(state.view)) state.view = "grid";
    if (!["rec", "grade", "video", "name"].includes(state.sort)) state.sort = "rec";
  }
  function writeUrl() {
    const u = new URLSearchParams();
    for (const k of ["q", "mode", "code", "humanoid", "sort", "view"]) {
      if (state[k] && state[k] !== "all" && !(k === "sort" && state[k] === "rec") && !(k === "view" && state[k] === "grid")) u.set(k, state[k]);
    }
    history.replaceState(null, "", u.toString() ? "?" + u : location.pathname);
  }

  // ---------- filtering ----------
  function filtered() {
    const q = state.q.trim().toLowerCase();
    let list = PROJECTS.filter(p => {
      if (state.mode !== "all" && p.mode !== state.mode) return false;
      if (state.code !== "all" && p.code !== state.code) return false;
      if (state.humanoid === "yes" && !p.humanoid) return false;
      if (q) {
        const hay = [p.title, p.groupTitle, p.badges.join(" "), Object.values(p.fields || {}).join(" "), p.links.map(l => l.label).join(" ")].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    if (state.sort === "grade") list.sort((a, b) => (gradeRank[a.grade] - gradeRank[b.grade]) || order.get(a.id) - order.get(b.id));
    else if (state.sort === "video") list.sort((a, b) => b.nvideo - a.nvideo || order.get(a.id) - order.get(b.id));
    else if (state.sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
    else list.sort((a, b) => order.get(a.id) - order.get(b.id));
    return list;
  }

  // ---------- render helpers ----------
  function mediaHtml(p, m, i) {
    const label = esc(m.label || p.title);
    if (m.type === "video") {
      return `<div class="media-wrap">
        <video preload="none" muted playsinline poster="${esc(m.poster || "")}" src="${esc(m.src)}" data-open="${p.id}" data-mi="${i}" aria-label="${label}"></video>
        <span class="mode-tag ${modeClass(p.mode)}">${modeText(p.mode)}</span>
        <button class="expand" data-open="${p.id}" data-mi="${i}" aria-label="放大播放">⤢</button>
      </div>`;
    }
    if (m.type === "yt") {
      return `<div class="media-wrap" data-open="${p.id}" data-mi="${i}" role="button" tabindex="0" aria-label="${label}">
        <img loading="lazy" src="media/thumbs/${esc(m.id)}.jpg" alt="" />
        <span class="play-facade"><i>▶</i></span>
        <span class="mode-tag ${modeClass(p.mode)}">${modeText(p.mode)}</span>
      </div>`;
    }
    return `<div class="media-wrap" data-open="${p.id}" data-mi="${i}" role="button" tabindex="0" aria-label="${label}">
      <img loading="lazy" src="${esc(m.src)}" alt="" />
      <span class="mode-tag ${modeClass(p.mode)}">${modeText(p.mode)}</span>
      <button class="expand" data-open="${p.id}" data-mi="${i}" aria-label="放大查看">⤢</button>
    </div>`;
  }

  function cardHtml(p) {
    const field = k => p.fields[k] ? `<dt>${esc(k)}</dt><dd>${esc(p.fields[k])}</dd>` : "";
    const firstMedia = p.media[0];
    const media = firstMedia ? mediaHtml(p, firstMedia, 0) : `<div class="media-wrap" aria-hidden="true"><img loading="lazy" src="media/posters/placeholder.svg" alt="无视频" style="object-fit:contain;background:var(--surface-2)" /></div>`;
    const links = p.links.map((l, i) => `<a class="${i === 0 ? "primary-link" : ""}" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
    const extra = p.media.length > 1 ? `<span class="badge">${p.media.length} 段素材</span>` : "";
    return `<article class="card ${state.picked.has(p.id) ? "picked" : ""}" id="p-${esc(p.id)}" data-id="${esc(p.id)}">
      ${media}
      <div class="card-body">
        <div class="card-top">
          <h3><a href="#p-${esc(p.id)}" class="anchor">${esc(p.title)}</a></h3>
          <label class="pick"><input type="checkbox" data-pick="${esc(p.id)}" ${state.picked.has(p.id) ? "checked" : ""} />对比</label>
        </div>
        <div class="badges">
          <span class="badge grade ${p.grade.toLowerCase()}">可信度 ${p.grade}</span>
          <span class="badge ${p.code === "open" ? "open" : "closed"}">${codeText(p.code)}</span>
          ${p.badges.filter(b => !["真机", "仿真", "无代码", "无公开代码", "代码", "代码 404", "部分代码", "有公开代码"].includes(b)).map(b => `<span class="badge">${esc(b)}</span>`).join("")}
          ${extra}
        </div>
        <p class="summary">${esc(p.fields["演示了什么"] || p.fields["做了什么"] || p.fields["参考点"] || "")}</p>
        <details><summary>细节与观看注意</summary><dl>
          ${Object.keys(p.fields).filter(k => !["演示了什么", "做了什么", "参考点"].includes(k)).map(field).join("")}
          ${Object.keys(p.fields).filter(k => ["演示了什么", "做了什么", "参考点"].includes(k)).map(field).join("")}
        </dl></details>
        <div class="links">${links || '<span class="badge">无链接</span>'}</div>
      </div>
    </article>`;
  }

  function tableHtml(list) {
    return `<div class="table-scroll"><table><thead><tr>
      <th>#</th><th>项目</th><th>可信度</th><th>载体</th><th>方法 / 演示</th><th>素材</th><th>代码</th><th>链接</th>
    </tr></thead><tbody>${list.map((p, i) => `<tr>
      <td class="num">${String(i + 1).padStart(2, "0")}</td>
      <td><span class="t-title">${esc(p.title)}</span><div class="t-sub">${esc(p.groupTitle)}</div></td>
      <td><span class="grade ${p.grade.toLowerCase()}">${p.grade}</span></td>
      <td>${modeText(p.mode)}</td>
      <td>${esc(p.fields["演示了什么"] || p.fields["做了什么"] || p.fields["参考点"] || "")}</td>
      <td class="num">${p.nvideo}</td>
      <td>${codeText(p.code)}</td>
      <td>${p.links.map(l => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(" · ")}</td>
    </tr>`).join("")}</tbody></table></div>`;
  }

  function render() {
    const list = filtered();
    $("#count").textContent = list.length;
    const active = [state.mode !== "all", state.code !== "all", state.humanoid === "yes", !!state.q].filter(Boolean).length;
    $("#filterNote").textContent = active ? `· 已应用 ${active} 项筛选` : "";
    const content = $("#content");
    if (!list.length) {
      content.innerHTML = `<div class="empty"><p>没有匹配的项目。</p><button class="ghost" id="emptyReset">重置筛选</button></div>`;
      $("#emptyReset").addEventListener("click", reset);
    } else if (state.view === "table") {
      content.innerHTML = tableHtml(list);
    } else {
      const names = new Map(GROUPS.map(g => [g.id, g.title]));
      const counts = new Map();
      list.forEach(p => counts.set(p.group, (counts.get(p.group) || 0) + 1));
      $$(".section-nav a").forEach(a => {
        const gid = a.dataset.sec;
        a.querySelector("b").textContent = counts.get(gid) || 0;
        a.classList.toggle("active", (counts.get(gid) || 0) > 0);
      });
      content.innerHTML = GROUPS.map(g => {
        const items = list.filter(p => p.group === g.id);
        if (!items.length) return "";
        return `<section class="group" id="sec-${esc(g.id)}" data-group="${esc(g.id)}">
          <div class="group-head"><h2>${esc(g.title)}</h2><span>${items.length} 个项目</span></div>
          <div class="grid">${items.map(cardHtml).join("")}</div>
        </section>`;
      }).join("");
    }
    writeUrl();
  }

  // ---------- controls ----------
  function setFilter(key, value, btn) {
    state[key] = value;
    const row = btn.closest(".chip-row");
    row.querySelectorAll(".chip").forEach(b => b.classList.toggle("active", b === btn));
    render();
  }
  $$(".chip-row").forEach(row => {
    row.addEventListener("click", e => {
      const btn = e.target.closest(".chip");
      if (btn) setFilter(row.dataset.filter, btn.dataset.value, btn);
    });
  });
  function reset() {
    state.q = ""; state.mode = "all"; state.code = "all"; state.humanoid = "all"; state.sort = "rec";
    $("#q").value = "";
    $$(".chip-row").forEach(row => row.querySelectorAll(".chip").forEach(b => b.classList.toggle("active", b.dataset.value === "all")));
    $("#sort").value = "rec";
    render();
  }
  $("#resetBtn").addEventListener("click", reset);

  let qTimer;
  $("#q").addEventListener("input", e => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => { state.q = e.target.value; render(); }, 120);
  });
  $("#sort").addEventListener("change", e => { state.sort = e.target.value; render(); });
  $("#viewGrid").addEventListener("click", () => setView("grid"));
  $("#viewTable").addEventListener("click", () => setView("table"));
  function setView(v) {
    state.view = v;
    $("#viewGrid").classList.toggle("active", v === "grid");
    $("#viewTable").classList.toggle("active", v === "table");
    $("#viewGrid").setAttribute("aria-pressed", v === "grid");
    $("#viewTable").setAttribute("aria-pressed", v === "table");
    render();
  }

  // ---------- compare ----------
  function renderTray() {
    const tray = $("#tray");
    tray.hidden = state.picked.size === 0;
    $("#trayCount").textContent = state.picked.size;
    $("#trayChips").innerHTML = Array.from(state.picked).map(id => `<button data-unpick="${esc(id)}">${esc(byId.get(id)?.title.split("：")[0] || id)}</button>`).join("");
    $("#compareBtn").disabled = state.picked.size < 2;
    $$("[data-pick]").forEach(cb => {
      cb.checked = state.picked.has(cb.dataset.pick);
      cb.closest(".card")?.classList.toggle("picked", cb.checked);
    });
  }
  $("#trayChips").addEventListener("click", e => {
    const b = e.target.closest("[data-unpick]");
    if (!b) return;
    state.picked.delete(b.dataset.unpick);
    renderTray();
  });
  $("#clearTray").addEventListener("click", () => { state.picked.clear(); renderTray(); });
  document.addEventListener("change", e => {
    const cb = e.target.closest("[data-pick]");
    if (!cb) return;
    if (cb.checked && state.picked.size >= 4) { cb.checked = false; toast("最多同时对比 4 个项目"); return; }
    cb.checked ? state.picked.add(cb.dataset.pick) : state.picked.delete(cb.dataset.pick);
    renderTray();
  });

  $("#compareBtn").addEventListener("click", () => {
    const ids = Array.from(state.picked);
    if (ids.length < 2) return;
    const rows = [
      ["封面", p => p.media[0] ? (p.media[0].type === "yt" ? `<img class="cmp-thumb" src="media/thumbs/${esc(p.media[0].id)}.jpg" alt="" />` : `<img class="cmp-thumb" src="${esc(p.media[0].poster || p.media[0].src)}" alt="" />`) : "—"],
      ["平台", p => esc(p.badges.find(b => !["真机", "仿真", "无代码", "无公开代码", "代码", "代码 404", "部分代码", "有公开代码", "MIT", "Apache-2.0", "AGPL-3.0", "未声明许可", "自定义许可"].includes(b)) || "—")],
      ["载体", p => modeText(p.mode)],
      ["可信度", p => `<span class="grade ${p.grade.toLowerCase()}">${p.grade}</span>`],
      ["方法 / 演示", p => esc(p.fields["演示了什么"] || p.fields["做了什么"] || p.fields["参考点"] || "—")],
      ["关键设计 / 结果", p => esc(p.fields["关键设计"] || p.fields["关键结果"] || p.fields["开源程度"] || p.fields["价值"] || "—")],
      ["观看注意", p => esc(p.fields["观看注意"] || "—")],
      ["代码", p => codeText(p.code)],
      ["链接", p => p.links.map(l => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(" · ")]
    ];
    $("#cmpBody").innerHTML = `<table class="cmp-table"><thead><tr><th>维度</th>${ids.map(id => `<th>${esc(byId.get(id).title)}</th>`).join("")}</tr></thead><tbody>${rows.map(([name, fn]) => `<tr><th>${name}</th>${ids.map(id => `<td>${fn(byId.get(id))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    $("#compareModal").hidden = false;
  });
  $("#cmpClose").addEventListener("click", () => { $("#compareModal").hidden = true; });
  $("#compareModal").addEventListener("click", e => { if (e.target === $("#compareModal")) $("#compareModal").hidden = true; });

  // ---------- lightbox ----------
  let lbList = [], lbPos = 0;
  function openLightbox(id, mi) {
    const p = byId.get(id);
    if (!p) return;
    lbList = [];
    filtered().forEach(pr => pr.media.forEach((m, i) => lbList.push({ p: pr, m, i })));
    lbPos = lbList.findIndex(x => x.p.id === id && x.i === mi);
    if (lbPos < 0) lbPos = 0;
    $("#lightbox").hidden = false;
    showLb();
  }
  function showLb() {
    const item = lbList[lbPos];
    if (!item) return;
    const { p, m } = item;
    $("#lbTitle").textContent = p.title;
    $("#lbLabel").textContent = m.label || "";
    $("#lbNote").textContent = p.fields["观看注意"] || "";
    $("#lbIndex").textContent = `${lbPos + 1} / ${lbList.length}`;
    $("#lbMode").textContent = modeText(p.mode);
    $("#lbMode").className = "badge " + (p.code === "open" ? "open" : "closed");
    const src = p.links.find(l => ["项目页", "仓库"].includes(l.label)) || p.links[0];
    $("#lbOpen").innerHTML = src ? `<a href="${esc(src.href)}" target="_blank" rel="noopener">${esc(src.label)} ↗</a>` : "";
    $("#lbPrev").disabled = lbPos === 0;
    $("#lbNext").disabled = lbPos === lbList.length - 1;
    const stage = $("#lbStage");
    if (m.type === "video") stage.innerHTML = `<video src="${esc(m.src)}" controls autoplay playsinline></video>`;
    else if (m.type === "yt") stage.innerHTML = `<iframe src="https://www.youtube.com/embed/${esc(m.id)}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen title="${esc(p.title)}"></iframe>`;
    else stage.innerHTML = `<img src="${esc(m.src)}" alt="${esc(m.label || p.title)}" />`;
  }
  function closeLb() {
    $("#lightbox").hidden = true;
    $("#lbStage").innerHTML = "";
    lbList = [];
  }
  document.addEventListener("click", e => {
    const opener = e.target.closest("[data-open]");
    if (opener) { openLightbox(opener.dataset.open, Number(opener.dataset.mi || 0)); return; }
  });
  document.addEventListener("keydown", e => {
    const opener = e.target.closest(".media-wrap[data-open]");
    if (opener && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openLightbox(opener.dataset.open, Number(opener.dataset.mi || 0)); }
  });
  $("#lbClose").addEventListener("click", closeLb);
  $("#lightbox").addEventListener("click", e => { if (e.target === $("#lightbox")) closeLb(); });
  $("#lbPrev").addEventListener("click", () => { if (lbPos > 0) { lbPos--; showLb(); } });
  $("#lbNext").addEventListener("click", () => { if (lbPos < lbList.length - 1) { lbPos++; showLb(); } });

  // ---------- theme / help / shortcuts ----------
  const themeBtn = $("#themeBtn");
  const savedTheme = localStorage.getItem("bv-theme");
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("bv-theme", next);
  });
  $("#helpBtn").addEventListener("click", () => toast("快捷键：/ 搜索 · ←/→ 切换视频 · Esc 关闭 · S 切换视图"));
  document.addEventListener("keydown", e => {
    if (e.key === "/" && document.activeElement !== $("#q")) { e.preventDefault(); $("#q").focus(); }
    if (e.key === "Escape") { if (!$("#lightbox").hidden) closeLb(); if (!$("#compareModal").hidden) $("#compareModal").hidden = true; }
    if (!$("#lightbox").hidden) {
      if (e.key === "ArrowLeft" && lbPos > 0) { lbPos--; showLb(); }
      if (e.key === "ArrowRight" && lbPos < lbList.length - 1) { lbPos++; showLb(); }
    }
    if (e.key.toLowerCase() === "s" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "SELECT") setView(state.view === "grid" ? "table" : "grid");
  });

  // ---------- progress / spy ----------
  window.addEventListener("scroll", () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    $("#progress").style.width = h > 0 ? (scrollY / h * 100) + "%" : "0";
  }, { passive: true });

  // ---------- boot ----------
  readUrl();
  $("#q").value = state.q;
  $("#sort").value = state.sort;
  setView(state.view);
  if (state.humanoid === "yes") $$('[data-filter="humanoid"] .chip').forEach(b => b.classList.toggle("active", b.dataset.value === "yes"));
  if (state.mode !== "all") $$('[data-filter="mode"] .chip').forEach(b => b.classList.toggle("active", b.dataset.value === state.mode));
  if (state.code !== "all") $$('[data-filter="code"] .chip').forEach(b => b.classList.toggle("active", b.dataset.value === state.code));
  render();
  renderTray();

  const params = initialParams;
  (params.get("compare") || "").split(",").filter(id => byId.has(id)).slice(0, 4).forEach(id => state.picked.add(id));
  renderTray();
  if (params.get("cmp") === "1" && state.picked.size >= 2) $("#compareBtn").click();
  const openId = params.get("open");
  if (openId && byId.has(openId)) openLightbox(openId, 0);
})();
