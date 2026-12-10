/** Small page effects: reveal on scroll, the bento light, the typing terminal, the pricing switch. */

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const once = (el: Element, run: () => void, threshold = 0.4) => {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      run();
    },
    { threshold },
  );
  io.observe(el);
};

/** [data-reveal] blocks rise in as they enter; children with [data-stagger] follow one by one. */
/** Splits a heading into word spans (inline elements such as <code> stay whole), so each word can come into focus. */
function splitWords(heading: HTMLElement) {
  let index = 0;
  for (const node of [...heading.childNodes]) {
    if (node.nodeType === Node.TEXT_NODE) {
      const parts = (node.textContent ?? "").split(/(\s+)/);
      const fragment = document.createDocumentFragment();
      for (const part of parts) {
        if (!part) continue;
        if (/^\s+$/.test(part)) fragment.append(part);
        else {
          const word = document.createElement("span");
          word.className = "w";
          word.style.setProperty("--wi", String(index++));
          word.textContent = part;
          fragment.append(word);
        }
      }
      node.replaceWith(fragment);
    } else if (node instanceof HTMLElement) {
      node.classList.add("w");
      node.style.setProperty("--wi", String(index++));
    }
  }
}

export function mountReveal() {
  for (const heading of document.querySelectorAll<HTMLElement>("[data-split]")) splitWords(heading);
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
  );
  for (const el of document.querySelectorAll("[data-reveal], [data-split]")) {
    el.querySelectorAll<HTMLElement>("[data-stagger]").forEach((child, i) => child.style.setProperty("--i", String(i)));
    io.observe(el);
  }
}

/** The bento light: each cell knows where the pointer is, the CSS draws the glow and the lit hairline. */
export function mountSpotlight() {
  for (const grid of document.querySelectorAll<HTMLElement>("[data-spotlight]")) {
    const cells = [...grid.querySelectorAll<HTMLElement>("[data-spotlight-cell]")];
    grid.addEventListener("pointermove", (event) => {
      for (const cell of cells) {
        const r = cell.getBoundingClientRect();
        cell.style.setProperty("--x", `${event.clientX - r.left}px`);
        cell.style.setProperty("--y", `${event.clientY - r.top}px`);
      }
      grid.classList.add("is-lit");
    });
    grid.addEventListener("pointerleave", () => grid.classList.remove("is-lit"));
  }
}

/**
 * [data-typer]: lines marked [data-type] are typed, lines marked [data-show] appear,
 * in order, once the terminal is in view. Without motion the text is simply there.
 */
export function mountTyper() {
  for (const term of document.querySelectorAll<HTMLElement>("[data-typer]")) {
    if (reduced()) continue;
    const lines = [...term.querySelectorAll<HTMLElement>("[data-type], [data-show]")];
    const texts = lines.map((l) => l.textContent ?? "");
    for (const l of lines) {
      if (l.hasAttribute("data-type")) l.textContent = "";
      l.classList.add("is-pending");
    }
    term.classList.add("is-typing");
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    once(term, async () => {
      for (const [i, line] of lines.entries()) {
        line.classList.remove("is-pending");
        line.classList.add("is-active");
        if (line.hasAttribute("data-type")) {
          const text = texts[i]!;
          for (let c = 1; c <= text.length; c++) {
            line.textContent = text.slice(0, c);
            await sleep(text[c - 1] === " " ? 40 : 18 + Math.random() * 30);
          }
          await sleep(380);
        } else {
          await sleep(160);
        }
        line.classList.remove("is-active");
      }
      term.classList.add("is-done");
    });
  }
}

/** [data-billing]: the yearly/monthly switch of the pricing cards; prices sit in [data-price-yearly] / [data-price-monthly]. */
export function mountBilling() {
  for (const root of document.querySelectorAll<HTMLElement>("[data-billing]")) {
    root.addEventListener("click", (event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("button[data-period]");
      if (!button) return;
      root.dataset.billing = button.dataset.period!;
      for (const b of root.querySelectorAll<HTMLButtonElement>("button[data-period]")) b.setAttribute("aria-pressed", String(b === button));
    });
  }
}
