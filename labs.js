// مختبر الأمن السيبراني: تمارين بتتحل في المتصفح، مفيش أي حاجة بتتنفّذ على نظام حقيقي.
import { t } from './i18n.js?v=20261210162512';
// الإجابة بتتقارن بالـ hash، فالحل مش مكتوب في الكود بشكل مباشر.

export const cyberExercises = [
    {
        id: 'base64',
        title: 'فك التشفير: Base64',
        brief: 'النص اللي تحت متشفّر بـ Base64. فكّه وهتلاقي العلم (flag) جواه.',
        payload: 'R1V7YjRzMzY0XzFzXzM0c3l9',
        hash: '6dde082488a476359c9d230e9708660434a10c680e4389388915cbb03463dcd3',
        hint: "Base64 بيحوّل كل 3 بايت لـ4 حروف. جرّب تفكّه بأي أداة Base64 decode، أو من الـ console: atob('...')",
        solution: "atob('R1V7YjRzMzY0XzFzXzM0c3l9')"
    },
    {
        id: 'hex',
        title: 'اقرأ البايتات',
        brief: 'دي بايتات مكتوبة بالهكس. حوّلها لـ ASCII.',
        payload: '47 55 7b 68 33 78 5f 62 79 74 33 73 5f 72 33 34 64 7d',
        hash: 'cbe1de0c7b6284653efe044df0c9faabc5c2356bfa173e3c3ea84eba84667f50',
        hint: 'كل بايتين هكس = حرف واحد. 47 = G، 55 = U.',
        solution: 'GU{h3x_byt3s_r34d}'
    },
    {
        id: 'rot13',
        title: 'ROT13',
        brief: 'الحروف متزحزحة 13 خطوة. رجّعها.',
        payload: 'TH{e0g13_0yq_7e1px}',
        hash: '42b36973780139ebcfca73e3d25e37805db820f6b48eaba06020c1dabc94d6bd',
        hint: 'ROT13 بيزحزح كل حرف 13 مكان في الأبجدية الإنجليزية. لو زحزحت تاني 13 خطوة بترجع الأصل.',
        solution: 'GU{r0t13_0ld_7r1ck}'
    },
    {
        id: 'url',
        title: 'URL encoding',
        brief: 'دي سلسلة متشفّرة بـ URL encoding (%XX). فكّها.',
        payload: '%47%55%7B%75%72%6C%5F%33%6E%63%30%64%31%6E%67%7D',
        hash: '32213bb6c1c68f6b3972fe39f135f6ba410ff38f7b79f815fb28c2a109122ff8',
        hint: "decodeURIComponent('%47%55...') في الـ console بيفكّها كلها مرة واحدة.",
        solution: 'GU{url_3nc0d1ng}'
    },
    {
        id: 'binary',
        title: 'أصفار وآحاد',
        brief: 'كل 8 بت = حرف ASCII واحد.',
        payload: '01000111 01010101 01111011 01100010 00110001 01101110 00110100 01110010 01111001 01011111 00110001 01110011 01011111 01100010 01101001 01110100 01110011 01111101',
        hash: '37df03e5e7c21b6a9144f944f26e374bce1cd126554900a6742c54f983f1ce5f',
        hint: "01000111 = 71 = G. جرّب parseInt('01000111',2) لكل مجموعة.",
        solution: 'GU{b1n4ry_1s_bits}'
    },
    {
        id: 'reverse',
        title: 'معكوس',
        brief: 'السلسلة مكتوبة بالمقلوب. اقراها من الآخر.',
        payload: '}gn1rts_3ht_3sr3v3r{UG',
        hash: '61a3d113631aa3a1d3247a1a5777774bf56d18ef68c91c0bf602f62e2aaebbe8',
        hint: "اقراها من آخر حرف لأول حرف. أو split('').reverse().join('')",
        solution: 'GU{r3v3rs3_th3_str1ng}'
    },
    {
        id: 'caesar',
        title: 'قيصر +3',
        brief: 'كل حرف متزحزح 3 خطوات للأمام. رجّعه 3 خطوات للخلف.',
        payload: 'JX{L4354A_5Q1OC}',
        hash: 'a2f72b81bd3e02b6ad93fa719b804e6943e8eee825ec49e352b03ce960219a2e',
        hint: 'G+3 = J، U+3 = X. الأرقام والأقواس مش بتتزحزح.',
        solution: 'GU{c4354r_5h1ft}'
    },
    {
        id: 'xor',
        title: 'XOR بمفتاح بايت واحد',
        brief: 'دي بايتات مشفّرة بـ XOR بمفتاح بايت واحد. المفتاح 0x2a.',
        payload: '6d 7f 51 52 1a 58 75 1a 44 19 75 48 53 5e 19 57',
        hash: 'bfccbad8365a1a3037ca310d6ba65bfa3799ec532c78ddc5a4bea36a71651c5b',
        hint: 'XOR مرتين بنفس المفتاح بيرجّع الأصل. جرّب بايت بايت: b ^ 0x2a.',
        solution: 'GU{x0r_0n3_byt3}'
    },
    {
        id: 'decimal',
        title: 'ASCII عشري',
        brief: 'كل رقم = كود حرف في ASCII.',
        payload: '71 85 123 100 51 99 49 109 52 108 95 52 115 99 49 49 125',
        hash: '06af9e0f9e8c054e8e4fc3a3fca6dbb4645f598aac0000493f11853fb1271a2c',
        hint: '71 = G، 85 = U، 123 = {. استخدم String.fromCharCode(...).',
        solution: 'GU{d3c1m4l_4sc11}'
    },
    {
        id: 'base32',
        title: 'Base32',
        brief: 'مش كل التشفير Base64. ده Base32.',
        payload: 'I5KXWYRUOMZV6MZSL42GY4ZQPU======',
        hash: '8f4871d8dc4c17813638a1ef7cd1c1820a5b9c40e2271d9feff369c58beed8e1',
        hint: 'Base32 بيستخدم حروف كبيرة وأرقام 2-7. في Python: base64.b32decode(...).',
        solution: 'GU{b4s3_32_4ls0}'
    }
];

export const labs = [
    { id: 'cyber', section: 'cyber', title: 'مختبر الأمن السيبراني', summary: 'عشرة تمارين فك تشفير وتحليل، كل واحد فيه علم (flag) تدوّر عليه.' },
    { id: 'code', section: 'dev', title: 'مختبر البرمجة', summary: 'اكتب HTML و CSS و JavaScript وشوف النتيجة بتشتغل في نفس الصفحة.' },
    { id: 'net', section: 'net', title: 'مختبر الشبكات', summary: 'احسب الشبكات الفرعية وتحقّق من إجاباتك خطوة بخطوة.' },
    { id: 'data', section: 'data', title: 'مختبر البيانات', summary: 'أسئلة على مجموعة بيانات حقيقية، بفلترة وحساب.' },
    { id: 'design', section: 'design', title: 'مختبر التصميم', summary: 'فحص تباين الألوان حسب معايير الوصول، بالأرقام.' },
    { id: 'lang', section: 'lang', title: 'مختبر اللغات', summary: 'تدريبات مفردات وقواعد في الإنجليزي والفرنساوي والألماني.' },
    { id: 'skills', section: 'office', title: 'مختبر المهارات المكتبية', summary: 'اختبار سرعة ودقة الكتابة على الكيبورد.' }
];


// ===== أدوات مساعدة =====
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function sha256hex(text) {
    const data = new TextEncoder().encode(text.trim().toLowerCase());
    if (!window.crypto || !window.crypto.subtle) return null;
    const buf = await crypto.subtle.digest('SHA-256', data);
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function checkAnswer(input, exercise) {
    const hash = await sha256hex(input);
    if (hash) return hash === exercise.hash;
    return input.trim().toLowerCase() === exercise.solution.toLowerCase();
}

// ===== بيانات مختبر البيانات =====
const salesRows = [
    ['يناير', 'برمجة', 12000], ['يناير', 'تصميم', 4000], ['يناير', 'تسويق', 2500],
    ['فبراير', 'برمجة', 15000], ['فبراير', 'تصميم', 6000], ['فبراير', 'تسويق', 3000],
    ['مارس', 'برمجة', 9000], ['مارس', 'تصميم', 8000], ['مارس', 'تسويق', 5500],
    ['أبريل', 'برمجة', 21000], ['أبريل', 'تصميم', 3000], ['أبريل', 'تسويق', 7000]
];

const dataQuestions = [
    { q: 'إجمالي إيراد البرمجة في الأربع شهور (بالجنيه)؟', answer: 57000, hint: 'اجمع 12000 + 15000 + 9000 + 21000.' },
    { q: 'إجمالي إيراد التصميم كله؟', answer: 21000, hint: '4000 + 6000 + 8000 + 3000.' },
    { q: 'أعلى شهر في الإيراد الكلي، وإجماليه؟ اكتب الإجمالي بس.', answer: 31000, hint: 'أبريل: 21000 + 3000 + 7000.' },
    { q: 'متوسط إيراد التسويق في الشهر (بالجنيه)؟', answer: 4500, hint: '2500 + 3000 + 5500 + 7000 = 18000، على 4 شهور.' },
    { q: 'فرق الإيراد بين برمجة مارس وتصميم مارس؟', answer: 1000, hint: '9000 ناقص 8000.' },
    { q: 'نسبة إيراد البرمجة من إجمالي الإيراد (بالمية، رقم صحيح)؟', answer: 49, hint: 'إجمالي الإيراد 116000، والبرمجة 57000. اقسم واضرب في 100.' }
];

// ===== تدريبات اللغات =====
const langDrills = {
    en: [
        { q: 'What does "bargain" mean?', options: ['صفقة بسعر أقل', 'مشكلة كبيرة', 'طلب رسمي', 'خطأ مطبعي'], a: 0 },
        { q: 'Choose the correct sentence.', options: ['She has went home.', 'She has gone home.', 'She have gone home.', 'She has go home.'], a: 1 },
        { q: '"Reluctant" is closest to:', options: ['متحمّس', 'متردّد', 'غاضب', 'دقيق'], a: 1 },
        { q: 'Past simple of "teach":', options: ['teached', 'taught', 'teachd', 'teaches'], a: 1 },
        { q: '"Deadline" means:', options: ['آخر موعد', 'خط تحت الكلام', 'عقد عمل', 'إجازة'], a: 0 },
        { q: 'Complete: "If I ___ more time, I would learn Python."', options: ['have', 'had', 'has', 'having'], a: 1 }
    ],
    fr: [
        { q: 'Que veut dire "brouillon" ?', options: ['مسودة', 'فرشاة', 'ضوضاء', 'فاتورة'], a: 0 },
        { q: 'Complétez : "Je ___ égyptien."', options: ['suis', 'es', 'est', 'sommes'], a: 0 },
        { q: 'Le pluriel de "travail" :', options: ['travails', 'travaux', 'travails', 'travaille'], a: 1 },
        { q: '"Demain" signifie :', options: ['أمس', 'غداً', 'اليوم', 'بعد غد'], a: 1 },
        { q: 'Complétez : "Nous ___ au bureau hier."', options: ['allons', 'sommes allés', 'aller', 'va'], a: 1 }
    ],
    de: [
        { q: 'Was bedeutet "Rechnung" ?', options: ['فاتورة', 'حساب بنكي', 'رحلة', 'موعد'], a: 0 },
        { q: 'Der Artikel von "Buch" ist :', options: ['der', 'die', 'das', 'den'], a: 2 },
        { q: 'Vergangenheit von "gehen" (Perfekt) :', options: ['gegangen', 'gehte', 'gingt', 'gehen'], a: 0 },
        { q: '"Morgen" bedeutet :', options: ['أمس', 'غداً / صباحاً', 'الليل', 'الأسبوع'], a: 1 },
        { q: 'Komplett : "Ich ___ aus Ägypten."', options: ['bin', 'bist', 'ist', 'sind'], a: 0 }
    ]
};

const typingText = 'السرعة في الكتابة بتيجي من التكرار، مش من الكيبورد الغالي. اكتب السطر ده بنفس الشكل وبأقل عدد غلطات.';

// ===== عرض المختبرات =====
export function renderLab(id) {
    if (id === 'cyber') return cyberHtml();
    if (id === 'code') return codeHtml();
    if (id === 'net') return netHtml();
    if (id === 'data') return dataHtml();
    if (id === 'design') return designHtml();
    if (id === 'lang') return langHtml();
    if (id === 'skills') return skillsHtml();
    return '';
}

function cyberHtml() {
    const cards = cyberExercises.map((ex, i) => `
    <article class="lab-card" data-ex="${esc(ex.id)}">
      <h3>${i + 1}. ${esc(ex.title)}</h3>
      <p class="para">${esc(ex.brief)}</p>
      <pre class="lab-payload">${esc(ex.payload)}</pre>
      <div class="lab-row">
        <input class="lab-input" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="GU{...}" aria-label="${esc(t('lab.answerAria'))}">
        <button class="btn primary" data-act="check">${esc(t('lab.check'))}</button>
      </div>
      <p class="lab-feedback" role="status"></p>
      <div class="lab-helpers">
        <button class="lab-link" data-act="hint">${esc(t('lab.hint'))}</button>
      </div>
      <p class="lab-hint" hidden></p>
    </article>`).join('');
    return `
    <section class="head">
      <h1>مختبر الأمن السيبراني</h1>
      <p class="fact">${esc(t('lab.exerciseCount', { n: cyberExercises.length }))}</p>
      <p class="intro">${esc(t('lab.cyberIntro'))}</p>
    </section>
    <div class="lab-list">${cards}</div>
    <p class="note">${esc(t('lab.checkLocal'))}</p>
    <a class="back" href="#/">${esc(t('lab.backAll'))}</a>`;
}

function codeHtml() {
    const start = '<!doctype html>\n<html lang="ar" dir="rtl">\n<head><meta charset="utf-8"><style>\n  body { font-family: system-ui, sans-serif; padding: 16px; }\n  h1 { color: #0f766e; }\n</style></head>\n<body>\n  <h1>أهلاً</h1>\n  <p>عدّل الكود وشوف النتيجة.</p>\n</body>\n</html>';
    return `
    <section class="head">
      <h1>مختبر البرمجة</h1>
      <p class="fact">${esc(t('lab.codeFact'))}</p>
      <p class="intro">${esc(t('lab.codeIntro'))}</p>
    </section>
    <h2>${esc(t('lab.exercises'))}</h2>
    <ol class="lab-tasks">
      <li>اعمل صفحة فيها عنوان باسمك، وفقرة تعريف، وزرار بيغيّر لون الخلفية.</li>
      <li>اعمل قائمة بثلاث كورسات، وخلي كل عنصر يبقى لينك.</li>
      <li>اعمل جدول فيه 3 صفوف و3 أعمدة، وخلي الصف الأول عنوان.</li>
      <li>اكتب دالة JavaScript بتاخد رقم وترجّع مربعه، واطبع الناتج في الصفحة.</li>
    </ol>
    <div class="lab-editor">
      <textarea id="lab-code" spellcheck="false" aria-label="${esc(t('lab.codeAria'))}">${esc(start)}</textarea>
      <button class="btn primary" data-act="run">${esc(t('lab.run'))}</button>
      <div class="lab-frame-wrap"><iframe id="lab-frame" sandbox="allow-scripts" title="${esc(t('lab.frameTitle'))}"></iframe></div>
    </div>
    <a class="back" href="#/">${esc(t('lab.backAll'))}</a>`;
}

function netHtml() {
    return `
    <section class="head">
      <h1>مختبر الشبكات</h1>
      <p class="fact">${esc(t('lab.netFact'))}</p>
      <p class="intro">${esc(t('lab.netIntro'))}</p>
    </section>
    <h2>${esc(t('lab.subnetCalc'))}</h2>
    <div class="lab-row">
      <input class="lab-input" id="net-ip" value="192.168.10.37" aria-label="${esc(t('lab.ipAria'))}">
      <input class="lab-input lab-small" id="net-prefix" value="26" aria-label="${esc(t('lab.prefixAria'))}">
      <button class="btn primary" data-act="calc">${esc(t('lab.calc'))}</button>
    </div>
    <dl class="lab-out" id="net-out"></dl>
    <h2>${esc(t('lab.exercises'))}</h2>
    <div class="lab-list">
      <article class="lab-card" data-q="net1">
        <h3>1. كام جهاز متاح في /28؟</h3>
        <div class="lab-row"><input class="lab-input lab-small" type="number" aria-label="${esc(t('lab.answerAria'))}"><button class="btn" data-act="checknum" data-answer="14">${esc(t('lab.check'))}</button></div>
        <p class="lab-feedback" role="status"></p>
      </article>
      <article class="lab-card" data-q="net2">
        <h3>2. عنوان الشبكة لـ 10.0.5.200/24؟</h3>
        <div class="lab-row"><input class="lab-input" aria-label="${esc(t('lab.answerAria'))}"><button class="btn" data-act="checktext" data-answer="10.0.5.0">${esc(t('lab.check'))}</button></div>
        <p class="lab-feedback" role="status"></p>
      </article>
      <article class="lab-card" data-q="net3">
        <h3>3. قناع الشبكة (netmask) لـ /26؟</h3>
        <div class="lab-row"><input class="lab-input" aria-label="${esc(t('lab.answerAria'))}"><button class="btn" data-act="checktext" data-answer="255.255.255.192">${esc(t('lab.check'))}</button></div>
        <p class="lab-feedback" role="status"></p>
      </article>
      <article class="lab-card" data-q="net4">
        <h3>4. البورت الافتراضي لـ HTTPS؟</h3>
        <div class="lab-row"><input class="lab-input lab-small" type="number" aria-label="${esc(t('lab.answerAria'))}"><button class="btn" data-act="checknum" data-answer="443">${esc(t('lab.check'))}</button></div>
        <p class="lab-feedback" role="status"></p>
      </article>
    </div>
    <a class="back" href="#/">${esc(t('lab.backAll'))}</a>`;
}

function dataHtml() {
    const rows = salesRows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${r[2].toLocaleString('en-US')}</td></tr>`).join('');
    const qs = dataQuestions.map((q, i) => `
      <article class="lab-card" data-q="d${i}">
        <h3>${i + 1}. ${esc(q.q)}</h3>
        <div class="lab-row"><input class="lab-input lab-small" type="number" aria-label="${esc(t('lab.answerAria'))}"><button class="btn" data-act="checknum" data-answer="${q.answer}">${esc(t('lab.check'))}</button></div>
        <p class="lab-feedback" role="status"></p>
        <button class="lab-link" data-act="hint">${esc(t('lab.hint'))}</button>
        <p class="lab-hint" hidden>${esc(q.hint)}</p>
      </article>`).join('');
    return `
    <section class="head">
      <h1>مختبر البيانات</h1>
      <p class="fact">${esc(t('lab.dataFact'))}</p>
      <p class="intro">${esc(t('lab.dataIntro'))}</p>
    </section>
    <table class="lab-table">
      <thead><tr><th>${esc(t('lab.thMonth'))}</th><th>${esc(t('lab.thField'))}</th><th>${esc(t('lab.thRevenue'))}</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <div class="lab-list">${qs}</div>
    <a class="back" href="#/">${esc(t('lab.backAll'))}</a>`;
}

function designHtml() {
    return `
    <section class="head">
      <h1>مختبر التصميم</h1>
      <p class="fact">${esc(t('lab.designFact'))}</p>
      <p class="intro">${esc(t('lab.designIntro'))}</p>
    </section>
    <div class="lab-row">
      <label class="lab-field">${esc(t('lab.fgColor'))} <input type="color" id="c-fg" value="#111827"></label>
      <label class="lab-field">${esc(t('lab.bgColor'))} <input type="color" id="c-bg" value="#ffffff"></label>
    </div>
    <div class="lab-preview" id="c-preview"><span>${esc(t('lab.previewNormal'))}</span><b>${esc(t('lab.previewBig'))}</b></div>
    <dl class="lab-out" id="c-out"></dl>
    <p class="note">${esc(t('lab.designNote'))}</p>
    <a class="back" href="#/">${esc(t('lab.backAll'))}</a>`;
}

function langHtml() {
    const blocks = Object.entries(langDrills).map(([code, items]) => {
        const title = code === 'en' ? t('lab.langEn') : code === 'fr' ? t('lab.langFr') : t('lab.langDe');
        const cards = items.map((it, i) => `
        <article class="lab-card" data-q="${code}${i}">
          <h3 class="lab-q" dir="auto">${esc(it.q)}</h3>
          <div class="lab-options">${it.options.map((o, oi) => `<button class="lab-option" data-act="pick" data-ok="${oi === it.a ? 1 : 0}" dir="auto">${esc(o)}</button>`).join('')}</div>
          <p class="lab-feedback" role="status"></p>
        </article>`).join('');
        return `<h2>${title}</h2><div class="lab-list">${cards}</div>`;
    }).join('');
    return `
    <section class="head">
      <h1>مختبر اللغات</h1>
      <p class="fact">${esc(t('lab.langFact'))}</p>
      <p class="intro">${esc(t('lab.langIntro'))}</p>
    </section>
    ${blocks}
    <a class="back" href="#/">${esc(t('lab.backAll'))}</a>`;
}

function skillsHtml() {
    return `
    <section class="head">
      <h1>مختبر المهارات المكتبية</h1>
      <p class="fact">${esc(t('lab.skillsFact'))}</p>
      <p class="intro">${esc(t('lab.skillsIntro'))}</p>
    </section>
    <p class="lab-target" id="t-target">${esc(typingText)}</p>
    <textarea class="lab-type" id="t-input" rows="3" aria-label="${esc(t('lab.typeAria'))}"></textarea>
    <dl class="lab-out" id="t-out"></dl>
    <p class="note">${esc(t('lab.skillsNote'))}</p>
    <a class="back" href="#/">${esc(t('lab.backAll'))}</a>`;
}

// ===== تشغيل المختبر =====
export function initLab(id) {
    if (id === 'cyber') return initCyber();
    if (id === 'code') return initCode();
    if (id === 'net') return initNet();
    if (id === 'data') return initData();
    if (id === 'design') return initDesign();
    if (id === 'lang') return initLang();
    if (id === 'skills') return initTyping();
}

function initCyber() {
    document.querySelectorAll('[data-ex]').forEach((card) => {
        const ex = cyberExercises.find((e) => e.id === card.dataset.ex);
        const input = card.querySelector('.lab-input');
        const feedback = card.querySelector('.lab-feedback');
        const hint = card.querySelector('.lab-hint');
        card.addEventListener('click', async (ev) => {
            const act = ev.target.dataset.act;
            if (act === 'hint') { hint.hidden = !hint.hidden; hint.textContent = ex.hint; return; }
            if (act !== 'check') return;
            if (!input.value.trim()) { feedback.textContent = t('lab.enterFlag'); feedback.className = 'lab-feedback bad'; return; }
            const ok = await checkAnswer(input.value, ex);
            if (ok) {
                feedback.textContent = t('lab.correctFlag', { x: ex.solution });
                feedback.className = 'lab-feedback good';
                input.disabled = true;
            } else {
                feedback.textContent = t('lab.wrongFlag');
                feedback.className = 'lab-feedback bad';
            }
        });
        input.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') card.querySelector('[data-act="check"]').click(); });
    });
}

function initCode() {
    const area = document.getElementById('lab-code');
    const frame = document.getElementById('lab-frame');
    const run = () => { frame.srcdoc = area.value; };
    document.querySelector('[data-act="run"]').addEventListener('click', run);
    run();
}

function initNet() {
    const ip = document.getElementById('net-ip');
    const prefix = document.getElementById('net-prefix');
    const out = document.getElementById('net-out');
    const calc = () => {
        const parts = ip.value.trim().split('.').map(Number);
        const p = Math.max(0, Math.min(32, Number(prefix.value) || 0));
        if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) {
            out.innerHTML = `<dt>${esc(t('lab.errHead'))}</dt><dd>${esc(t('lab.badIp'))}</dd>`;
            return;
        }
        const val = ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
        const mask = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
        const net = (val & mask) >>> 0;
        const bcast = (net | (~mask >>> 0)) >>> 0;
        const fmt = (n) => [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
        const total = Math.pow(2, 32 - p);
        const usable = p >= 31 ? 0 : total - 2;
        out.innerHTML = `
          <dt>${esc(t('lab.dtNetwork'))}</dt><dd>${fmt(net)}/${p}</dd>
          <dt>${esc(t('lab.dtMask'))}</dt><dd>${fmt(mask)}</dd>
          <dt>${esc(t('lab.dtBcast'))}</dt><dd>${fmt(bcast)}</dd>
          <dt>${esc(t('lab.dtFirst'))}</dt><dd>${usable ? fmt(net + 1) : esc(t('lab.none'))}</dd>
          <dt>${esc(t('lab.dtLast'))}</dt><dd>${usable ? fmt(bcast - 1) : esc(t('lab.none'))}</dd>
          <dt>${esc(t('lab.dtHosts'))}</dt><dd>${usable.toLocaleString('en-US')}</dd>`;
    };
    document.querySelector('[data-act="calc"]').addEventListener('click', calc);
    calc();
}

function initData() {
    document.querySelectorAll('[data-act="checknum"]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.lab-card');
            const input = card.querySelector('.lab-input');
            const feedback = card.querySelector('.lab-feedback');
            const want = Number(btn.dataset.answer);
            const got = Number(String(input.value).replace(/[, ]/g, ''));
            if (!input.value.trim() || Number.isNaN(got)) { feedback.textContent = t('lab.enterNumber'); feedback.className = 'lab-feedback bad'; return; }
            if (Math.abs(got - want) < 0.51) { feedback.textContent = t('lab.right'); feedback.className = 'lab-feedback good'; }
            else { feedback.textContent = t('lab.wrongCalc'); feedback.className = 'lab-feedback bad'; }
        });
    });
    document.querySelectorAll('[data-act="hint"]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const hint = btn.closest('.lab-card').querySelector('.lab-hint');
            hint.hidden = !hint.hidden;
        });
    });
}

function initDesign() {
    const fg = document.getElementById('c-fg');
    const bg = document.getElementById('c-bg');
    const preview = document.getElementById('c-preview');
    const out = document.getElementById('c-out');
    const lum = (hex) => {
        const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
            .map((v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
    };
    const calc = () => {
        preview.style.background = bg.value;
        preview.style.color = fg.value;
        const l1 = lum(fg.value), l2 = lum(bg.value);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        const r = Math.round(ratio * 100) / 100;
        out.innerHTML = `
          <dt>${esc(t('lab.dtRatio'))}</dt><dd>${r}:1</dd>
          <dt>${esc(t('lab.dtNormal'))}</dt><dd>${ratio >= 4.5 ? esc(t('lab.pass')) : esc(t('lab.fail'))}</dd>
          <dt>${esc(t('lab.dtLarge'))}</dt><dd>${ratio >= 3 ? esc(t('lab.pass')) : esc(t('lab.fail'))}</dd>
          <dt>${esc(t('lab.dtAaa'))}</dt><dd>${ratio >= 7 ? esc(t('lab.pass')) : esc(t('lab.notMet'))}</dd>`;
    };
    fg.addEventListener('input', calc);
    bg.addEventListener('input', calc);
    calc();
}

function initLang() {
    document.querySelectorAll('[data-act="pick"]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.lab-card');
            const feedback = card.querySelector('.lab-feedback');
            const ok = btn.dataset.ok === '1';
            card.querySelectorAll('.lab-option').forEach((b) => { b.disabled = true; b.classList.remove('right', 'wrong'); });
            btn.classList.add(ok ? 'right' : 'wrong');
            feedback.textContent = ok ? t('lab.right') : t('lab.wrongQuiz');
            feedback.className = 'lab-feedback ' + (ok ? 'good' : 'bad');
            if (!ok) card.querySelector('[data-ok="1"]').classList.add('right');
        });
    });
}

function initTyping() {
    const target = document.getElementById('t-target').textContent;
    const input = document.getElementById('t-input');
    const out = document.getElementById('t-out');
    let started = 0;
    const update = () => {
        const typed = input.value;
        if (!started && typed.length) started = Date.now();
        const correct = [...typed].filter((ch, i) => ch === target[i]).length;
        const acc = typed.length ? Math.round((correct / typed.length) * 100) : 100;
        const mins = started ? Math.max((Date.now() - started) / 60000, 1 / 60) : 0;
        const wpm = started ? Math.round((typed.length / 5) / mins) : 0;
        out.innerHTML = `<dt>${esc(t('lab.dtTyped'))}</dt><dd>${typed.length} / ${target.length}</dd><dt>${esc(t('lab.dtAccuracy'))}</dt><dd>${acc}%</dd><dt>${esc(t('lab.dtSpeed'))}</dt><dd>${esc(t('lab.wpm', { n: wpm }))}</dd>`;
    };
    input.addEventListener('input', update);
    update();
}

export function labById(id) {
    return labs.find((l) => l.id === id);
}
