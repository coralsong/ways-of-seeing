// Faces: a photograph and a drawing pad for each person in js/people-data.js.
// Drawings are stored through js/portraits.js so the main canvas can use them.
(function () {
  const PAPER = "#efe9dd";
  const INKS = [
    { name: "graphite", color: "#23211d" },
    { name: "sepia", color: "#6e4426" },
    { name: "gold", color: "#c38a2b" },
    { name: "red", color: "#a3322a" },
    { name: "blue", color: "#2c477a" },
  ];
  const SIZES = [3, 7, 14, 26]; // in canvas pixels (the pad is 480 wide)
  const UNDO_DEPTH = 25;

  let ink = INKS[0].color;
  let size = SIZES[1];
  let lastPad = null;

  const textToAuthor = (tid) => (tid.startsWith("adorno") ? "adorno" : tid);

  // ── toolbar ────────────────────────────────────────────────────
  const inks = document.getElementById("inks");
  INKS.forEach((k, i) => {
    const b = document.createElement("button");
    b.className = "swatch" + (i === 0 ? " on" : "");
    b.style.background = k.color;
    b.title = b.ariaLabel = k.name;
    b.onclick = () => {
      ink = k.color;
      inks.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("on", s === b));
    };
    inks.append(b);
  });

  const sizes = document.getElementById("sizes");
  SIZES.forEach((s) => {
    const b = document.createElement("button");
    b.className = "size" + (s === size ? " on" : "");
    b.title = b.ariaLabel = `brush ${s}`;
    const dot = document.createElement("span");
    const d = Math.max(3, Math.round(s * 0.6));
    dot.style.width = dot.style.height = d + "px";
    b.append(dot);
    b.onclick = () => {
      size = s;
      sizes.querySelectorAll(".size").forEach((x) => x.classList.toggle("on", x === b));
    };
    sizes.append(b);
  });

  const toastEl = document.getElementById("toast");
  let toastTimer;
  function toast(msg, ms = 2600) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), ms);
  }

  // ── cards ──────────────────────────────────────────────────────
  const tpl = document.getElementById("card-tpl");
  const pads = new Map();

  // Which inspirations show up in each author's text(s).
  const drawsOn = {};
  for (const p of PEOPLE) {
    if (!p.in) continue;
    for (const tid of Object.keys(p.in)) (drawsOn[textToAuthor(tid)] ||= []).push(p);
  }

  function chip(href, label, count) {
    const a = document.createElement("a");
    a.href = href;
    a.textContent = label;
    if (count) {
      const s = document.createElement("small");
      s.textContent = "×" + count;
      a.append(s);
    }
    a.onclick = (e) => {
      e.preventDefault();
      const card = document.querySelector(href);
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.add("flash");
      setTimeout(() => card.classList.remove("flash"), 1200);
    };
    return a;
  }

  function labelSpan(text) {
    const s = document.createElement("span");
    s.className = "label";
    s.textContent = text;
    return s;
  }

  for (const p of PEOPLE) {
    const card = tpl.content.firstElementChild.cloneNode(true);
    card.id = "p-" + p.id;
    const photo = Portraits.photo(p.id);

    const link = card.querySelector(".photo");
    link.href = "https://en.wikipedia.org/wiki/" + p.wiki;
    link.title = `Photograph of ${p.name} (source)`;
    const img = link.querySelector("img");
    img.src = photo;
    img.alt = `Photograph of ${p.name}`;
    card.querySelector(".ghost").src = photo;

    card.querySelector("h3").textContent = p.name;
    card.querySelector(".dates").textContent = p.dates;
    card.querySelector(".note").textContent = p.note;

    const chips = card.querySelector(".chips");
    if (p.role === "author") {
      const ins = drawsOn[p.id] || [];
      if (ins.length) {
        chips.append(labelSpan("draws on"));
        ins.forEach((q) => chips.append(chip("#p-" + q.id, q.name.split(" ").pop())));
      }
    } else {
      chips.append(labelSpan("turns up in"));
      for (const [tid, n] of Object.entries(p.in)) {
        chips.append(chip("#p-" + textToAuthor(tid), TEXT_LABELS[tid] || tid, n));
      }
    }

    document.getElementById(p.role === "author" ? "authors" : "inspirations").append(card);
    pads.set(p.id, makePad(p, card));
  }

  // ── drawing ────────────────────────────────────────────────────
  function makePad(person, card) {
    const pad = card.querySelector(".pad");
    const canvas = pad.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const undo = [];
    let tool = "pen";
    let stroke = null;

    pad.setAttribute("aria-label", `Drawing of ${person.name}`);

    function blank() {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = PAPER;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    blank();
    const saved = Portraits.get(person.id);
    if (saved) {
      const im = new Image();
      im.onload = () => ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
      im.src = saved;
    }
    markDone(!!saved);

    function markDone(on) {
      card.classList.toggle("drawn", on);
      const h = card.querySelector("h3");
      h.querySelector(".done")?.remove();
      if (on) {
        const s = document.createElement("span");
        s.className = "done";
        s.textContent = "✎";
        s.title = "drawn";
        h.append(s);
      }
      updateProgress();
    }

    function save() {
      const ok = Portraits.set(person.id, canvas.toDataURL("image/png"));
      if (!ok) toast("The browser's storage is full. Use “Save drawings to file” to keep them.", 5000);
      markDone(true);
    }

    function pt(e) {
      const r = canvas.getBoundingClientRect();
      const k = canvas.width / r.width;
      const pressure = e.pointerType === "pen" ? 0.35 + e.pressure * 1.1 : 1;
      return { x: (e.clientX - r.left) * k, y: (e.clientY - r.top) * k, w: size * pressure };
    }

    function segment(a, b, mid0, mid1) {
      ctx.beginPath();
      ctx.moveTo(mid0.x, mid0.y);
      ctx.quadraticCurveTo(a.x, a.y, mid1.x, mid1.y);
      ctx.lineWidth = (a.w + b.w) / 2 * (tool === "eraser" ? 2.2 : 1);
      ctx.stroke();
    }

    pad.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      pad.setPointerCapture(e.pointerId);
      lastPad = pads.get(person.id);
      undo.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (undo.length > UNDO_DEPTH) undo.shift();
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = ctx.fillStyle = tool === "eraser" ? PAPER : ink;
      ctx.lineCap = ctx.lineJoin = "round";
      const p = pt(e);
      stroke = { last: p, mid: p };
      // a dot, so a single tap leaves a mark
      ctx.beginPath();
      ctx.arc(p.x, p.y, (p.w * (tool === "eraser" ? 2.2 : 1)) / 2, 0, Math.PI * 2);
      ctx.fill();
    });

    pad.addEventListener("pointermove", (e) => {
      if (!stroke) return;
      const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      for (const ev of events.length ? events : [e]) {
        const p = pt(ev);
        const mid = { x: (stroke.last.x + p.x) / 2, y: (stroke.last.y + p.y) / 2, w: p.w };
        segment(stroke.last, p, stroke.mid, mid);
        stroke.last = p;
        stroke.mid = mid;
      }
    });

    const end = () => {
      if (!stroke) return;
      ctx.beginPath();
      ctx.moveTo(stroke.mid.x, stroke.mid.y);
      ctx.lineTo(stroke.last.x, stroke.last.y);
      ctx.lineWidth = stroke.last.w * (tool === "eraser" ? 2.2 : 1);
      ctx.stroke();
      stroke = null;
      save();
    };
    pad.addEventListener("pointerup", end);
    pad.addEventListener("pointercancel", end);

    const api = {
      undo() {
        const prev = undo.pop();
        if (!prev) return;
        ctx.putImageData(prev, 0, 0);
        save();
      },
      clear() {
        undo.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
        blank();
        Portraits.set(person.id, "");
        markDone(false);
      },
      load(dataURL) {
        const im = new Image();
        im.onload = () => {
          blank();
          ctx.drawImage(im, 0, 0, canvas.width, canvas.height);
          save();
        };
        im.src = dataURL;
      },
    };

    card.querySelector(".pad-tools").addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.tool) {
        tool = b.dataset.tool;
        card.querySelectorAll("[data-tool]").forEach((x) => x.classList.toggle("on", x === b));
        pad.classList.toggle("erasing", tool === "eraser");
      } else if (b.dataset.act === "trace") {
        b.classList.toggle("on", card.classList.toggle("tracing"));
      } else if (b.dataset.act === "undo") {
        api.undo();
      } else if (b.dataset.act === "clear") {
        if (!card.classList.contains("drawn") || confirm(`Clear your drawing of ${person.name}?`)) api.clear();
      }
    });

    return api;
  }

  function updateProgress() {
    const total = PEOPLE.length;
    const done = document.querySelectorAll(".card.drawn").length;
    document.getElementById("progress").textContent = `${done} of ${total} drawn`;
  }
  updateProgress();

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "z" && !e.shiftKey && lastPad) {
      e.preventDefault();
      lastPad.undo();
    }
  });

  // ── export / import ────────────────────────────────────────────
  document.getElementById("export").onclick = () => {
    const all = Portraits.all();
    const n = Object.keys(all).length;
    if (!n) return toast("Nothing drawn yet.");
    const body =
      "// Saved portrait drawings, exported from people.html.\n" +
      "window.PORTRAITS = " + JSON.stringify(all, null, 1) + ";\n";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([body], { type: "text/javascript" }));
    a.download = "portraits-data.js";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`Saved ${n} drawing${n === 1 ? "" : "s"}. Put the file in the project's js/ folder.`, 4500);
  };

  document.getElementById("import").onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1));
      let n = 0;
      for (const [id, url] of Object.entries(data)) {
        if (pads.has(id) && typeof url === "string" && url.startsWith("data:image/")) {
          pads.get(id).load(url);
          n++;
        }
      }
      toast(`Loaded ${n} drawing${n === 1 ? "" : "s"}.`);
    } catch {
      toast("That file doesn't look like saved drawings.");
    }
  };
})();
