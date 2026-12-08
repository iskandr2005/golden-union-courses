// تغطية الترجمة: بيعد النصوص العربية اللي لسه في الواجهة مش من القاموس.
import fs from 'node:fs';
const files = ['app.js', 'index.html'];
const arabic = /[\u0600-\u06FF]/;
let total = 0;
for (const f of files) {
    const src = fs.readFileSync(f, 'utf8');
    const literals = src.match(/'[^'\n]*'|"[^"\n]*"|`[^`]*`/g) || [];
    const withAr = literals.filter((s) => arabic.test(s));
    total += withAr.length;
    console.log(`${f}: ${withAr.length} نص عربي لسه في الكود`);
}
const dict = fs.readFileSync('i18n.js', 'utf8');
const keys = (dict.match(/^\s+'[a-z.]+':/gm) || []).length;
console.log(`i18n.js: ${keys} مدخل في القاموس (٤ لغات)`);
console.log(`الإجمالي المتبقي: ${total}`);
