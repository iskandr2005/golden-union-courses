// يقرا uploaded.json (اللي بيكتبه رافع الفيديوهات في درايف) ويكتب videos.js
// الاستخدام: node scripts/sync-videos.mjs /path/to/uploaded.json
import { readFileSync, writeFileSync } from 'node:fs';
import { series } from '../series.js';

const SERIES_MATCH = [
  ['web', /تطوير المواقع|الحلقة\s*\d+\s*:/],
  ['apps', /تطبيقات الموبايل|تطبيقات الاندرويد|كيف تعمل تطبيقات|تطوير التطبيقات/],
  ['cyber', /الأمن السيبراني/],
  ['networks', /الشبكات/],
  ['games', /الألعاب/],
  ['marketing', /التسويق/],
  ['design', /التصميم/],
  ['writing', /كتابة المحتوى/],
  ['editing', /مونتاج/]
];

const NUM = [/\((\d+)\)\s*$/, /الحلقة\s*(\d+)/, /-\s*(\d+)\s*$/];

function matchSeries(title) {
  // نطابق الجزء الأخير بعد آخر | الأول: العنوان بيبدأ باسم الحلقة وبينتهي باسم السلسلة،
  // فكلمة زي "التسويقي" في اسم الحلقة ما تخطفش الحلقة من سلسلتها.
  const tail = title.includes('|') ? title.slice(title.lastIndexOf('|') + 1) : title;
  for (const [id, re] of SERIES_MATCH) if (re.test(tail)) return id;
  for (const [id, re] of SERIES_MATCH) if (re.test(title)) return id;
  return null;
}
function matchNumber(title) {
  for (const re of NUM) {
    const m = title.match(re);
    if (m) return Number(m[1]);
  }
  return null;
}

const src = process.argv[2];
if (!src) {
  console.error('usage: node scripts/sync-videos.mjs /path/to/uploaded.json');
  process.exit(2);
}
const data = JSON.parse(readFileSync(src, 'utf8'));
const episodes = data.episodes || [];

const out = {};
const skipped = [];
const problems = [];

for (const e of episodes) {
  if (!e.video_id || !e.title) { skipped.push(`${e.title || '(no title)'} — no video id`); continue; }
  const sid = matchSeries(e.title);
  const n = matchNumber(e.title);
  if (!sid || !n) { skipped.push(`${e.title} — no series/number match`); continue; }
  const s = series.find((x) => x.id === sid);
  if (!s) { problems.push(`${e.title} — series "${sid}" not in catalogue`); continue; }
  if (n < 1 || n > s.episodes.length) { problems.push(`${e.title} — episode ${n} outside ${sid} (1..${s.episodes.length})`); continue; }
  const key = `${sid}:${n}`;
  if (out[key]) { problems.push(`${e.title} — duplicate for ${key}, kept first`); continue; }
  out[key] = { id: e.video_id, at: e.publish_at || null, status: e.status || null, title: e.title };
}

if (problems.length) {
  console.error('PROBLEMS (not written for these):');
  problems.forEach((p) => console.error('  ' + p));
}

const order = series.map((s) => s.id);
const keys = Object.keys(out).sort((a, b) => {
  const [sa, na] = a.split(':'); const [sb, nb] = b.split(':');
  return order.indexOf(sa) - order.indexOf(sb) || Number(na) - Number(nb);
});

const lines = keys.map((k) => {
  const v = out[k];
  return `  '${k}': { id: '${v.id}', at: ${v.at ? `'${v.at}'` : 'null'}, status: '${v.status}' }, // ${v.title.replace(/\*\//g, '')}`;
});

const body = `// مولّد تلقائيًا من uploaded.json — متعدلش الملف ده بإيدك.
// كل مفتاح: '<seriesId>:<episodeNumber>'. at هو وقت النشر المجدول على يوتيوب.
// لتحديثه: node scripts/sync-videos.mjs uploaded.json ثم commit وpush.
export const videos = {
${lines.join('\n')}
};

export const videoOf = (sid, n) => videos[\`\${sid}:\${n}\`] || null;

// الفيديو بيفتح لما يبقى منشور فعلًا. المجدول بيتعرض بمعاده لحد ما يفتح.
export const isLive = (v, now = Date.now()) => !!v && (!v.at || Date.parse(v.at) <= now);
`;

// حارس ضد الفقدان الصامت: لو الـ snapshot رجّع حلقات أقل من اللي عندنا، بنقف.
// ده بيحصل لو الأداة اللي بتولّد uploaded.json بقت بتقرا القناة من غير صلاحية المالك،
// فالفيديوهات غير المدرجة (unlisted) تختفي من الملف وتتحول كل الحلقات لـ"قريب".
const prevPath = new URL('../videos.js', import.meta.url);
const prevCount = (() => {
    try { return (readFileSync(prevPath, 'utf8').match(/^\s*'[a-z]+:\d+':/gm) || []).length; } catch (e) { return 0; }
})();
if (prevCount && keys.length < prevCount && !process.argv.includes('--force')) {
    console.error(`رفضت الكتابة: ${keys.length} حلقة في الـ snapshot مقابل ${prevCount} عندنا في videos.js.`);
    console.error('لو ده مقصود (حذف حلقات فعلًا) شغّل الأمر تاني بـ --force.');
    process.exit(1);
}
writeFileSync(prevPath, body);
console.log(`wrote videos.js: ${keys.length} episodes mapped, ${skipped.length} skipped, ${problems.length} problems`);
if (skipped.length) skipped.forEach((s) => console.log('  skip: ' + s));
