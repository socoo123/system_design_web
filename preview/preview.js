(function () {
  const root = document.documentElement;
  const $ = (sel, base = document) => base.querySelector(sel);
  const $$ = (sel, base = document) => Array.from(base.querySelectorAll(sel));

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (err) { /* private mode */ }
  }

  function locale() {
    return root.dataset.locale || "zh";
  }

  function syncToggles() {
    const theme = root.dataset.theme || "light";
    const loc = locale();
    const size = root.dataset.size || "md";
    root.lang = loc === "en" ? "en" : "zh-CN";
    const field = $("#q");
    if (field) {
      const hint = { zh: "搜索全部章节", en: "Search all chapters", both: "搜索全部章节 / Search" };
      field.placeholder = hint[loc] || hint.zh;
    }
    $$("[data-theme-set]").forEach((btn) => {
      const on = btn.dataset.themeSet === theme;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("[data-locale-set]").forEach((btn) => {
      const on = btn.dataset.localeSet === loc;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("[data-size-set]").forEach((btn) => {
      const on = btn.dataset.sizeSet === size;
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  $$("[data-theme-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.dataset.theme = btn.dataset.themeSet;
      store("blueprint-preview-theme", btn.dataset.themeSet);
      syncToggles();
    });
  });
  $$("[data-locale-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.dataset.locale = btn.dataset.localeSet;
      store("blueprint-preview-locale", btn.dataset.localeSet);
      syncToggles();
      if ($("#q")) applyFilter();
    });
  });
  $$("[data-size-set]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.dataset.size = btn.dataset.sizeSet;
      store("blueprint-preview-size", btn.dataset.sizeSet);
      syncToggles();
    });
  });

  function countLabel(n) {
    const en = n === 1 ? "1 chapter" : n + " chapters";
    if (locale() === "en") return en;
    if (locale() === "both") return n + " 章 / " + en;
    return n + " 章";
  }

  function applyFilter() {
    const input = $("#q");
    const q = input.value.trim().toLowerCase();
    const active = $("#tab-" + document.body.dataset.module);
    const searching = q !== "";
    for (const tab of $$("#module-keys [role='tab']")) {
      tab.setAttribute("aria-selected", String(!searching && tab === active));
      tab.tabIndex = tab === active ? 0 : -1;
    }
    $("#list-tray").setAttribute("aria-labelledby", searching ? "module-heading" : active.id);
    $("#zh-title").textContent = searching ? "搜索结果" : active.dataset.zh;
    $("#en-title").textContent = searching ? "Search results" : active.dataset.en;
    $("#zh-blur").textContent = active.dataset.blurZh;
    $("#en-blur").textContent = active.dataset.blurEn;
    $("#module-blurb").hidden = searching;
    let n = 0;
    $$("#rows .row").forEach((row) => {
      const show = searching
        ? row.dataset.hay.toLowerCase().includes(q) || row.querySelector(".key-name").textContent.toLowerCase().includes(q)
        : row.dataset.module === active.dataset.module;
      row.hidden = !show;
      if (show) n += 1;
    });
    const empty = $("#empty");
    empty.hidden = n !== 0;
    $("#count").textContent = countLabel(n);
    $("#clear").hidden = !input.value;
    if (n === 0) {
      const zh = `没有找到「${input.value.trim()}」相关的章节。`;
      const en = `No chapters match “${input.value.trim()}”.`;
      $("#empty-text").textContent = locale() === "both" ? `${zh} / ${en}` : locale() === "en" ? en : zh;
    }
  }

  function selectModule(id) {
    document.body.dataset.module = id;
    $("#q").value = "";
    applyFilter();
  }

  function initHome() {
    const keys = $("#module-keys");
    // Pointer and touch use native :active; never capture the pointer or delay links.
    const library = keys.closest(".library");
    const pressTarget = (event) => event.target.closest(".module-key, .row");
    library.addEventListener("keydown", (event) => {
      const key = pressTarget(event);
      if (key && (event.key === "Enter" || (event.key === " " && key.matches("button")))) key.classList.add("held");
    });
    for (const name of ["keyup", "focusout"]) {
      library.addEventListener(name, (event) => pressTarget(event)?.classList.remove("held"));
    }
    keys.addEventListener("keydown", (event) => {
      const tabs = $$("[role='tab']", keys);
      const index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      const key = event.key;
      if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(key)) return;
      event.preventDefault();
      let next = index;
      if (key === "ArrowRight" || key === "ArrowDown") next = (index + 1) % tabs.length;
      if (key === "ArrowLeft" || key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      if (key === "Home") next = 0;
      if (key === "End") next = tabs.length - 1;
      tabs[next].focus();
      selectModule(tabs[next].dataset.module);
    });
    $$("[role='tab']", keys).forEach((tab) => {
      tab.addEventListener("click", () => selectModule(tab.dataset.module));
    });
    const form = $("#search-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      applyFilter();
    });
    $("#q").addEventListener("input", applyFilter);
    $("#q").addEventListener("keydown", (event) => {
      if (event.key === "Escape" && $("#q").value) {
        event.preventDefault();
        clearSearch();
      }
    });
    $("#clear").addEventListener("click", clearSearch);
    $("#clear-empty").addEventListener("click", clearSearch);
    applyFilter();
  }

  function clearSearch() {
    $("#q").value = "";
    applyFilter();
    $("#q").focus();
  }

  const frames = [
    {
      zh: "先走通正常请求：Client 到 Edge，到 Product Service，再到 Product Store，结果沿原路返回。",
      en: "Close the healthy loop first: Client to Edge to Product Service to Product Store, and the reply returns hop by hop.",
      badgeZh: "沿原路返回 200",
      badgeEn: "200 along the same path",
      hops: { client: "hot", edge: "hot", service: "hot", store: "hot", cache: "dim" },
      wires: { ce: "both", es: "both", ss: "both", sc: "off" }
    },
    {
      zh: "路径还没变。峰值按平均值的 5 倍计为 5,000 QPS，本例给数据库读取的额度是每秒 80 次，所以不能让每次读取都落到库上。",
      en: "The path is unchanged. Peak is 5× the average, 5,000 QPS, against an 80/s origin budget, so every read cannot hit the store.",
      badgeZh: "5,000 QPS，库额度 80 次/秒",
      badgeEn: "5,000 QPS against an 80/s origin budget",
      hops: { client: "hot", edge: "hot", service: "hot", store: "hot", cache: "dim" },
      wires: { ce: "both", es: "both", ss: "both", sc: "off" }
    },
    {
      zh: "旁路缓存命中：服务查 Cache，返回 200，不访问数据库。",
      en: "Look-aside hit: the service checks Cache and returns 200. The store is not called.",
      badgeZh: "命中，不访问数据库",
      badgeEn: "Hit, store not called",
      hops: { client: "hot", edge: "hot", service: "hot", store: "dim", cache: "hot" },
      wires: { ce: "both", es: "both", ss: "off", sc: "reply" }
    },
    {
      zh: "未命中：服务自己读 Product Store，拿到记录后回填 Cache，再经 Edge 把响应交还 Client。",
      en: "Miss: the service reads Product Store, fills Cache after the row returns, then replies through Edge.",
      badgeZh: "未命中后读取，再回填",
      badgeEn: "Miss, then read and fill",
      hops: { client: "hot", edge: "hot", service: "hot", store: "hot", cache: "hot" },
      wires: { ce: "both", es: "both", ss: "both", sc: "reply" }
    },
    {
      zh: "缓存超时或熔断时，这一次按未命中处理。拿不到读取额度就返回 503，不访问数据库；拿到额度才允许一次读取。",
      en: "A cache timeout or open circuit counts as a miss. Without an origin admission the reply is 503 and the store is not called.",
      badgeZh: "503，不访问数据库",
      badgeEn: "503, store not called",
      hops: { client: "hot", edge: "hot", service: "hot", store: "dim", cache: "fail" },
      wires: { ce: "fail", es: "fail", ss: "off", sc: "fail" }
    }
  ];

  function initReader() {
    const flow = $("#flow");
    let index = 0;
    let timer = 0;
    const playBtn = $("#play");

    function show(next) {
      index = (next + frames.length) % frames.length;
      const frame = frames[index];
      $$(".hop", flow).forEach((hop) => {
        hop.classList.remove("hot", "dim", "fail");
        hop.classList.add(frame.hops[hop.dataset.hop] || "dim");
      });
      $$(".wire", flow).forEach((wire) => {
        wire.classList.remove("req", "reply", "fail", "off", "both");
        wire.classList.add(frame.wires[wire.dataset.wire] || "off");
      });
      $("#cap-zh").textContent = frame.zh;
      $("#cap-en").textContent = frame.en;
      $("#badge-zh").textContent = frame.badgeZh;
      $("#badge-en").textContent = frame.badgeEn;
      $("#frame-no").textContent = String(index + 1);
    }

    function setPlaying(on) {
      clearInterval(timer);
      timer = 0;
      playBtn.classList.toggle("is-on", on);
      playBtn.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) timer = setInterval(() => show(index + 1), 1500);
    }

    show(0);
    $("#prev").addEventListener("click", () => { setPlaying(false); show(index - 1); });
    $("#next").addEventListener("click", () => { setPlaying(false); show(index + 1); });
    $("#replay").addEventListener("click", () => { show(0); setPlaying(true); });
    playBtn.addEventListener("click", () => setPlaying(!timer));
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) setPlaying(false);
    });

    const dialog = $("#zoom-dialog");
    const home = $("#player-home");
    const player = $("#player");
    $("#zoom").addEventListener("click", () => {
      $("#zoom-mount").append(player);
      dialog.showModal();
    });
    function restore() {
      if (player.parentElement !== home) home.append(player);
      $("#zoom").focus({ preventScroll: true });
    }
    dialog.addEventListener("close", restore);
    $("#zoom-close").addEventListener("click", () => dialog.close());

    const copyBtn = $("#copy");
    const copyWords = {
      idle: ["复制", "Copy"],
      ok: ["已复制", "Copied"],
      bad: ["请手动选择", "Select the code"]
    };
    function setCopy(state) {
      const [zh, en] = copyWords[state];
      copyBtn.querySelector(".lang-zh").textContent = zh;
      copyBtn.querySelector(".lang-en").textContent = en;
    }
    copyBtn.addEventListener("click", async () => {
      const text = $("#src").textContent.replace(/\n$/, "");
      try {
        await navigator.clipboard.writeText(text);
        setCopy("ok");
      } catch (err) {
        const range = document.createRange();
        range.selectNodeContents($("#src"));
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        setCopy("bad");
      }
      setTimeout(() => setCopy("idle"), 1600);
    });

    const links = $$(".toc a");
    const byId = new Map(links.map((link) => [link.getAttribute("href").slice(1), link]));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      links.forEach((link) => link.removeAttribute("aria-current"));
      const current = byId.get(visible.target.id);
      if (!current) return;
      current.setAttribute("aria-current", "true");
    }, { rootMargin: "-20% 0px -50% 0px", threshold: 0 });
    $$("article section[id]").forEach((section) => observer.observe(section));
  }

  syncToggles();
  if ($("#q")) initHome();
  if ($("#flow")) initReader();
})();
