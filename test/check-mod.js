// Checker for the Stack Overflow Focus Folio mod.
// Enforces the Folio review lessons: wallpaper variables only, readable
// text/background pairs, and nothing hidden.
const fs = require("fs");
const path = require("path");

const modDir = path.join(__dirname, "..", "mod", "stack-overflow-focus");
const css = fs.readFileSync(path.join(modDir, "mod.css"), "utf8")
  .replace(/\/\*[\s\S]*?\*\//g, ""); // strip comments before checking rules
const meta = JSON.parse(fs.readFileSync(path.join(modDir, "mod.json"), "utf8"));

let passed = 0, failed = 0;
function check(name, ok) {
  if (ok) { passed++; console.log("PASS", name); }
  else { failed++; console.log("FAIL", name); }
}

// mod.json shape (same fields as the 11 earlier mods)
for (const k of ["id", "name", "version", "target", "sites", "preview", "desc", "author", "license", "does"])
  check(`mod.json has ${k}`, meta[k] !== undefined && meta[k] !== "");
check("id matches folder", meta.id === "stack-overflow-focus");
check("site is stackoverflow.com", JSON.stringify(meta.sites) === '["stackoverflow.com"]');
check("license MIT", meta.license === "MIT");
check("desc is one short line", meta.desc.length <= 70 && !meta.desc.includes("\n"));

// CSS structure
const open = (css.match(/\{/g) || []).length;
const close = (css.match(/\}/g) || []).length;
check("braces balanced", open === close && open > 10);

// Wallpaper colors only: no hex/rgb/hsl/named fixed colors
check("no hardcoded hex colors", !/#[0-9a-fA-F]{3,8}\b/.test(css));
check("no rgb()/hsl() colors", !/\b(rgb|rgba|hsl|hsla)\s*\(/.test(css));
check("uses --mod-bg", css.includes("var(--mod-bg)"));
check("uses --mod-text", css.includes("var(--mod-text)"));
check("uses --mod-accent", css.includes("var(--mod-accent)"));
check("accent paired with --mod-on-accent", css.includes("var(--mod-on-accent)"));

// Nothing hidden (Sammy's feedback: Log in text must stay readable)
check("no display:none", !/display\s*:\s*none/.test(css));
check("no visibility:hidden", !/visibility\s*:\s*hidden/.test(css));
check("no opacity:0", !/opacity\s*:\s*0(?![\d.])/.test(css));
check("no transparent text", !/(?<![-\w])color\s*:\s*transparent/.test(css));

// Readable pairs present
check("bg + text pair", /background:\s*var\(--mod-bg\)[^}]*color:\s*var\(--mod-text\)/.test(css));
check("primary button accent + on-accent", /\.s-btn__primary[^}]*background-color:\s*var\(--mod-accent\)[^}]*color:\s*var\(--mod-on-accent\)/.test(css));
check("code surface-2 + text", /pre, code[^}]*background-color:\s*var\(--mod-surface-2\)[^}]*color:\s*var\(--mod-text\)/.test(css));
check("placeholder muted + full opacity", /::placeholder[^}]*color:\s*var\(--mod-muted\)[^}]*opacity:\s*1/.test(css));

// No external resources / imports (mods must be self-contained CSS)
check("no @import", !/@import/.test(css));
check("no url()", !/url\s*\(/.test(css));

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
