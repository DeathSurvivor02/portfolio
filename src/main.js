import "./styles/portfolio.css";
import { PORTFOLIO_DATA } from "./data/portfolioData.js";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (id) => document.getElementById(id);

const letters = (el, txt) => {
  el.innerHTML = txt
    .split(" ")
    .map(
      (word) =>
        `<span class="nw">${[...word].map((c) => `<i aria-hidden="true">${esc(c)}</i>`).join("")}</span>`
    )
    .join(" ");
  return [...el.querySelectorAll("i")];
};

const L = letters($("name"), "Ean Bynoe");
letters($("say"), "Say hi");

document.querySelectorAll("[data-hov]").forEach((h) => {
  const t = h.textContent;
  h.setAttribute("aria-label", t);
  letters(h, t).forEach((l, i) => {
    l.style.setProperty("--from", (i % 2 ? 70 : -70) + "px");
    l.style.transitionDelay = `${i * 35}ms, ${i * 35}ms, 0ms, 0ms`;
  });
});

$("chips").innerHTML = PORTFOLIO_DATA.chips.map((s) => `<li>${esc(s)}</li>`).join("");

$("exp").innerHTML = PORTFOLIO_DATA.experience
  .map(
    ([r, o, d, t, tags]) =>
      `<article class="card pre" tabindex="0"><div class="top"><div><h3>${esc(r)}</h3><span class="k">${esc(o)}</span></div><span class="m">${esc(d)}</span></div><p>${esc(t)}</p><ul class="tags m">${tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`
  )
  .join("");

$("proj").innerHTML = PORTFOLIO_DATA.projects
  .map((p) => {
    const links = [
      p.live ? `<a class="live" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Live site</a>` : "",
      p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : "",
    ]
      .filter(Boolean)
      .join("");
    return `<article class="card pre" tabindex="0"><span class="k">${esc(p.what)}</span><h3 data-t="${esc(p.name)}">${esc(p.name)}</h3><p>${esc(p.text)}</p><ul class="tags m">${p.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>${links ? `<div class="plinks">${links}</div>` : ""}</article>`;
  })
  .join("");

$("ct").innerHTML = PORTFOLIO_DATA.links
  .map(([k, v, h]) => {
    const ext = h.startsWith("https://") ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${esc(h)}"${ext}><strong>${esc(k)}</strong><span>${esc(v)}</span></a>`;
  })
  .join("");

/* code card */
const codeEl = $("code");
const codeFull = () => {
  codeEl.innerHTML = PORTFOLIO_DATA.codeLines
    .map((l) => l.map(([c, t]) => `<span class="${c}">${esc(t)}</span>`).join(""))
    .join("\n");
};

let codeTimer = 0;
const typeCode = () => {
  clearTimeout(codeTimer);
  const flat = [];
  PORTFOLIO_DATA.codeLines.forEach((l, li) => {
    l.forEach(([c, t]) => [...t].forEach((ch) => flat.push([c, ch])));
    if (li < PORTFOLIO_DATA.codeLines.length - 1) flat.push(["", "\n"]);
  });

  let n = 0;
  const tick = () => {
    n += 2;
    const part = flat.slice(0, n);
    let html = "";
    let cls = null;
    let buf = "";

    part.forEach(([c, ch]) => {
      if (c !== cls) {
        if (buf) html += cls ? `<span class="${cls}">${esc(buf)}</span>` : esc(buf);
        buf = "";
        cls = c;
      }
      buf += ch;
    });
    if (buf) html += cls ? `<span class="${cls}">${esc(buf)}</span>` : esc(buf);

    codeEl.innerHTML = html + (n < flat.length ? '<span class="cur"></span>' : "");
    if (n < flat.length) codeTimer = setTimeout(tick, 22);
  };
  tick();
};

codeFull();

const lit = $("lit");
lit.innerHTML = PORTFOLIO_DATA.about
  .split(" ")
  .map((w) => `<span>${esc(w)}</span>`)
  .join(" ");
const words = [...lit.querySelectorAll("span")];

if (reduce) {
  words.forEach((w) => w.classList.add("on"));
  document.querySelector(".car").style.display = "none";
  document.documentElement.classList.remove("intro");
  $("replay").hidden = true;
  document.querySelectorAll(".card.pre").forEach((c) => c.classList.remove("pre"));
} else {
  /* 1. hero name: letters swell near the cursor, extrusion leans away */
  const hero = $("hero");
  const name = $("name");
  let px = null;
  let py = null;
  let raf = 0;
  let sx = 0;
  let sy = 0;
  const cur = L.map(() => ({ w: 100, g: 760 }));

  const step = () => {
    raf = 0;
    let mv = false;
    const R = Math.max(220, innerWidth * 0.26);

    L.forEach((l, i) => {
      let tw = 100;
      let tg = 760;
      if (px !== null) {
        const b = l.getBoundingClientRect();
        const d = Math.hypot(b.left + b.width / 2 - px, b.top + b.height / 2 - py);
        const t = Math.max(0, 1 - d / R);
        const e = t * t * (3 - 2 * t);
        tw = 66 + 84 * e;
        tg = 280 + 620 * e;
      }
      const c = cur[i];
      c.w += (tw - c.w) * 0.18;
      c.g += (tg - c.g) * 0.18;
      if (Math.abs(tw - c.w) > 0.3 || Math.abs(tg - c.g) > 0.8) mv = true;
      l.style.fontVariationSettings = `"wdth" ${c.w.toFixed(1)}, "wght" ${c.g.toFixed(0)}`;
    });

    let tx = 0;
    let ty = 0;
    if (px !== null) {
      const r = name.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        tx = Math.max(-1.5, Math.min(1.5, ((r.left + r.width / 2 - px) / r.width) * 3));
        ty = Math.max(-1.5, Math.min(1.5, ((r.top + r.height / 2 - py) / r.height) * 3));
      }
    }
    sx += (tx - sx) * 0.15;
    sy += (ty - sy) * 0.15;
    if (Math.abs(tx - sx) > 0.01 || Math.abs(ty - sy) > 0.01) mv = true;

    name.style.setProperty("--sx", sx.toFixed(3));
    name.style.setProperty("--sy", sy.toFixed(3));
    if (mv) raf = requestAnimationFrame(step);
  };

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };

  hero.addEventListener("pointermove", (e) => {
    px = e.clientX;
    py = e.clientY;
    const r = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", e.clientX - r.left + "px");
    hero.style.setProperty("--my", e.clientY - r.top + "px");
    kick();
  });
  hero.addEventListener("pointerdown", (e) => {
    px = e.clientX;
    py = e.clientY;
    kick();
  });
  hero.addEventListener("pointerleave", () => {
    px = py = null;
    kick();
  });

  L.forEach((l, i) =>
    l.animate(
      [
        { fontVariationSettings: '"wdth" 50, "wght" 100', opacity: 0, transform: "translateY(.2em)" },
        { fontVariationSettings: '"wdth" 100, "wght" 760', opacity: 1, transform: "none" },
      ],
      { duration: 900, delay: 150 + i * 60, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
    )
  );

  /* 2. kinetic line: types and deletes what he builds */
  const list = PORTFOLIO_DATA.buildTargets;
  const wEl = $("word");
  let wi = 0;
  let ci = list[0].length;
  let del = true;

  const typer = () => {
    if (document.hidden) {
      setTimeout(typer, 500);
      return;
    }
    const w = list[wi];
    if (del) {
      ci--;
      wEl.textContent = w.slice(0, ci);
      if (ci === 0) {
        del = false;
        wi = (wi + 1) % list.length;
      }
      setTimeout(typer, 40);
    } else {
      const n = list[wi];
      ci++;
      wEl.textContent = n.slice(0, ci);
      if (ci === n.length) {
        del = true;
        setTimeout(typer, 1900);
      } else {
        setTimeout(typer, 75);
      }
    }
  };
  setTimeout(typer, 4200);

  /* 3. drifting code tokens behind the page, lit and pushed by the cursor */
  const field = $("field");
  const toks = PORTFOLIO_DATA.driftTokens;
  const N = innerWidth < 700 ? 14 : toks.length;
  const P = toks.slice(0, N).map((t) => {
    const s = document.createElement("span");
    s.textContent = t;
    field.appendChild(s);
    return {
      s,
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      z: (Math.random() * 2 - 1) * 260,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      rx: Math.random() * 360,
      ry: Math.random() * 360,
      vr: (Math.random() - 0.5) * 0.4,
      sc: 0.7 + Math.random() * 1.4,
      ox: 0,
      oy: 0,
    };
  });

  let mx = -9999;
  let my = -9999;
  addEventListener(
    "pointermove",
    (e) => {
      mx = e.clientX;
      my = e.clientY;
    },
    { passive: true }
  );

  let fr = 0;
  let vis = !document.hidden;
  const drift = () => {
    fr = 0;
    if (!vis) return;
    const W = innerWidth;
    const H = innerHeight;
    P.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rx += p.vr;
      p.ry += p.vr * 0.7;
      if (p.x < -80) p.x = W + 40;
      if (p.x > W + 80) p.x = -40;
      if (p.y < -80) p.y = H + 40;
      if (p.y > H + 80) p.y = -40;

      const dx = p.x - mx;
      const dy = p.y - my;
      const d = Math.hypot(dx, dy);
      const near = Math.max(0, 1 - d / 200);
      p.ox += ((near ? (dx / d) * near * 70 : 0) - p.ox) * 0.08;
      p.oy += ((near ? (dy / d) * near * 70 : 0) - p.oy) * 0.08;
      p.s.style.transform = `translate3d(${(p.x + p.ox).toFixed(1)}px,${(p.y + p.oy).toFixed(1)}px,${p.z.toFixed(0)}px) rotateX(${p.rx.toFixed(1)}deg) rotateY(${p.ry.toFixed(1)}deg) scale(${p.sc.toFixed(2)})`;
      p.s.style.opacity = (0.09 + near * 0.8).toFixed(2);
      p.s.classList.toggle("lit", near > 0.25);
    });
    fr = requestAnimationFrame(drift);
  };

  document.addEventListener("visibilitychange", () => {
    vis = !document.hidden;
    if (vis && !fr) fr = requestAnimationFrame(drift);
  });
  fr = requestAnimationFrame(drift);

  /* 4. about text lights up word by word as you scroll */
  const litStep = () => {
    const r = lit.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  };
  let sr = 0;
  addEventListener(
    "scroll",
    () => {
      if (!sr) {
        sr = requestAnimationFrame(() => {
          sr = 0;
          litStep();
        });
      }
    },
    { passive: true }
  );
  litStep();

  /* section titles slide in letter by letter from both sides */
  const hio = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          hio.unobserve(e.target);
        }
      }),
    { threshold: 0.5 }
  );
  document.querySelectorAll("h2.side").forEach((h) => hio.observe(h));

  /* scroll progress */
  const bar = $("bar");
  addEventListener(
    "scroll",
    () => {
      const m = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`;
    },
    { passive: true }
  );

  /* opening sequence: code flies in from every side and assembles the name */
  const root = document.documentElement;
  const ov = $("intro");
  const skip = $("skip");
  let anims = [];
  let timers = [];
  let running = false;
  const later = (f, ms) => timers.push(setTimeout(f, ms));
  const LANG_GLYPHS = ["TS", "C#", "PY", "JS", "SQL", "C++", "KT", "GO", "λ", "{}", "<>", "=>", "01", "::"];
  const LANG_TOKENS = [
    "TypeScript",
    "Python",
    "C# .NET",
    "Java",
    "Kotlin",
    "SQL",
    "C++",
    "Dart",
    "React",
    "Node.js",
    "async/await",
    "SELECT *",
    "fn main()",
    "public class",
    "const =>",
    "interface {}",
    "def init():",
    "import *",
    "docker run",
    "git push",
    "</>",
    "{ ... }",
  ];
  const TOKEN_COLORS = ["var(--blue)", "var(--gold)", "var(--kw)", "var(--ok)"];

  const reveal = () => {
    const nav = document.querySelector("nav");
    nav.animate(
      [{ transform: "translateY(-100%)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
    );
    document.querySelectorAll(".hrow > div:first-child > *").forEach((el, i) =>
      el.animate(
        [{ transform: "translateX(-80px)", opacity: 0 }, { transform: "none", opacity: 1 }],
        { duration: 800, delay: 120 + i * 110, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
      )
    );
    document.querySelector(".hi").animate(
      [{ transform: "translateY(20px)", opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 600, easing: "ease-out", fill: "backwards" }
    );
    const cd = document.querySelector(".code");
    const endT = getComputedStyle(cd).transform;
    cd.animate(
      [
        { transform: "perspective(1000px) translateX(160px) rotateY(-40deg)", opacity: 0 },
        { transform: endT === "none" ? "none" : endT, opacity: 1 },
      ],
      { duration: 1000, delay: 250, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" }
    );
    $("field").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 1400, delay: 300, fill: "backwards" });
    $("name").animate(
      [{ "--sx": 0, "--sy": 0 }, { "--sx": 1.5, "--sy": 1.5, offset: 0.45 }, { "--sx": 0, "--sy": 0 }],
      { duration: 1100, easing: "cubic-bezier(.3,.7,.2,1)" }
    );
    later(typeCode, 700);
  };

  const finish = () => {
    if (!running) return;
    running = false;
    anims.forEach((a) => {
      try {
        a.cancel();
      } catch {
        /* already finished */
      }
    });
    timers.forEach(clearTimeout);
    anims = [];
    timers = [];
    ov.querySelectorAll(".fly,.bit").forEach((n) => n.remove());
    root.classList.remove("intro");
    $("name").style.opacity = "";
    skip.style.display = "none";
    reveal();
  };

  const play = () => {
    running = true;
    scrollTo(0, 0);
    root.classList.add("intro");
    skip.style.display = "block";
    codeEl.textContent = "";

    const nm = $("name");
    const cs = getComputedStyle(nm);
    const W = innerWidth;
    const H = innerHeight;
    const pct = $("pct");

    anims.push(
      $("ln").animate(
        [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
        { duration: 1900, easing: "cubic-bezier(.6,0,.2,1)", fill: "forwards" }
      )
    );

    const t0 = performance.now();
    const cnt = () => {
      if (!running) return;
      const p = Math.min(1, (performance.now() - t0) / 1900);
      pct.textContent = Math.round(p * 100) + "%";
      if (p < 1) requestAnimationFrame(cnt);
    };
    cnt();

    const edge = () => {
      const s = Math.floor(Math.random() * 4);
      if (s === 0) return [-200, Math.random() * H];
      if (s === 1) return [W + 200, Math.random() * H];
      if (s === 2) return [Math.random() * W, -200];
      return [Math.random() * W, H + 200];
    };

    L.forEach((l, i) => {
      const r = l.getBoundingClientRect();
      const f = document.createElement("span");
      f.className = "fly";
      const ch = l.textContent;
      Object.assign(f.style, {
        font: cs.font,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        fontVariationSettings: '"wdth" 100, "wght" 760',
        left: r.left + "px",
        top: r.top + "px",
        width: r.width + "px",
        height: r.height + "px",
        textAlign: "center",
      });
      f.textContent = LANG_GLYPHS[Math.floor(Math.random() * LANG_GLYPHS.length)];
      ov.appendChild(f);

      const [sx0, sy0] = edge();
      const dx = sx0 - r.left;
      const dy = sy0 - r.top;
      const delay = 200 + i * 85;

      anims.push(
        f.animate(
          [
            {
              transform: `translate(${dx}px,${dy}px) rotate(${(Math.random() - 0.5) * 540}deg) scale(.35)`,
              opacity: 0,
              fontVariationSettings: '"wdth" 50, "wght" 100',
            },
            { opacity: 1, offset: 0.18 },
            { transform: "none", opacity: 1, fontVariationSettings: '"wdth" 100, "wght" 760' },
          ],
          { duration: 1150, delay, easing: "cubic-bezier(.2,.9,.25,1)", fill: "both" }
        )
      );

      let k = 0;
      const scr = setInterval(() => {
        k++;
        if (k > 16 + i) {
          f.textContent = ch;
          f.style.color = "";
          clearInterval(scr);
        } else {
          f.textContent = LANG_GLYPHS[Math.floor(Math.random() * LANG_GLYPHS.length)];
          f.style.color = TOKEN_COLORS[k % TOKEN_COLORS.length];
        }
      }, 65);
      timers.push(scr);

      for (let b = 0; b < 5; b++) {
        const bt = document.createElement("span");
        bt.className = "bit";
        bt.textContent = LANG_TOKENS[Math.floor(Math.random() * LANG_TOKENS.length)];
        bt.style.color = TOKEN_COLORS[(i + b) % TOKEN_COLORS.length];
        ov.appendChild(bt);
        const [bx, by] = edge();
        const jx = (Math.random() - 0.5) * 60;
        const jy = (Math.random() - 0.5) * 60;
        const tx = r.left + r.width / 2;
        const ty = r.top + r.height / 2;
        anims.push(
          bt.animate(
            [
              { transform: `translate(${bx}px,${by}px) rotate(${(Math.random() - 0.5) * 45}deg) scale(1.25)`, opacity: 0 },
              { transform: `translate(${tx + jx}px,${ty + jy}px) rotate(${(Math.random() - 0.5) * 20}deg) scale(1)`, opacity: 0.95, offset: 0.55 },
              { transform: `translate(${tx}px,${ty}px) scale(.15)`, opacity: 0 },
            ],
            { duration: 1150, delay: 80 + i * 70 + b * 75, easing: "cubic-bezier(.4,0,.2,1)", fill: "both" }
          )
        );
      }
    });

    later(() => {
      if (!running) return;
      const a = ov.animate(
        [{ backgroundColor: getComputedStyle(document.body).backgroundColor }, { backgroundColor: "rgba(0,0,0,0)" }],
        { duration: 400, fill: "forwards" }
      );
      anims.push(a);
      later(() => {
        $("name").style.opacity = "1";
      }, 10);
      later(() => {
        ov.querySelectorAll(".fly").forEach((n) => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" }));
      }, 120);
      later(() => {
        finish();
      }, 380);
    }, 200 + L.length * 85 + 1150);
  };

  skip.addEventListener("click", finish);
  addEventListener("keydown", (e) => {
    if (running && (e.key === "Escape" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      finish();
    }
  });
  $("replay").addEventListener("click", () => {
    if (!running) play();
  });

  if (root.classList.contains("intro")) {
    const go = () => {
      if (!running && root.classList.contains("intro")) play();
    };
    (document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve()).then(go);
  }

  /* 5. cards swing in, project names decode on hover */
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          const c = e.target;
          const sib = [...c.parentNode.children].indexOf(c);
          c.style.transitionDelay = sib * 90 + "ms";
          c.classList.add("show");
          setTimeout(() => {
            c.style.transitionDelay = "";
          }, 1200 + sib * 90);
          io.unobserve(c);
        }
      }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".card.pre").forEach((c) => io.observe(c));

  const G = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&*<>/=+";
  document.querySelectorAll(".pgrid .card").forEach((c) => {
    const h = c.querySelector("h3");
    let busy = false;
    const go = () => {
      if (busy) return;
      busy = true;
      const t = h.dataset.t;
      let f = 0;
      const tick = () => {
        f++;
        h.textContent = [...t]
          .map((ch, i) => (ch === " " ? " " : i < (f / 18) * t.length ? ch : G[Math.floor(Math.random() * G.length)]))
          .join("");
        if (f < 18) requestAnimationFrame(tick);
        else {
          h.textContent = t;
          busy = false;
        }
      };
      tick();
    };
    c.addEventListener("pointerenter", go);
    c.addEventListener("focus", go);
  });
}
