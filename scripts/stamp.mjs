// ختم البناء: بيحط ?v=<stamp> على كل استيراد محلي في وحدات التطبيق، وعلى سكربتات index.html
// وقايمة كاش الـ service worker. كده أي نشر جديد بيدي عناوين جديدة، فالزائر الراجع ما
// يفضلش على نسخة قديمة من app.js لمدة عشر دقايق (GitHub Pages بيدّي max-age=600).
// الاستخدام: node scripts/stamp.mjs [stamp]
import fs from 'node:fs';
import path from 'node:path';

const stamp = process.argv[2] || process.env.STAMP
    || new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
const V = '?v=' + stamp;
const SKIP = new Set(['node_modules', '.git', '.github', 'scripts']);

function walk(dir, out = []) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (SKIP.has(entry.name)) continue;
        const p = path.join(dir, entry.name);
        if (entry.isDirectory()) walk(p, out);
        else out.push(p);
    }
    return out;
}

const files = walk('.').filter((f) => f.endsWith('.js') && !f.endsWith('sw.js'));
let touched = 0;
for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    const out = src
        .replace(/(\bfrom\s+['"])(\.[^'"]*?\.js)(\?v=[^'"]*)?(['"])/g, (m, a, p, q, b) => a + p + V + b)
        .replace(/(\bimport\(\s*['"])(\.[^'"]*?\.js)(\?v=[^'"]*)?(['"]\s*\))/g, (m, a, p, q, b) => a + p + V + b);
    if (out !== src) { fs.writeFileSync(f, out); touched++; }
}

for (const html of ['index.html', 'admin/index.html']) {
    if (!fs.existsSync(html)) continue;
    const src = fs.readFileSync(html, 'utf8');
    const out = src
        .replace(/(<script[^>]*\bsrc=["'])(\.[^"']*?\.js)(\?v=[^"']*)?(["'])/g, (m, a, p, q, b) => a + p + V + b)
        .replace(/(<link[^>]*\bhref=["'])(\.[^"']*?\.css)(\?v=[^"']*)?(["'])/g, (m, a, p, q, b) => a + p + V + b);
    if (out !== src) { fs.writeFileSync(html, out); touched++; }
}

const swSrc = fs.readFileSync('sw.js', 'utf8');
const swOut = swSrc
    .replace(/const CACHE = '[^']*';/, `const CACHE = 'gu-courses-${stamp}';`)
    .replace(/(\s+')(\.\/[^']*?\.(?:js|css))(\?v=[^']*)?(',)/g, (m, a, p, q, b) => a + p + V + b);
if (swOut !== swSrc) { fs.writeFileSync('sw.js', swOut); touched++; }

console.log(`stamp ${stamp}: ${touched} ملف اتحدّث من ${files.length + 3}`);
