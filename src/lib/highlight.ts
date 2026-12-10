/**
 * A small syntax highlighter for the output samples, run at build time:
 * JSON, CSS, Markdown and a shell session. No dependency; the classes are
 * styled in site.css with the app's tokens.
 */

export type Lang = "json" | "css" | "md" | "shell";

type Rule = [RegExp, string];

const HEX = /#[0-9A-Fa-f]{6}\b/y;

const RULES: Record<Lang, Rule[]> = {
  json: [
    [/"(?:[^"\\]|\\.)*"(?=\s*:)/y, "key"],
    [HEX, "color"],
    [/"(?:[^"\\]|\\.)*"/y, "str"],
    [/-?\d+(?:\.\d+)?/y, "num"],
    [/\b(?:true|false|null)\b/y, "kw"],
    [/[{}[\],:]/y, "punct"],
  ],
  css: [
    [/\/\*[\s\S]*?\*\//y, "comment"],
    [/^[^{}\n]+(?=\s*\{)/my, "sel"],
    [/--[\w-]+(?=\s*:)/y, "prop"],
    [/\bvar(?=\()/y, "fn"],
    [/--[\w-]+/y, "var"],
    [HEX, "color"],
    [/[{}();:]/y, "punct"],
  ],
  md: [
    [/^#{1,6} .*$/my, "head"],
    [/\*\*[^*]+\*\*/y, "strong"],
    [/`[^`]+`/y, "code"],
    [/^- /my, "punct"],
    [/\b(?:Do|Don't)(?=:)/y, "kw"],
  ],
  shell: [
    [/^\$ /my, "prompt"],
    [/^#.*$/my, "comment"],
    [/^> .*$/my, "ask"],
    [/\b(?:claude|mcp|add)\b/y, "fn"],
    [/--[\w-]+/y, "flag"],
    [/https?:\/\/\S+/y, "str"],
    [/→/y, "punct"],
    [HEX, "color"],
    [/^ {2}Rule:.*$/my, "warn"],
  ],
};

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function highlight(code: string, lang: Lang): string {
  const rules = RULES[lang];
  let out = "";
  let plain = "";
  let i = 0;
  scan: while (i < code.length) {
    for (const [re, cls] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (!m || m[0].length === 0) continue;
      out += escape(plain);
      plain = "";
      const text = escape(m[0]);
      out += cls === "color" ? `<span class="tk-color" style="--c:${m[0]}">${text}</span>` : `<span class="tk-${cls}">${text}</span>`;
      i += m[0].length;
      continue scan;
    }
    plain += code[i];
    i++;
  }
  return out + escape(plain);
}
