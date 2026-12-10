/**
 * The closing mark, composed of dots, and the light around it made of the same
 * dots: the Shards mark sampled on a grid, each dot drifting slowly into place
 * when the section comes into view, while a violet field of dots on the same
 * grid spreads out from it. The pointer only nudges the mark's dots. Canvas 2D.
 */

type Dot = { hx: number; hy: number; sx: number; sy: number; ox: number; oy: number; r: number; light: boolean; delay: number };

// The two faces of the mark (components/Mark.astro), in its 24×24 box.
const LEFT = new Path2D("M12.6 1.6 8.1 6.9 7 22.2Z");
const RIGHT = new Path2D("M12.6 1.6 17 8.3 7 22.2Z");

const COMPOSE_MS = 3200;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * @param canvas the canvas behind the closing section, as wide as the page
 * @param anchor the box the mark is drawn in; the field is centred on it
 */
export function mountDots(canvas: HTMLCanvasElement, anchor: HTMLElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let dots: Dot[] = [];
  let field: HTMLCanvasElement | null = null;
  let w = 0, h = 0, cx = 0, cy = 0, rx = 0, ry = 0;
  const pointer = { x: -9999, y: -9999 };
  let raf = 0;
  let visible = false;
  let startedAt = reduced ? -Infinity : 0;
  let ink = "#fff", glow = "#6E56CF", light = false;

  const sample = () => {
    const rect = canvas.getBoundingClientRect();
    const box = anchor.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    cx = box.left - rect.left + box.width / 2;
    cy = box.top - rect.top + box.height / 2;

    const size = Math.min(box.height * 0.94, 260);
    const off = document.createElement("canvas");
    off.width = off.height = Math.ceil(size);
    const o = off.getContext("2d")!;
    o.scale(size / 24, size / 24);
    o.lineJoin = "round";
    o.lineWidth = 1.6;
    o.fillStyle = o.strokeStyle = "rgb(255,0,0)";
    o.fill(RIGHT);
    o.stroke(RIGHT);
    o.fillStyle = o.strokeStyle = "rgb(0,255,0)";
    o.fill(LEFT);
    o.stroke(LEFT);
    const data = o.getImageData(0, 0, off.width, off.height).data;

    const step = Math.max(5, Math.round(size / 40));
    const ox = cx - size / 2, oy = cy - size / 2;
    const next: Dot[] = [];
    const taken = new Set<string>();
    for (let y = step / 2; y < off.height; y += step) {
      for (let x = step / 2; x < off.width; x += step) {
        const i = (Math.floor(y) * off.width + Math.floor(x)) * 4;
        if (data[i + 3]! < 128) continue;
        const hx = ox + x, hy = oy + y;
        taken.add(`${Math.round(hx)},${Math.round(hy)}`);
        // Dots start scattered in a wide ring and arrive from top to bottom, with some jitter.
        const angle = Math.random() * Math.PI * 2;
        const far = size * (0.8 + Math.random() * 0.9);
        const sx = cx + Math.cos(angle) * far, sy = cy + Math.sin(angle) * far * 0.6;
        next.push({ hx, hy, sx, sy, ox: 0, oy: 0, r: step * 0.3, light: data[i + 1]! > data[i]!, delay: (y / off.height) * 0.45 + Math.random() * 0.25 });
      }
    }
    dots = next;

    // The field: the same grid, extended over the section, brightest at the mark and fading out.
    rx = Math.min(w * 0.46, 640);
    ry = Math.min(h * 0.62, rx * 0.62);
    field = document.createElement("canvas");
    field.width = canvas.width;
    field.height = canvas.height;
    const f = field.getContext("2d")!;
    f.scale(dpr, dpr);
    f.fillStyle = glow;
    const x0 = ox + step / 2 - Math.ceil((ox + step / 2) / step) * step;
    const y0 = oy + step / 2 - Math.ceil((oy + step / 2) / step) * step;
    for (let y = y0; y < h; y += step) {
      for (let x = x0; x < w; x += step) {
        const d = Math.hypot((x - cx) / rx, (y - cy) / ry);
        if (d >= 1 || taken.has(`${Math.round(x)},${Math.round(y)}`)) continue;
        const a = Math.pow(1 - d, 1.4);
        // On light pages the field stays a tint, smaller and paler than the mark's ink dots.
        f.globalAlpha = Math.min(1, a * (light ? 0.95 : 1.15));
        f.beginPath();
        f.arc(x, y, step * (light ? 0.08 + 0.14 * a : 0.1 + 0.22 * a), 0, Math.PI * 2);
        f.fill();
      }
    }
  };

  const readColors = () => {
    const style = getComputedStyle(canvas);
    ink = style.getPropertyValue("--ui-color-text-primary").trim() || ink;
    light = document.documentElement.dataset.uiTheme === "light";
    glow = style.getPropertyValue("--ui-color-violet-9").trim() || glow;
  };

  const frame = (now: number) => {
    if (!startedAt && visible) startedAt = now;
    const progress = startedAt ? (now - startedAt) / COMPOSE_MS : 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // The field spreads out from the mark as it composes.
    if (field && progress > 0) {
      const spread = easeOut(Math.min(1, progress / 1.1));
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx * spread + 1, ry * spread + 1, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.globalAlpha = spread;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(field, 0, 0);
      ctx.restore();
    }

    ctx.fillStyle = ink;
    let settling = progress < 1.6;
    for (const d of dots) {
      const t = Math.min(1, Math.max(0, (progress - d.delay) / 0.7));
      const e = easeOut(t);
      const bx = d.sx + (d.hx - d.sx) * e;
      const by = d.sy + (d.hy - d.sy) * e;
      // A light touch: dots within reach lean away a few pixels, then ease back.
      let tx = 0, ty = 0;
      const dx = bx - pointer.x, dy = by - pointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 70 && t === 1) {
        const push = (1 - dist / 70) * 7;
        tx = (dx / (dist || 1)) * push;
        ty = (dy / (dist || 1)) * push;
      }
      d.ox += (tx - d.ox) * 0.12;
      d.oy += (ty - d.oy) * 0.12;
      if (Math.abs(d.ox) > 0.05 || Math.abs(d.oy) > 0.05) settling = true;
      ctx.globalAlpha = (d.light ? 0.5 : 1) * (0.15 + 0.85 * e);
      ctx.beginPath();
      ctx.arc(bx + d.ox, by + d.oy, d.r * (0.6 + 0.4 * e), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = visible && settling && !reduced ? requestAnimationFrame(frame) : 0;
  };

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  // The canvas lets clicks through to the buttons, so the pointer is read on the box of the mark.
  anchor.addEventListener("pointermove", (event) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = event.clientX - r.left;
    pointer.y = event.clientY - r.top;
    kick();
  });
  anchor.addEventListener("pointerleave", () => {
    pointer.x = pointer.y = -9999;
    kick();
  });

  const resize = new ResizeObserver(() => {
    sample();
    kick();
  });
  resize.observe(canvas);
  resize.observe(anchor);
  new IntersectionObserver(
    ([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible) kick();
    },
    { threshold: 0.5 },
  ).observe(anchor);
  new MutationObserver(() => {
    readColors();
    sample();
    kick();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-ui-theme"] });

  readColors();
}
