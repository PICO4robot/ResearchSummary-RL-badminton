(() => {
  "use strict";
  const PROJECTS = window.PROJECTS || [];
  const TOPICS = window.TOPICS || [];
  const INSIGHTS = window.INSIGHTS || [];
  const byId = new Map(PROJECTS.map(p => [p.id, p]));
  const topicById = new Map(TOPICS.map(t => [t.id, t]));
  const order = new Map(PROJECTS.map((p, i) => [p.id, i]));
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const modeText = m => m === "real" ? "真机" : m === "sim" ? "仿真" : m === "adjacent" ? "相邻平台" : "真机（相邻）";
  const codeText = c => c === "open" ? "公开代码" : c === "closed" ? "代码受限" : "许可未明";
  const gradeRank = { A: 0, B: 1, C: 2, D: 3 };
  const categoryBadges = ["真机", "仿真", "无代码", "无公开代码", "代码", "代码 404", "部分代码", "有公开代码", "MIT", "Apache-2.0", "AGPL-3.0", "未声明许可", "自定义许可", "Apache-2.0（仅一阶段）", "代码，未声明许可", "代码，自定义许可"];
  const platformBadges = ["自研 1.28 m / 21 DoF", "Unitree G1", "EngineAI PM01", "Booster T1 / T2", "Booster T1 ×2", "Unitree G1 + 球拍", "G1 / Franka", "移动机器人", "G1", "G1 ×2", "ANYmal-D + DynaArm", "轮式 + 臂", "KUKA iiwa + Allegro", "Unitree G1 + SONIC", "四运动 benchmark", "MuJoCo，无 GPU", "含 C++ 部署"];
  const sourceBadges = ["arXiv 2511.11218", "arXiv 2602.08370", "CoRL 2026", "ICRA 2026", "Science Robotics 2025", "arXiv 2609.31840", "arXiv 2612.08939", "arXiv 2603.14605", "arXiv 2508.21043", "arXiv 2509.21690", "arXiv 2606.26215", "arXiv 2608.20087", "arXiv 2610.20579", "arXiv 2603.12686", "arXiv 2504.17771"];
  const picked = new Set();
  let lbItems = [], lbPos = 0;

  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove("show"), 1700);
  }
  function mediaThumb(p) {
    const m = p.media[0];
    if (!m) return "media/posters/placeholder.svg";
    return m.type === "yt" ? `media/thumbs/${m.id}.jpg` : (m.poster || m.src);
  }
  function thumbFor(m) {
    if (m.type === "yt") return `media/thumbs/${m.id}.jpg`;
    return m.poster || m.src;
  }
  function tags(p) {
    const out = [modeText(p.mode), codeText(p.code)];
    p.badges.filter(b => !categoryBadges.includes(b)).slice(0, 3).forEach(b => out.push(b));
    return out.map((t, i) => `<span class="tag ${i === 1 && p.code === "open" ? "green" : ""}">${esc(t)}</span>`).join("");
  }
  function grade(p) { return `<span class="grade ${p.grade.toLowerCase()}">${p.grade} 证据等级</span>`; }
  function summary(p) { return p.fields["演示了什么"] || p.fields["做了什么"] || p.fields["参考点"] || ""; }

  // ---------- compare ----------
  function renderCmpBar() {
    const bar = $("#cmpBar");
    bar.hidden = picked.size === 0;
    $("#cmpCount").textContent = picked.size;
    $("#cmpChips").innerHTML = Array.from(picked).map(id => `<button data-unpick="${esc(id)}">${esc(byId.get(id)?.title.split("：")[0] || id)}</button>`).join("");
    $("#cmpOpen").disabled = picked.size < 2;
    document.querySelectorAll("[data-pick]").forEach(b => {
      const on = picked.has(b.dataset.pick);
      b.classList.toggle("on", on); b.textContent = on ? "已加入" : "对比";
    });
  }
  function togglePick(id) {
    if (picked.has(id)) picked.delete(id);
    else if (picked.size >= 3) { toast("最多同时对比 3 个项目"); return; }
    else picked.add(id);
    renderCmpBar();
  }
  $("#cmpChips").addEventListener("click", e => { const b = e.target.closest("[data-unpick]"); if (b) { picked.delete(b.dataset.unpick); renderCmpBar(); } });
  $("#cmpClear").addEventListener("click", () => { picked.clear(); renderCmpBar(); });
  $("#cmpOpen").addEventListener("click", () => {
    const ids = Array.from(picked).filter(id => byId.has(id));
    if (ids.length < 2) return;
    const rows = [
      ["素材", p => `<img src="${esc(mediaThumb(p))}" alt="" />`],
      ["平台", p => esc(p.badges.find(b => platformBadges.includes(b)) || "—")],
      ["载体", p => modeText(p.mode)],
      ["证据等级", p => `<span class="grade ${p.grade.toLowerCase()}">${p.grade}</span>`],
      ["方法 / 演示", p => esc(summary(p))],
      ["关键结果", p => esc(p.fields["关键设计"] || p.fields["关键结果"] || p.fields["开源程度"] || "—")],
      ["观看注意", p => esc(p.fields["观看注意"] || "—")],
      ["代码", p => codeText(p.code)],
      ["档案", p => `<a class="text-link" href="#/projects/${esc(p.id)}">打开档案</a>`]
    ];
    $("#cmpBody").innerHTML = `<table class="cmp-table"><thead><tr><th>维度</th>${ids.map(id => `<th>${esc(byId.get(id).title)}</th>`).join("")}</tr></thead><tbody>${rows.map(([n, f]) => `<tr><th>${n}</th>${ids.map(id => `<td>${f(byId.get(id))}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    $("#compareModal").hidden = false;
  });
  $("#cmpClose").addEventListener("click", () => { $("#compareModal").hidden = true; });
  $("#compareModal").addEventListener("click", e => { if (e.target === $("#compareModal")) $("#compareModal").hidden = true; });

  // ---------- lightbox ----------
  function openLb(items, pos) { lbItems = items; lbPos = pos; $("#lightbox").hidden = false; showLb(); }
  function showLb() {
    const it = lbItems[lbPos]; if (!it) return;
    const m = it.m;
    $("#lbStage").innerHTML = m.type === "video" ? `<video src="${esc(m.src)}" controls autoplay playsinline></video>` :
      m.type === "yt" ? `<iframe src="https://www.youtube.com/embed/${esc(m.id)}?autoplay=1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen title="${esc(it.p.title)}"></iframe>` :
      `<img src="${esc(m.src)}" alt="${esc(m.label || "")}" />`;
    $("#lbLabel").textContent = `${it.p.title} · ${m.label || ""}`;
    $("#lbCount").textContent = `${lbPos + 1} / ${lbItems.length}`;
  }
  function closeLb() { $("#lightbox").hidden = true; $("#lbStage").innerHTML = ""; }
  $("#lbClose").addEventListener("click", closeLb);
  $("#lightbox").addEventListener("click", e => { if (e.target === $("#lightbox")) closeLb(); });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeLb(); $("#compareModal").hidden = true; $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("on"); }
    if (!$("#lightbox").hidden) {
      if (e.key === "ArrowLeft" && lbPos > 0) { lbPos--; showLb(); }
      if (e.key === "ArrowRight" && lbPos < lbItems.length - 1) { lbPos++; showLb(); }
    }
    if (e.key === "/" && document.activeElement.tagName !== "INPUT") { e.preventDefault(); $("#sideQ").focus(); }
  });

  // ---------- router ----------
  const routes = { home, library, projects: project, topics: topic, insights };
  function parse() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const parts = path.split("/").filter(Boolean);
    return { name: parts[0] || "home", id: parts[1] || "", params: new URLSearchParams(qs || "") };
  }
  function navigate(path) { location.hash = "#" + path; }
  function render() {
    const r = parse();
    closeLb(); $("#compareModal").hidden = true;
    updateSide(r.name);
    $("#crumbNow").textContent = r.name === "home" ? "RESEARCH INDEX" : r.name === "library" ? "项目库" : r.name === "insights" ? "研究观察" : r.name === "projects" ? "项目档案" : "研究专题";
    (routes[r.name] || notFound)(r);
    $("#view").focus({ preventScroll: true });
    scrollTo({ top: 0 });
  }
  function updateSide(name) {
    document.querySelectorAll("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === name));
    document.querySelectorAll("[data-topic-nav]").forEach(a => a.classList.toggle("active", name === "topics" && a.dataset.topicNav === parse().id));
  }
  window.addEventListener("hashchange", render);

  // ---------- shared renderers ----------
  function topicNav() {
    $("#topicNav").innerHTML = TOPICS.map(t => `<a href="#/topics/${esc(t.id)}" data-topic-nav="${esc(t.id)}"><span>${esc(t.title.split(" · ")[0])}</span><b>${PROJECTS.filter(p => p.group === t.id).length}</b></a>`).join("");
  }
  function projectRow(p) {
    return `<article class="project-row">
      <a href="#/projects/${esc(p.id)}"><img class="row-thumb" loading="lazy" src="${esc(mediaThumb(p))}" alt="" /></a>
      <div class="row-main">
        <small>${esc(topicById.get(p.group)?.title.split(" · ")[0] || "")} · ${esc(p.title.split("：")[0])}</small>
        <h3><a href="#/projects/${esc(p.id)}">${esc(p.title)}</a></h3>
        <p>${esc(summary(p))}</p>
        <div class="tags">${tags(p)}</div>
      </div>
      <div class="row-side">
        ${grade(p)}
        <div style="margin-top:4px">${p.nvideo} 段素材</div>
        <div>${codeText(p.code)}</div>
      </div>
      <div class="row-side">
        <button class="pick-btn ${picked.has(p.id) ? "on" : ""}" data-pick="${esc(p.id)}">${picked.has(p.id) ? "已加入" : "对比"}</button>
        <a class="btn-line" href="#/projects/${esc(p.id)}">查看档案 ↗</a>
      </div>
    </article>`;
  }
  function footerBlock() {
    return `<footer class="site-foot">
      <div class="foot-brand"><svg class="logo-mark" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 31c7-9 14-14 24-18M12 38c8-3 17-10 22-20M24 4v40" fill="none" stroke="currentColor" stroke-width="1.2"/></svg><span><b>RL / BADMINTON</b><small>RESEARCH KNOWLEDGE SYSTEM</small></span></div>
      <p>内容整理于 2026-12-11 · 公开资料索引 · 未做第三方复现</p>
      <a href="source-online.html" target="_blank" rel="noopener">原始整理页 ↗</a>
    </footer>`;
  }

  // ---------- views ----------
  function home() {
    const openCount = PROJECTS.filter(p => p.code === "open").length;
    $("#view").innerHTML = `
      <p class="kicker">Research workspace · 2026.12.11</p>
      <section class="hero">
        <div>
          <h1>人形机器人羽毛球，<br /><em>从证据开始理解。</em></h1>
          <p class="lede">不再从一张长页面寻找结论。按专题理解方法脉络，进入项目查看结构化档案，再追溯到每一段素材、指标和原始来源。</p>
          <div class="hero-cta"><a class="btn-primary" href="#/library">进入项目库 →</a><a class="read-link" href="#/insights">阅读研究观察 ▣</a></div>
        </div>
        <div class="stat-grid">
          <div class="stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 3h10l4 4v14H5zM15 3v4h4M8 11h8M8 15h6"/></svg><b>${PROJECTS.length}</b><small>研究项目</small></div>
          <div class="stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/></svg><b>${TOPICS.length}</b><small>研究专题</small></div>
          <div class="stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 3h14v18H5zM8 8h8M8 12h8M8 16h5"/></svg><b>${PROJECTS.reduce((n, p) => n + p.nvideo, 0)}</b><small>公开素材</small></div>
          <div class="stat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg><b>${openCount}</b><small>开放代码项目</small></div>
        </div>
      </section>
      <section class="section">
        <div class="section-head"><div><p class="kicker">Research map</p><h2>研究版图</h2></div><p>六个专题不是页面分组，而是独立维护的内容集合。每个专题持续连接项目、证据与方法问题。</p></div>
        ${TOPICS.map(t => `<a class="map-row" href="#/topics/${esc(t.id)}"><span class="map-num">${esc(t.num)}</span><span><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p></span><span class="map-count">${PROJECTS.filter(p => p.group === t.id).length}<small>个项目</small></span><span class="map-arrow">↗</span></a>`).join("")}
      </section>
      <section class="section">
        <div class="section-head"><div><p class="kicker">Editorial layer</p><h2>关键判断</h2></div><a class="text-link" href="#/insights">全部观察 →</a></div>
        ${INSIGHTS.slice(0, 6).map(i => `<div class="insight-row"><span class="map-num">${esc(i.num)}</span><span><h3>${esc(i.title)}</h3><p>${esc(i.body)}</p></span><span class="insight-metric">${esc(i.metric)}<small>${esc(i.unit)}</small></span><span></span></div>`).join("")}
      </section>
      <section class="section">
        <div class="section-head"><div><p class="kicker">Content log</p><h2>最近更新</h2></div><p>内容模型已分离：项目、专题、素材、指标与来源独立管理，前台实时读取同一份结构化数据。</p></div>
        ${PROJECTS.slice(2, 7).map(p => `<div class="log-row"><span class="log-date">12/12</span><span><b>${esc(p.title)}</b><br /><small>${esc(topicById.get(p.group)?.title || "")} · 已发布</small></span><a class="text-link" href="#/projects/${esc(p.id)}">查看</a></div>`).join("")}
      </section>
      <section class="section">
        <div class="section-head"><div><p class="kicker">Featured records</p><h2>重点项目档案</h2></div><p>从完整项目档案进入，而不是从视频封面直接下结论。</p></div>
        <div class="feature-grid">${["phybot", "cuhk"].map(id => { const p = byId.get(id); return `<a class="feature" href="#/projects/${id}"><img loading="lazy" src="${esc(mediaThumb(p))}" alt="" /><div class="feature-body"><small>${esc(topicById.get(p.group)?.title.split(" · ")[0])} · ${p.nvideo} 段素材</small><h3>${esc(p.title)}</h3><p>${esc(summary(p))}</p><span>打开项目档案 ↗</span></div></a>`; }).join("")}</div>
      </section>`;
  }

  function library(r) {
    const st = {
      q: r.params.get("q") || "", topic: r.params.get("topic") || "all", mode: r.params.get("mode") || "all",
      code: r.params.get("code") || "all", grade: r.params.get("grade") || "all", sort: r.params.get("sort") || "rec"
    };
    $("#view").innerHTML = `
      <p class="kicker">Structured project index</p>
      <div class="page-head"><h1>研究项目库</h1><p class="lede">每个项目都是一份独立档案，关联所属专题、演示证据、实验指标和原始来源。</p></div>
      <div class="lib-tools">
        <div class="lib-search"><span>⌕</span><input id="libQ" placeholder="搜索项目、方法、平台…" value="${esc(st.q)}" /><button class="btn-primary" id="libGo">搜索</button></div>
        <div class="filters">
          <select id="fTopic"><option value="all">全部专题</option>${TOPICS.map(t => `<option value="${esc(t.id)}" ${st.topic === t.id ? "selected" : ""}>${esc(t.title)}</option>`).join("")}</select>
          <select id="fMode"><option value="all">全部载体</option><option value="real" ${st.mode === "real" ? "selected" : ""}>真机</option><option value="sim" ${st.mode === "sim" ? "selected" : ""}>仿真</option><option value="adjacent" ${st.mode === "adjacent" ? "selected" : ""}>相邻平台</option></select>
          <select id="fCode"><option value="all">全部代码状态</option><option value="open" ${st.code === "open" ? "selected" : ""}>公开代码</option><option value="closed" ${st.code === "closed" ? "selected" : ""}>无公开代码</option></select>
          <select id="fGrade"><option value="all">全部等级</option>${["A", "B", "C", "D"].map(g => `<option value="${g}" ${st.grade === g ? "selected" : ""}>${g} 级</option>`).join("")}</select>
          <span class="grow"></span>
          <select id="fSort"><option value="rec">策展顺序</option><option value="grade" ${st.sort === "grade" ? "selected" : ""}>证据等级</option><option value="video" ${st.sort === "video" ? "selected" : ""}>素材数量</option><option value="name" ${st.sort === "name" ? "selected" : ""}>名称</option></select>
          <button class="btn-line" id="fReset">重置</button>
        </div>
      </div>
      <div id="libList"></div>`;

    function apply() {
      let list = PROJECTS.filter(p => (st.topic === "all" || p.group === st.topic) && (st.mode === "all" || p.mode === st.mode) && (st.code === "all" || p.code === st.code) && (st.grade === "all" || p.grade === st.grade) && (!st.q || [p.title, summary(p), p.badges.join(" ")].join(" ").toLowerCase().includes(st.q.toLowerCase())));
      if (st.sort === "grade") list.sort((a, b) => gradeRank[a.grade] - gradeRank[b.grade] || order.get(a.id) - order.get(b.id));
      else if (st.sort === "video") list.sort((a, b) => b.nvideo - a.nvideo);
      else if (st.sort === "name") list.sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
      else list.sort((a, b) => order.get(a.id) - order.get(b.id));
      $("#libList").innerHTML = `<div class="result-line"><span>显示 ${list.length} / ${PROJECTS.length} 个项目</span><span>选择最多 3 项进行证据对比</span></div>` + (list.length ? list.map(projectRow).join("") : `<div class="empty">没有匹配的项目。调整筛选或重置。</div>`);
      const qs = new URLSearchParams();
      ["q", "topic", "mode", "code", "grade", "sort"].forEach(k => { if (st[k] && st[k] !== "all" && !(k === "sort" && st[k] === "rec")) qs.set(k, st[k]); });
      history.replaceState(null, "", "#/library" + (qs.toString() ? "?" + qs : ""));
    }
    (r.params.get("pick") || "").split(",").filter(id => byId.has(id)).slice(0,3).forEach(id => picked.add(id));
    renderCmpBar();
    apply();
    if (r.params.get("cmp") === "1" && picked.size >= 2) $("#cmpOpen").click();
    $("#libGo").addEventListener("click", () => { st.q = $("#libQ").value; apply(); });
    $("#libQ").addEventListener("keydown", e => { if (e.key === "Enter") { st.q = $("#libQ").value; apply(); } });
    [["fTopic", "topic"], ["fMode", "mode"], ["fCode", "code"], ["fGrade", "grade"], ["fSort", "sort"]].forEach(([id, k]) => $("#" + id).addEventListener("change", e => { st[k] = e.target.value; apply(); }));
    $("#fReset").addEventListener("click", () => navigate("/library"));
  }

  function project(r) {
    const p = byId.get(r.id);
    if (!p) return notFound();
    const t = topicById.get(p.group);
    let idx = 0;
    const meta = {
      team: p.title.split("：")[0],
      platform: p.badges.find(b => platformBadges.includes(b)) || "—",
      source: p.badges.find(b => sourceBadges.includes(b)) || "公开项目页",
      code: codeText(p.code)
    };
    const editorial = p.code === "open" ? "作者公开了代码或可复现环境，可按仓库说明运行；本页未做独立复现。" : p.code === "closed" ? "作者未公开训练代码，只能依据论文、项目页和公开视频判断。" : "仓库许可未声明，复用前需联系作者确认。";
    const items = p.media.map((m, i) => ({ p, m, i }));
    $("#view").innerHTML = `
      <a class="back" href="#/library">← 项目库</a>
      <div class="proj-badges">${grade(p)}<span class="tag">${modeText(p.mode)}</span>${p.humanoid ? '<span class="tag">人形机器人</span>' : ""}<span class="tag">${esc(t?.title.split(" · ")[0] || "")}</span></div>
      <h1 class="proj-title">${esc(p.title)}</h1>
      <p class="lede">${esc(summary(p))}</p>
      <div class="tags" style="margin-top:12px">${tags(p)}</div>
      <div class="meta-grid">
        <div class="meta-cell"><small>研究团队</small><b>${esc(meta.team)}</b></div>
        <div class="meta-cell"><small>机器人 / 平台</small><b>${esc(meta.platform)}</b></div>
        <div class="meta-cell"><small>来源信息</small><b>${esc(meta.source)}</b></div>
        <div class="meta-cell"><small>代码开放</small><b>${esc(meta.code)}</b></div>
      </div>
      <div class="proj-layout">
        <div class="prose">
          <div class="evidence-label"><div><p class="kicker" style="margin:0">01 / Evidence</p><h2>演示证据</h2></div><small>${p.nvideo} 段公开素材</small></div>
          <div id="stageBox"></div>
          <div class="thumbs" id="thumbs"></div>
          <p class="kicker" style="margin-top:30px">02 / Interpretation</p><h2>方法与结果</h2>
          ${Object.keys(p.fields).filter(k => k !== "观看注意").map(k => `<h3 style="margin-top:20px;font-size:.92rem">${esc(k)}</h3><p>${esc(p.fields[k])}</p>`).join("")}
          <div class="evidence-label"><div><p class="kicker" style="margin:0">03 / Source</p><h2>原始来源</h2></div></div>
          <div class="tags">${p.links.map(l => `<a class="tag blue" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("")}</div>
        </div>
        <aside>
          <button class="copy-btn" id="copyLink">⧉ 复制档案链接</button>
          <div class="side-card" style="margin-top:12px"><h3>编辑备注</h3><p>${esc(editorial)}</p></div>
          ${p.fields["观看注意"] ? `<div class="side-card note"><h3>观看注意</h3><p>${esc(p.fields["观看注意"])}</p></div>` : ""}
          <div class="side-card topic"><h3>所属专题</h3><p>${esc(t?.title || "")}</p><div class="tag-row"><a href="#/topics/${esc(p.group)}">查看专题档案 →</a></div></div>
          <button class="pick-btn ${picked.has(p.id) ? "on" : ""}" data-pick="${esc(p.id)}" style="width:100%">${picked.has(p.id) ? "已加入对比" : "加入证据对比"}</button>
        </aside>
      </div>`;

    function show() {
      const it = items[idx]; if (!it) return;
      const m = it.m;
      $("#stageBox").innerHTML = `<div class="stage">${m.type === "video" ? `<video src="${esc(m.src)}" controls playsinline poster="${esc(m.poster || "")}"></video>` : m.type === "yt" ? `<iframe src="https://www.youtube.com/embed/${esc(m.id)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen title="${esc(p.title)}"></iframe>` : `<img src="${esc(m.src)}" alt="${esc(m.label || "")}" />`}</div>
      <div class="stage-cap"><span><b>${String(idx + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}</b>${esc(m.label || "")}</span><span class="stage-nav"><button id="stFull" title="全屏">⤢</button><button id="stPrev" ${idx === 0 ? "disabled" : ""}>←</button><button id="stNext" ${idx === items.length - 1 ? "disabled" : ""}>→</button></span></div>`;
      $("#thumbs").innerHTML = items.map((x, i) => `<button class="thumb ${i === idx ? "on" : ""}" data-thumb="${i}"><img loading="lazy" src="${esc(thumbFor(x.m))}" alt="" /></button>`).join("");
      $("#stPrev").addEventListener("click", () => { if (idx > 0) { idx--; show(); } });
      $("#stNext").addEventListener("click", () => { if (idx < items.length - 1) { idx++; show(); } });
      $("#stFull").addEventListener("click", () => openLb(items.map(x => ({ p, m: x.m })), idx));
      $("#thumbs").querySelectorAll("[data-thumb]").forEach(b => b.addEventListener("click", () => { idx = Number(b.dataset.thumb); show(); }));
    }
    show();
    $("#copyLink").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(location.href); toast("档案链接已复制"); }
      catch { toast(location.href); }
    });
  }

  function topic(r) {
    const t = topicById.get(r.id);
    if (!t) return notFound();
    const list = PROJECTS.filter(p => p.group === t.id);
    const next = TOPICS[(TOPICS.indexOf(t) + 1) % TOPICS.length];
    $("#view").innerHTML = `
      <a class="back" href="#/library">← 全部项目</a>
      <div class="topic-hero"><div class="topic-big">${esc(t.num)}</div><div><p class="kicker">Research topic</p><h1>${esc(t.title)}</h1><p class="lede">${esc(t.desc)}</p></div></div>
      <div class="topic-stats"><div class="topic-stat"><b>${list.length}</b><small>项目档案</small></div><div class="topic-stat"><b>${list.reduce((n, p) => n + p.nvideo, 0)}</b><small>公开素材</small></div><div class="topic-stat"><b>持续维护</b><small>发布中的专题</small></div></div>
      <div class="section-head"><div><p class="kicker">Collection</p><h2>专题下的研究项目</h2></div><p>按策展顺序排列</p></div>
      ${list.map(projectRow).join("") || '<div class="empty">这个专题还没有项目。</div>'}
      <a class="next-topic" href="#/topics/${esc(next.id)}"><span><small>下一个研究专题</small><b>${esc(next.title)}</b></span><span>→</span></a>`;
  }

  function insights() {
    $("#view").innerHTML = `
      <p class="kicker">Editorial interpretation</p>
      <h1>研究观察</h1>
      <p class="lede">这一层保存跨项目的编辑判断，与可核查的项目事实分开维护。每条观察都可以继续补充、修订或撤回。</p>
      <div class="insight-note" style="margin-top:24px"><b>❝</b><p>观察不是结论排行榜。它帮助读者从分散的演示中识别共性，也必须随新证据出现而更新。</p></div>
      <div style="margin-top:20px">${INSIGHTS.map(i => `<div class="insight-row"><span class="map-num">${esc(i.num)}</span><span><h3>${esc(i.title)}</h3><p>${esc(i.body)}</p></span><span class="insight-metric">${esc(i.metric)}<small>${esc(i.unit)}</small></span><span>⌄</span></div>`).join("")}</div>
      `;
  }

  function notFound() {
    $("#view").innerHTML = `<p class="kicker">404</p><h1>页面不存在</h1><p class="lede">链接可能已失效。回到研究概览或项目库继续。</p><p style="margin-top:20px"><a class="btn-primary" href="#/">返回研究概览</a></p>`;
  }

  // ---------- global events ----------
  document.addEventListener("click", e => {
    const pick = e.target.closest("[data-pick]");
    if (pick) { e.preventDefault(); togglePick(pick.dataset.pick); }
  });
  $("#sideSearch").addEventListener("submit", e => {
    e.preventDefault();
    const q = $("#sideQ").value.trim();
    navigate("/library" + (q ? "?q=" + encodeURIComponent(q) : ""));
    $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("on");
  });
  $("#topSearch").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#scrim").classList.add("on"); setTimeout(() => $("#sideQ").focus(), 60); });
  $("#menuBtn").addEventListener("click", () => { $("#sidebar").classList.add("open"); $("#scrim").classList.add("on"); });
  $("#scrim").addEventListener("click", () => { $("#sidebar").classList.remove("open"); $("#scrim").classList.remove("on"); });

  topicNav();
  $("#navLibCount").textContent = PROJECTS.length;
  renderCmpBar();
  render();
})();
