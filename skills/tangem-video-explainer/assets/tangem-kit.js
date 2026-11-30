/* Tangem kit: motion helpers for the Tangem preset, on top of ExplainerStage (stage.js).
 * Injected automatically when a graphic mentions TangemKit (build.py).
 *
 *   const stage = ExplainerStage.create("world-comp", { drift: false });
 *   const k = TangemKit.create(stage, { root: "#tg", light: false });
 *   k.halftone("#dots");                                  // drifting dot field (the only texture allowed)
 *   k.scenes(["#L1", "#L2", "#L3"], ["s01", "s02", "s03"]); // cross-zoom between beats, no hard cuts
 *   k.ghost("#h1", 0.0);                                  // headline: blurred grey -> sharp
 *   k.rise("#tile", k.at("s02", 0.3)); k.draw(".sig", k.at("s03", 0.2)); k.pop("#check", k.at("s03", 0.9));
 *   k.ripple("#tap", k.at("s02", 1.1));
 *   stage.finalize();
 *
 * Every helper writes to stage.tl, so frames are deterministic on seek (no Math.random, no CSS transitions).
 * Rules behind the timings: tangem/STYLE.md (Motion).
 */
(function (global) {
  "use strict";
  if (global.TangemKit) return;

  function create(stage, opts) {
    opts = opts || {};
    const gsap = global.gsap;
    const tl = stage.tl;
    const light = !!opts.light;
    const ink = light ? "#000000" : "#ffffff";
    const ground = light ? "#ffffff" : "#141414";
    const $all = (sel) => (typeof sel === "string" ? Array.from(document.querySelectorAll(sel)) : [].concat(sel));

    const kit = {
      stage,
      tl,
      ink,
      ground,
      /** scene start + offset, in seconds */
      at(sid, offset) { return stage.scene(sid).start + (offset || 0); },
      /** scene end - offset */
      before(sid, offset) { return stage.scene(sid).end - (offset || 0); },

      /** headline entry: blurred, grey, slightly low -> sharp ink (0.35 s) */
      ghost(sel, t) {
        gsap.set(sel, { opacity: 0.25, color: light ? "#9a9a9a" : "#777777", filter: "blur(10px)", y: 14 });
        tl.to(sel, { opacity: 1, color: ink, filter: "blur(0px)", y: 0, duration: 0.35, ease: "power2.out" }, t);
        return kit;
      },
      /** element rises in from below with a fast expo ease */
      rise(sel, t, dy, dur) {
        gsap.set(sel, { autoAlpha: 0, y: dy === undefined ? 120 : dy });
        tl.to(sel, { autoAlpha: 1, y: 0, duration: dur || 0.45, ease: "expo.out" }, t);
        return kit;
      },
      /** pop from scale 0 with a small overshoot */
      pop(sel, t) {
        gsap.set(sel, { scale: 0, transformOrigin: "50% 50%" });
        tl.to(sel, { scale: 1, duration: 0.4, ease: "back.out(2)" }, t);
        return kit;
      },
      /** draw SVG strokes (class tg-ln) from nothing */
      draw(sel, t, dur) {
        $all(sel).forEach((el) => {
          const L = el.getTotalLength ? el.getTotalLength() : 1000;
          gsap.set(el, { strokeDasharray: L, strokeDashoffset: L, opacity: 0 });
          tl.set(el, { opacity: 1 }, t);  // hidden until it starts, so round caps leave no dot before the draw
          tl.to(el, { strokeDashoffset: 0, duration: dur || 0.5, ease: "power2.inOut" }, t);
        });
        return kit;
      },
      /** tap ripple ring (class tg-rip) */
      ripple(sel, t) {
        tl.fromTo(sel, { opacity: 1, scale: 0.35 }, { opacity: 0, scale: 1.7, duration: 0.7, ease: "power2.out" }, t);
        return kit;
      },
      /** slow camera push on a layer across a time span (the "dolly-in" on screens and tiles) */
      push(sel, t0, t1, to) {
        tl.fromTo(sel, { scale: 1 }, { scale: to || 1.08, duration: Math.max(0.1, t1 - t0), ease: "none" }, t0);
        return kit;
      },
      /** cross-zoom between scene layers: in from 0.88, out to 1.18; first layer starts visible */
      scenes(layers, ids) {
        layers.forEach((sel, i) => {
          if (i === 0) gsap.set(sel, { autoAlpha: 1, scale: 1 });
          else {
            gsap.set(sel, { autoAlpha: 0, scale: 0.88 });
            tl.to(sel, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "expo.out" }, kit.at(ids[i]) - 0.05);
          }
          if (i < layers.length - 1) tl.to(sel, { autoAlpha: 0, scale: 1.18, duration: 0.25, ease: "power2.in" }, kit.before(ids[i], 0.15));
        });
        return kit;
      },
      /** drifting halftone dot field, denser at the edges; deterministic per frame */
      halftone(sel, cfg) {
        cfg = cfg || {};
        const cv = document.querySelector(sel);
        if (!cv) return kit;
        const W = cv.width, H = cv.height, step = cfg.step || 24, speed = cfg.speed || 10;
        const ctx = cv.getContext("2d");
        stage.onTick((t) => {
          ctx.fillStyle = ground; ctx.fillRect(0, 0, W, H);
          const off = (t * speed) % step;
          ctx.fillStyle = ink;
          for (let y = -step; y < H + step; y += step) {
            for (let x = 0; x < W + step; x += step) {
              const py = y + off;
              const edge = Math.min(1, Math.max(Math.abs(x - W / 2) / (W / 2), (Math.abs(py - H / 2) / (H / 2)) * 0.9));
              const wave = 0.5 + 0.5 * Math.sin(x * 0.006 + py * 0.004 + t * 0.6);
              const r = Math.max(0, edge * edge * 2.6 + wave * 0.5 - 0.6);
              if (r <= 0.05) continue;
              ctx.globalAlpha = Math.min(cfg.maxAlpha || 0.32, 0.08 + r * 0.12);
              ctx.beginPath(); ctx.arc(x, py, Math.min(2.6, 0.6 + r), 0, Math.PI * 2); ctx.fill();
            }
          }
          ctx.globalAlpha = 1;
        });
        return kit;
      },
    };
    return kit;
  }

  global.TangemKit = { create };
})(typeof window !== "undefined" ? window : globalThis);
