import { courses, sections, stagesOf } from './catalog.js?v=20261213235600';
import { labs, labById, renderLab, initLab } from './labs.js?v=20261213235600';
import { lessonContent, contentReady } from './content/index.js?v=20261213235600';
import { plans, planById, markets, marketOf, resolveMarket, currencies, payment, checkoutNote } from './store-plans.js?v=20261213235600';
import { countries, countryByCode } from './countries.js?v=20261213235600';
import { books, bookById, booksOfField, bundle } from './store-books.js?v=20261213235600';
import { series, seriesById, seriesOf, epSeconds, allEpisodes } from './series.js?v=20261213235600';
import { trackOf, findUnit, trackTotals, passMarkOf, levelName, loadTrack, loadBank, getBank, isLoaded, fieldMeta } from './tracks.js?v=20261213235600';
import { videoOf, isLive } from './videos.js?v=20261213235600';
import { verifyCode, codeLabel, normCode } from './certs.js?v=20261213235600';
import { checkLicense, normKey } from './license.js?v=20261213235600';
import { applyLang, setLang, lang, t, plural } from './i18n.js?v=20261213235600';
import { initAuth, restoreSession, signUp, signIn, signOutUser, resetPassword, resendVerify, syncProgress, user as currentUser, localProgress, progressSummary, pendingSync, loadProfile, saveCountry, idToken, accountClaims, redeemCode } from './auth.js?v=20261213235600';

// روابط وجهات الاتصال: عدّل هنا بس.
const siteLinks = {
    youtube: 'https://www.youtube.com/@GoldenUnionGroup',
    facebook: 'https://www.facebook.com/Hany.iskandr.official',
    phone: '01133149420',
    phoneHref: 'tel:+201133149420',
    whatsapp: [
        { label: '01133149420', href: 'https://wa.me/201133149420' },
        { label: '01110556800', href: 'https://wa.me/20110556800' }
    ]
};

const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bySection = (id) => courses.filter((c) => c.section === id);
const sectionTitle = (id) => (sections.find((s) => s.id === id) || {}).title || '';
const courseById = (id) => courses.find((c) => c.id === id);

// ---------- الحلقات ----------
const EP_WORD = {
    ar: { one: 'حلقة واحدة', two: 'حلقتين', few: '{n} حلقات', many: '{n} حلقة', other: '{n} حلقة' },
    en: { one: '{n} episode', other: '{n} episodes' },
    fr: { one: '{n} épisode', other: '{n} épisodes' },
    it: { one: '{n} episodio', other: '{n} episodi' }
};
const CHAP_WORD = {
    ar: { one: 'شابتر واحد', two: 'شابترين', few: '{n} شباتر', many: '{n} شابتر', other: '{n} شابتر' },
    en: { one: '{n} chapter', other: '{n} chapters' },
    fr: { one: '{n} chapitre', other: '{n} chapitres' },
    it: { one: '{n} capitolo', other: '{n} capitoli' }
};
const LEVEL_WORD = {
    ar: { one: 'مستوى واحد', two: 'مستويين', few: '{n} مستويات', many: '{n} مستوى', other: '{n} مستوى' },
    en: { one: '{n} level', other: '{n} levels' },
    fr: { one: '{n} niveau', other: '{n} niveaux' },
    it: { one: '{n} livello', other: '{n} livelli' }
};
const UNIT_WORD = {
    ar: { one: 'وحدة واحدة', two: 'وحدتين', few: '{n} وحدات', many: '{n} وحدة', other: '{n} وحدة' },
    en: { one: '{n} unit', other: '{n} units' },
    fr: { one: '{n} module', other: '{n} modules' },
    it: { one: '{n} modulo', other: '{n} moduli' }
};
const QUESTION_WORD = {
    ar: { one: 'سؤال واحد', two: 'سؤالين', few: '{n} أسئلة', many: '{n} سؤال', other: '{n} سؤال' },
    en: { one: '{n} question', other: '{n} questions' },
    fr: { one: '{n} question', other: '{n} questions' },
    it: { one: '{n} domanda', other: '{n} domande' }
};
const fmtDur = (sec) => {
    const h = Math.floor(sec / 3600);
    const m = Math.round((sec % 3600) / 60);
    return h ? t('dur.hm', { h, m }) : t('dur.m', { m });
};
const secOf = (t) => {
    const p = String(t).split(':').map(Number);
    return p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p[0] * 60 + p[1];
};
function fieldOpen(section) {
    const p = planState();
    if (!p) return false;
    if (p.tier === 'starter') return p.field === section;
    return true;
}
const epFree = (ep) => ep.n === 1;
const epOpen = (s, ep) => epFree(ep) || fieldOpen(s.section);
const epVideo = (s, ep) => videoOf(s.id, ep.n);
const epLive = (s, ep) => { const v = epVideo(s, ep); return !!(v && isLive(v)); };
const fmtMoment = (iso) => {
    const d = new Date(iso);
    return isNaN(d.getTime()) ? '' : d.toLocaleString('ar-EG', { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
};

// ---------- التخزين المحلي ----------
const store = {
    get(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) { return fallback; }
    },
    set(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* التخزين مقفول */ }
    },
    del(key) {
        try { localStorage.removeItem(key); } catch (e) { /* ignore */ }
    }
};

// ---------- البلد والعملة ----------
function detectCountry() {
    const saved = store.get('gu.country', null);
    if (saved && countryByCode(saved)) return saved;
    const lang = (navigator.language || 'ar-EG').toUpperCase();
    const region = lang.split('-')[1] || '';
    return countryByCode(region) ? region : 'EG';
}

const state = { country: detectCountry(), q: '', claims: null, profile: null };

// بلد الحساب هو المصدر الوحيد دلوقتي. وقت الدفع بيتحول لبلد وسيلة الدفع،
// والقرار كله في resolveMarket مش متفرق على الصفحات.
const accountCountry = () => (state.accountCountry || null);
const market = () => markets[resolveMarket({ accountCountry: accountCountry() })];
const currency = () => market().currency;

// علامة العملة بتتبع لغة الصفحة: عربي بياخد الرمز العربي، وباقي اللغات كود ISO.
const curShort = (code = currency()) => {
    const k = 'curShort.' + code;
    const v = t(k);
    return v === k ? (currencies[code] || currencies.USD).short : v;
};

function fmt(amount, cur = currency()) {
    const c = currencies[cur] || currencies.USD;
    // من غير أصفار زيادة: 4.5 د.ك تفضل 4.5، و199 تفضل 199.
    const n = Number(amount).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: Math.max(2, c.decimals) });
    const label = curShort(cur);
    return c.before ? `${label}${n}` : `${n} ${label}`;
}

// الأسعار ظاهرة جوّه التطبيق بس. البوابة بتمنع أي حد من غير حساب ومن غير بلد،
// ومفيش مقارنة ولا مبدّل عملة: كل حساب بيشوف سوقه هو بس.
const PRICES_HIDDEN = false;
const pricesHidden = () => PRICES_HIDDEN;

// الدروس المدفوعة اللي فيديوها على السيرفر بتاعنا مش على يوتيوب.
// المفتاح هنا لازم يطابق اللي في الدالة، واللي مش مذكور بيفضل زي ما هو.
// مفيش انتظار مفتوح: أي خطوة شبكة في البوابة ليها سقف زمني، وبعدها رسالة وزر يشتغل تاني.
const withTimeout = (p, ms) => Promise.race([
    p,
    new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))
]);
const isTimeout = (e) => String((e && e.message) || '').indexOf('timeout') === 0;

const PREMIUM_LESSONS = { 'w-web:1': 'WEB-PREM-L1-U2-01' };
const LESSON_FN = 'https://hczivoldoudojeybnnxr.supabase.co/functions/v1/lesson-url';
const premiumKeyFor = (courseId, index) => PREMIUM_LESSONS[`${courseId}:${index}`] || null;

function priceLine(amount) {
    if (PRICES_HIDDEN) return `<span class="price">—</span>`;
    return `<span class="price">${esc(fmt(amount))}</span>`;
}

const planPrice = (t) => market().plans[t.priceKey];
const bookPrice = (b) => market().books[b.priceClass];
const bundlePrice = () => market().bundle;

const curLabel = () => { const code = currency(); const k = 'cur.' + code; const v = t(k); return v === k ? currencies[code].name : v; };

function countryLabel() {
    const c = countryByCode(state.country);
    if (!c) return market().name;
    return lang() === 'ar' ? c.ar : (c.en || c.ar);
}

// شريط البلد والعملة متشال من الواجهة: البلد بييجي من الحساب، ومفيش مقارنة أسعار.
function countryBar() {
    return '';
}

function countryListHtml() {
    const q = state.q.trim();
    const list = countries.filter((c) => !q
        || c.ar.includes(q)
        || c.en.toLowerCase().includes(q.toLowerCase())
        || c.c.toLowerCase() === q.toLowerCase());
    const shown = list.slice(0, 60);
    return shown.map((c) => `<li><button type="button" class="countryrow${c.c === state.country ? ' on' : ''}" data-country="${c.c}"><span class="cname">${esc(c.ar)}</span><span class="cen">${esc(c.en)}</span></button></li>`).join('')
        + (list.length > shown.length ? `<li class="countrymore">${esc(t('country.more', { n: list.length }))}</li>` : '')
        + (list.length === 0 ? `<li class="countrymore">${esc(t('country.none'))}</li>` : '');
}

function countryPage() {
    return `
  <section class="head">
    <h1>${esc(t('country.title'))}</h1>
    <p class="fact">${esc(countryLabel())} · ${esc(curLabel())}</p>
    <p class="intro">${esc(t('country.intro'))}</p>
  </section>
  <div class="searchrow">
    <input type="search" id="countrySearch" placeholder="${esc(t('country.searchPh'))}" value="${esc(state.q)}" autocomplete="off" dir="auto">
  </div>
  <ul class="countrylist">${countryListHtml()}</ul>
  <p class="note">${esc(t('country.listNote'))}</p>
  <a class="back" href="#/">${esc(t('common.back'))}</a>`;
}

// ---------- الاشتراك والتفعيل ----------
// التفعيل بقى على السيرفر بس: الحساب بياخد premium_until كـ claim، ومفيش كود
// بيتولّد ولا بيتحقق منه في المتصفح.
function claimPlan() {
    const c = state.claims || null;
    if (!c) return null;
    const until = Number(c.premium_until || 0);
    if (!until || until * 1000 < Date.now()) return null;
    const field = String(c.plan_field || 'ALL');
    return { tier: String(c.plan_tier || 'pro'), field: field === 'ALL' ? 'ALL' : field.toLowerCase(), until: new Date(until * 1000).toISOString() };
}

// الصلاحية بتيجي من مطالبات الحساب أو من ملف الحساب نفسه (كود اتحقق منه على السيرفر).
function profilePlan() {
    const prof = state.profile || null;
    if (!prof || !prof.premium_until) return null;
    const raw = prof.premium_until;
    const ms = raw && typeof raw.toDate === 'function' ? raw.toDate().getTime() : new Date(raw).getTime();
    if (!ms || isNaN(ms) || ms < Date.now()) return null;
    return { tier: 'complete', field: 'ALL', until: new Date(ms).toISOString() };
}

function planState() {
    return claimPlan() || profilePlan();
}

function planLabel(p) {
    const base = (planById(p.tier) || {}).name || p.tier;
    if (p.tier === 'starter' && p.field && p.field !== 'ALL') return `${base} · ${sectionTitle(p.field)}`;
    return base;
}

// ---------- التفعيل بكود الشراء ----------
// المنتج الواحد في المتجر بيفتح باقة واحدة. لما يبقى فيه أكتر من منتج، الدالة
// لازم ترجّع product_id عشان نعرف كل كود بيفتح إيه.
const LICENSED_PLAN = { tier: 'pro', field: 'ALL' };
const LICENSE_MONTHS = 12;

let licPending = null;
const licStored = () => store.get('gu.lic', null);
const revokeInfo = () => store.get('gu.revoke', null);
const maskKey = (k) => (k ? `${String(k).slice(0, 2)}••••${String(k).slice(-4)}` : '');
function planUntil(stored) {
    const now = new Date();
    if (stored && stored.until && new Date(stored.until) > now) return stored.until;
    const d = new Date(now);
    d.setMonth(d.getMonth() + LICENSE_MONTHS);
    return d.toISOString();
}

function lockFromLicense(key, reason) {
    store.del('gu.plan');
    store.set('gu.revoke', { reason, at: new Date().toISOString(), key: maskKey(key) });
}

// بتحفظ نتيجة المراجعة. مفيش قفل غير لما الدالة تقول صراحة إن الكود ملغي.
// الشبكة أو خطأ من الدالة = الاشتراك اللي على الجهاز بيفضل شغال.
function applyLicense(key, res) {
    if (res.state === 'valid') {
        const prev = licStored();
        const plan = { tier: LICENSED_PLAN.tier, field: LICENSED_PLAN.field, until: planUntil(prev && prev.plan) };
        store.set('gu.plan', plan);
        store.set('gu.lic', { key, plan, activatedAt: (prev && prev.activatedAt) || new Date().toISOString(), verifiedAt: new Date().toISOString() });
        store.del('gu.revoke');
        return res.state;
    }
    if (res.state === 'refunded' || res.state === 'chargeback' || res.state === 'disabled') {
        lockFromLicense(key, res.state);
        return res.state;
    }
    // كود غلط: بنقفل بس لو كان على الجهاز كود متسجل قبل كده (يعني الكود اتمسح من المتجر).
    if (res.state === 'invalid' && licStored()) { lockFromLicense(key, 'invalid'); return res.state; }
    return res.state;
}

// إعادة الفحص كل ما التطبيق يتفتح، لو في كود محفوظ.
function initLicense() {
    const lic = licStored();
    if (!lic || !lic.key) return;
    const before = JSON.stringify(store.get('gu.plan', null));
    checkLicense(lic.key).then((res) => {
        applyLicense(lic.key, res);
        if (JSON.stringify(store.get('gu.plan', null)) !== before) render();
    }).catch(() => {});
}

function unlocked(course, index) {
    const lesson = course.lessons[index];
    if (!lesson) return false;
    if (lesson.free) return true;
    const p = planState();
    if (!p) return false;
    if (p.tier === 'starter') return p.field === course.section;
    return true;
}

// ---------- التقدم ----------
const doneOf = (courseId) => store.get(`gu.done.${courseId}`, []);
function toggleDone(courseId, index) {
    const list = doneOf(courseId);
    const next = list.includes(index) ? list.filter((i) => i !== index) : list.concat(index);
    store.set(`gu.done.${courseId}`, next);
    return next;
}

// ---------- أدوات عرض ----------
// تاريخ بلغة الواجهة الحالية.
function localeOf() {
    const code = lang();
    if (code === 'en') return 'en-GB';
    if (code === 'fr') return 'fr-FR';
    if (code === 'it') return 'it-IT';
    return 'ar-EG';
}

// سبب قفل الاشتراك، من مفاتيح الترجمة.
function lockReason(reason) {
    const key = `lock.${String(reason || 'invalid')}`;
    const txt = t(key);
    return txt === key ? t('lock.invalid') : txt;
}

// العدّ بيتفوض لـ plural اللي بيعرف قواعد كل لغة، والأشكال نفسها لكل لغة.
function count(n, forms) {
    return plural(n, forms);
}
const COURSE_WORD = {
    ar: { one: 'كورس واحد', two: 'كورسين', few: '{n} كورسات', many: '{n} كورس', other: '{n} كورس' },
    en: { one: '{n} course', other: '{n} courses' },
    fr: { one: '{n} cours', other: '{n} cours' },
    it: { one: '{n} corso', other: '{n} corsi' }
};
const FIELD_WORD = {
    ar: { one: 'مجال واحد', two: 'مجالين', few: '{n} مجالات', many: '{n} مجال', other: '{n} مجال' },
    en: { one: '{n} field', other: '{n} fields' },
    fr: { one: '{n} domaine', other: '{n} domaines' },
    it: { one: '{n} settore', other: '{n} settori' }
};
const LESSON_WORD = {
    ar: { one: 'درس واحد', two: 'درسين', few: '{n} دروس', many: '{n} درس', other: '{n} درس' },
    en: { one: '{n} lesson', other: '{n} lessons' },
    fr: { one: '{n} leçon', other: '{n} leçons' },
    it: { one: '{n} lezione', other: '{n} lezioni' }
};
const ORDER_WORD = {
    ar: { one: 'طلب واحد', two: 'طلبين', few: '{n} طلبات', many: '{n} طلب', other: '{n} طلب' },
    en: { one: '{n} order', other: '{n} orders' },
    fr: { one: '{n} commande', other: '{n} commandes' },
    it: { one: '{n} ordine', other: '{n} ordini' }
};
const BOOK_WORD = {
    ar: { one: 'كتاب واحد', two: 'كتابين', few: '{n} كتب', many: '{n} كتاب', other: '{n} كتاب' },
    en: { one: '{n} book', other: '{n} books' },
    fr: { one: '{n} livre', other: '{n} livres' },
    it: { one: '{n} libro', other: '{n} libri' }
};

function planBanner(kind) {
    const p = planState();
    const rev = revokeInfo();
    if (!p && rev) {
        return `<div class="banner bad"><span>${esc(t('plan.revoked', { reason: lockReason(rev.reason) }))}</span><a class="inline" href="#/unlock">${esc(t('plan.retryCode'))}</a></div>`;
    }
    if (kind === 'track' && !p) {
        return `<div class="banner"><span>${esc(t('plan.trackLocked'))}</span><a class="inline" href="#/subscribe">${esc(t('plan.seePlans'))}</a></div>`;
    }
    const pending = store.get('gu.orders', []).filter((o) => o.status === 'pending');
    if (!p && pending.length) {
        return `<div class="banner"><span>${esc(t('plan.pending', { id: pending[pending.length - 1].id }))}</span><a class="inline" href="#/orders">${esc(t('plan.orderDetails'))}</a></div>`;
    }
    if (!p) {
        return `<div class="banner"><span>${esc(t('plan.freeFirst'))}</span><a class="inline" href="#/subscribe">${esc(t('plan.seePlans'))}</a></div>`;
    }
    return `<div class="banner on"><span>${esc(t('plan.active', { plan: planLabel(p), date: new Date(p.until).toLocaleDateString(localeOf()) }))}</span><a class="inline" href="#/subscribe">${esc(t('plan.manage'))}</a></div>`;
}

// ---------- الصفحات ----------
function home() {
    const eps = allEpisodes();
    const live = sections.filter((s) => seriesOf(s.id).length || bySection(s.id).some((c) => contentReady.includes(c.id)));
    const rest = sections.filter((s) => !live.includes(s));
    return `
  <section class="head">
    <h1>${esc(t('app.title'))}</h1>
    <p class="fact">${count(series.length, COURSE_WORD)} · ${count(eps, EP_WORD)} · ${count(books.length, BOOK_WORD)} ${esc(t('home.inLibrary'))}</p>
    <p class="intro">${esc(t('home.intro'))}</p>
  </section>
  ${planBanner()}
  <section class="block">
    <h2>${esc(t('home.startH'))}</h2>
    <p class="para">${esc(t('home.startP', { courses: count(series.length, COURSE_WORD), episodes: count(eps, EP_WORD) }))}</p>
    <div class="actions">
      <a class="btn primary" href="#/s/dev">${esc(t('home.startDev'))}</a>
      <a class="btn" href="#/store">${esc(t('home.startBooks'))}</a>
    </div>
  </section>
  <section class="block">
    <h2>${esc(t('home.tracksH'))}</h2>
    <div class="grid">
      <a class="card" href="#/tracks">
        <span class="card-head"><span class="card-title">${esc(t('home.fullTrack'))}</span><span class="card-count">${esc(t('home.paid'))}</span></span>
        <span class="card-blurb">${esc(t('home.fullTrackBlurb'))}</span>
      </a>
      <a class="card" href="#/s/dev">
        <span class="card-head"><span class="card-title">${esc(t('home.freeTrack'))}</span><span class="card-count">${count(eps, EP_WORD)}</span></span>
        <span class="card-blurb">${esc(t('home.freeBlurb'))}</span>
      </a>
    </div>
  </section>
  <section class="block">
    <h2>${esc(t('home.fieldsH'))}</h2>
    <div class="grid">
      ${live.map((s) => {
        const list = seriesOf(s.id);
        const written = bySection(s.id).filter((c) => contentReady.includes(c.id));
        const n = list.reduce((k, x) => k + x.episodes.length, 0);
        return `<a class="card" href="#/s/${s.id}">
          <span class="card-head"><span class="card-title">${esc(s.title)}</span><span class="card-count">${count(list.length || written.length, COURSE_WORD)}</span></span>
          <span class="card-blurb">${esc(s.blurb)}</span>
          ${n ? `<span class="tag ready">${esc(t('home.readyCount', { episodes: count(n, EP_WORD) }))}</span>` : `<span class="tag ready">${esc(t('home.writtenTag'))}</span>`}
        </a>`;
      }).join('')}
    </div>
    ${lang() !== 'ar' ? `<p class="note">${esc(t('content.arabicNote'))}</p>` : ''}
    <p class="note">${esc(t('home.fieldsNote', { fields: rest.map((s) => s.title).join(' · ') }))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('home.subH'))}</h2>
    <div class="tiers-mini">
      ${plans.map((p) => `<a class="tier-mini" href="#/subscribe"><b>${esc(p.name)}</b><span>${priceLine(planPrice(p))} / ${esc(periodLabel(p.period))}</span></a>`).join('')}
    </div>
  </section>
  <section class="block">
    <h2>${esc(t('home.labsH'))}</h2>
    <ul class="bullets">${labs.map((l) => `<li><a class="inline" href="#/lab/${l.id}">${esc(l.title)}</a> · ${esc(l.summary)}</li>`).join('')}</ul>
    <p class="note">${esc(t('home.labsNote'))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('home.howH'))}</h2>
    <ol class="steps">
      <li>${esc(t('home.how1'))}</li>
      <li>${esc(t('home.how2'))}</li>
      <li>${esc(t('home.how3'))}</li>
      <li>${esc(t('home.how4'))}</li>
    </ol>
  </section>
  <section class="block">
    <h2>${esc(t('home.devH'))}</h2>
    <p class="para">${esc(t('home.devBefore'))} <a class="inline" href="#/developer">${esc(t('dev.nameShort'))}</a>${esc(t('home.devAfter'))}</p>
  </section>`;
}

function sectionPage(id) {
    const section = sections.find((s) => s.id === id);
    if (!section) return notFound();
    const list = bySection(id);
    const fieldBooks = booksOfField(id);
    return `
  <section class="head">
    <h1>${esc(section.title)}</h1>
    <p class="fact">${count(seriesOf(id).length + list.filter((c) => contentReady.includes(c.id)).length, COURSE_WORD)}${fieldBooks.length ? ` · ${count(fieldBooks.length, BOOK_WORD)}` : ''}</p>
    <p class="intro">${esc(section.blurb)}</p>
  </section>
  ${seriesOf(id).length ? `<section class="block">
    <h2>${esc(t('section.courses'))}</h2>
    ${lang() !== 'ar' ? `<p class="note">${esc(t('content.arabicNote'))}</p>` : ''}
    <div class="list">
      ${seriesOf(id).map((s) => `<a class="course" href="#/c/${s.id}">
        <span class="course-title">${esc(s.title)}</span>
        <span class="course-meta"><span class="tag">${count(s.episodes.length, EP_WORD)}</span><span>${esc(fmtDur(epSeconds(s)))}</span><span class="tag free">${esc(t('section.firstFree'))}</span></span>
        <span class="course-summary">${esc(s.blurb)}</span>
      </a>`).join('')}
    </div>
  </section>` : ''}
  ${list.some((c) => contentReady.includes(c.id)) ? `<section class="block">
    <h2>${esc(t('section.written'))}</h2>
    <div class="list">
      ${list.filter((c) => contentReady.includes(c.id)).map((c) => `<a class="course" href="#/c/${c.id}">
        <span class="course-title">${esc(c.title)}</span>
        <span class="course-meta"><span class="tag">${esc(c.level)}</span><span>${count(c.lessons.length, LESSON_WORD)}</span><span class="tag ready">${esc(t('section.fullExplain'))}</span><span class="tag free">${esc(t('section.freeLesson'))}</span></span>
        <span class="course-summary">${esc(c.summary)}</span>
      </a>`).join('')}
    </div>
  </section>` : ''}
  ${labs.filter((l) => l.section === id).map((l) => `<a class="lab-entry" href="#/lab/${l.id}"><strong>${esc(l.title)}</strong><span>${esc(l.summary)}</span></a>`).join('')}
  ${trackOf(id) ? `<section class="block">
    <h2>${esc(t('home.fullTrack'))}</h2>
    ${(() => {
      const tr = trackOf(id);
      const tot = trackTotals(tr);
      return `<a class="course" href="#/t/${id}">
        <span class="course-title">${esc(tr.title)}</span>
        <span class="course-meta"><span class="tag">${count(tr.levels.length, LEVEL_WORD)}</span><span>${count(tot.units, UNIT_WORD)}</span>${tot.ready ? `<span class="tag ready">${esc(t('section.running'))}</span>` : `<span class="tag soon">${esc(t('section.inProduction'))}</span>`}</span>
        <span class="course-summary">${esc(t('section.trackSummary'))}</span>
      </a>`;
    })()}
  </section>` : ''}
  ${fieldBooks.length ? `<section class="block">
    <h2>${esc(t('section.fieldBooks'))}</h2>
    <div class="bookgrid">${fieldBooks.map(bookCard).join('')}</div>
    <a class="back" href="#/store">${esc(t('section.allBooks'))}</a>
  </section>` : ''}
  <a class="back" href="#/">${esc(t('section.allFields'))}</a>`;
}

function bookCard(b) {
    return `<a class="bookcard" href="#/book/${b.id}">
      <span class="cover tone-${esc(b.tone)}"><span class="cover-field">${esc(sectionTitle(b.field))}</span><span class="cover-title">${esc(b.title)}</span><span class="cover-mark">GU</span></span>
      <span class="bookcard-body">
        <span class="bookcard-title">${esc(b.title)}</span>
        <span class="bookcard-meta">${esc(t('book.pages', { n: b.pages }))}</span>
        ${priceLine(bookPrice(b))}
      </span>
    </a>`;
}

function coursePage(id) {
    const course = courseById(id);
    if (!course) return notFound();
    const content = lessonContent[course.id];
    const done = doneOf(course.id);
    const free = course.lessons.filter((l) => l.free).length;
    const openCount = course.lessons.filter((l, i) => unlocked(course, i)).length;
    return `
  <section class="head">
    <h1>${esc(course.title)}</h1>
    <p class="fact">${count(course.lessons.length, LESSON_WORD)}${content ? ` · ${esc(t('section.fullExplain'))}` : ` · ${esc(t('course.planShort'))}`}</p>
    <p class="intro">${esc(course.summary)}</p>
  </section>
  ${planBanner()}
  <section class="block">
    <h2>${esc(t('course.details'))}</h2>
    <dl class="facts">
      <div><dt>${esc(t('course.field'))}</dt><dd>${esc(sectionTitle(course.section))}</dd></div>
      <div><dt>${esc(t('course.level'))}</dt><dd>${esc(course.level)}</dd></div>
      <div><dt>${esc(t('course.openLessons'))}</dt><dd>${esc(t('course.ofTotal', { a: openCount, b: course.lessons.length }))}</dd></div>
      <div><dt>${esc(t('course.doneLabel'))}</dt><dd>${esc(t('course.ofTotal', { a: done.length, b: course.lessons.length }))}</dd></div>
      <div><dt>${esc(t('course.language'))}</dt><dd>${esc(t('course.arabic'))}</dd></div>
    </dl>
  </section>
  <section class="block">
    <h2>${esc(t('course.learn'))}</h2>
    <ul class="bullets">${course.learn.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  </section>
  <section class="block">
    <h2>${esc(t('course.plan'))}</h2>
    ${stagesOf(course).map((stage) => `
      <div class="stage">
        <p class="stage-label">${esc(stage)}</p>
        <ul class="lessons">
          ${course.lessons.map((l, i) => l.stage !== stage ? '' : (unlocked(course, i)
            ? `<li><a class="lesson" href="#/c/${course.id}/l/${i}"><span class="num">${i + 1}</span><span class="ltitle">${esc(l.title)}</span>${done.includes(i) ? `<span class="tag ready">${esc(t('course.done'))}</span>` : ''}${l.free ? `<span class="tag free">${esc(t('course.free'))}</span>` : `<span class="tag">${esc(t('course.open'))}</span>`}</a></li>`
            : `<li><a class="lesson locked" href="#/c/${course.id}/l/${i}"><span class="num">${i + 1}</span><span class="ltitle">${esc(l.title)}</span><span class="tag">${esc(t('course.bySub'))}</span></a></li>`)).join('')}
        </ul>
      </div>`).join('')}
    <p class="note">${free ? `${esc(t('course.noteFree'))} ` : ''}${content ? esc(t('course.noteContent')) : esc(t('course.noteSoon'))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('course.next'))}</h2>
    <div class="actions">
      ${unlocked(course, 0) ? `<a class="btn primary" href="#/c/${course.id}/l/0">${esc(t('course.startFirst'))}</a>` : ''}
      <a class="btn" href="#/subscribe">${planState() ? esc(t('course.plansActivate')) : esc(t('course.subscribeOpen'))}</a>
    </div>
  </section>
  <a class="back" href="#/s/${course.section}">${esc(t('course.backToSection', { field: sectionTitle(course.section) }))}</a>`;
}

function lessonPage(courseId, index) {
    const course = courseById(courseId);
    if (!course) return notFound();
    const lesson = course.lessons[index];
    if (!lesson) return notFound();
    const content = (lessonContent[course.id] || { lessons: [] }).lessons[index];
    const open = unlocked(course, index);
    const pk = premiumKeyFor(course.id, index);
    const premiumPlayer = pk
        ? `<div class="player" id="player" data-premium="${esc(pk)}"><button class="player-poster" type="button" data-premium-play><span class="pp-play">▶</span><span class="pp-label">${esc(t('lesson.play'))}</span><span class="pp-meta">${esc((content && content.minutes) ? t('dur.m', { m: content.minutes }) : '')}</span></button></div>`
        : '';
    const done = doneOf(course.id).includes(index);
    const meta = `${esc(t('lesson.of', { i: index + 1, n: course.lessons.length }))}${lesson.stage ? ` · ${esc(lesson.stage)}` : ''}${content && content.minutes ? ` · ${t('dur.m', { m: content.minutes })}` : ''}${lesson.free ? esc(t('meta.free')) : open ? esc(t('meta.openSub')) : ''}`;

    if (!open) {
        return `
  <section class="head"><h1>${esc(lesson.title)}</h1><p class="fact">${meta}</p></section>
  <div class="lockbox">
    <p class="lock-title">${esc(t('lesson.lockedTitle'))}</p>
    <p class="para">${esc(t('lesson.lockedBody2'))}</p>
    <div class="actions">
      <a class="btn primary" href="#/subscribe">${esc(t('common.seePlans'))}</a>
      <a class="btn" href="#/unlock">${esc(t('common.haveCode'))}</a>
      <a class="btn" href="#/c/${course.id}/l/0">${esc(t('lesson.openFree'))}</a>
    </div>
  </div>
  <a class="back" href="#/c/${course.id}">${esc(course.title)}</a>`;
    }

    if (!content) {
        const ts = lesson.teaser || { intro: '', points: [], note: '' };
        return `
  <section class="head">
    <h1>${esc(lesson.title)}</h1>
    <p class="fact">${meta}</p>
    ${ts.intro ? `<p class="intro">${esc(ts.intro)}</p>` : ''}
  </section>
  <section class="block">
    <h2>${esc(t('lesson.learnHere'))}</h2>
    <ul class="bullets">${ts.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </section>
  <div class="note">${esc(t('lesson.teaserNote'))}</div>
  <a class="back" href="#/c/${course.id}">${esc(course.title)}</a>`;
    }

    const blocks = content.blocks.map((b) => `
      <div class="lesson-block">
        <h2>${esc(b.h)}</h2>
        ${(b.p || []).map((p) => `<p class="para">${esc(p)}</p>`).join('')}
        ${b.list ? `<ul class="bullets">${b.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}
        ${b.code ? `<div class="codebox"><pre dir="ltr"><code dir="ltr">${esc(b.code)}</code></pre><button type="button" class="copy" data-copy>${esc(t('common.copy'))}</button></div>` : ''}
        ${b.note ? `<p class="note">${esc(b.note)}</p>` : ''}
      </div>`).join('');

    const quiz = (content.quiz || []).map((q, qi) => `
      <div class="quiz" data-qi="${qi}">
        <p class="quiz-q">${esc(q.q)}</p>
        <div class="opts">
          ${q.o.map((o, oi) => `<button type="button" class="opt" data-q="${qi}" data-o="${oi}" data-a="${q.a}">${esc(o)}</button>`).join('')}
        </div>
        <p class="why" hidden>${esc(q.why)}</p>
      </div>`).join('');

    const prev = index > 0 ? `<a class="btn" href="#/c/${course.id}/l/${index - 1}">${esc(t('lesson.prev'))}</a>` : '';
    const next = index + 1 < course.lessons.length
        ? (unlocked(course, index + 1) ? `<a class="btn primary" href="#/c/${course.id}/l/${index + 1}">${esc(t('lesson.nextBtn'))}</a>` : `<a class="btn primary" href="#/subscribe">${esc(t('lesson.openRest'))}</a>`)
        : '';

    return `
  <section class="head">
    <h1>${esc(lesson.title)}</h1>
    <p class="fact">${meta}</p>
  </section>
  ${premiumPlayer}
  <section class="block">
    <h2>${esc(t('lesson.learnHere'))}</h2>
    <ul class="bullets">${content.objectives.map((o) => `<li>${esc(o)}</li>`).join('')}</ul>
  </section>
  ${blocks}
  ${content.practice ? `<div class="practice">
    <h2>${esc(t('lesson.practice'))}</h2>
    <p class="para">${esc(content.practice.task)}</p>
    ${content.practice.steps ? `<ol class="steps">${content.practice.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
    <details><summary>${esc(t('lesson.showSolution'))}</summary><div class="codebox"><pre dir="ltr"><code dir="ltr">${esc(content.practice.solution || '')}</code></pre><button type="button" class="copy" data-copy>${esc(t('common.copy'))}</button></div></details>
  </div>` : ''}
  ${quiz ? `<section class="block"><h2>${esc(t('lesson.quiz'))}</h2>${quiz}</section>` : ''}
  ${content.recap ? `<div class="recap"><h2>${esc(t('lesson.recap'))}</h2><ul class="bullets">${content.recap.map((r) => `<li>${esc(r)}</li>`).join('')}</ul></div>` : ''}
  <section class="block">
    <div class="actions">
      <button type="button" class="btn ${done ? '' : 'primary'}" data-done="${course.id}:${index}">${done ? esc(t('lesson.doneUndo')) : esc(t('lesson.doneMark'))}</button>
      ${prev}
      ${next}
    </div>
  </section>
  <a class="back" href="#/c/${course.id}">${esc(course.title)}</a>`;
}

function storePage() {
    const grouped = sections.map((s) => ({ s, list: booksOfField(s.id) })).filter((g) => g.list.length);
    return `
  <section class="head">
    <h1>${esc(t('store.title'))}</h1>
    <p class="fact">${count(books.length, BOOK_WORD)} · PDF · ${esc(t('course.arabic'))}</p>
    <p class="intro">${esc(t('store.intro'))}</p>
  </section>
  ${countryBar()}
  <section class="block">
    <h2>${esc(t('store.fullLibrary'))}</h2>
    <div class="bundlbox">
      <div>
        <p class="bundle-title">${esc(bundle.title)}</p>
        <p class="para">${esc(bundle.blurb)}</p>
        ${priceLine(bundlePrice())}
      </div>
      <a class="btn primary" href="#/checkout/b/${esc(bundle.id)}">${esc(t('store.orderLibrary'))}</a>
    </div>
  </section>
  ${grouped.map((g) => `
    <section class="block">
      <h2>${esc(g.s.title)}</h2>
      <div class="bookgrid">${g.list.map(bookCard).join('')}</div>
    </section>`).join('')}
  <p class="note">${esc(t('store.note', { country: countryLabel() }))}</p>`;
}

function bookPage(id) {
    const b = bookById(id);
    if (!b) return notFound();
    return `
  <section class="head">
    <h1>${esc(b.title)}</h1>
    <p class="fact">${esc(t('book.fact', { field: sectionTitle(b.field), pages: b.pages }))}</p>
  </section>
  <div class="bookhead">
    <span class="cover tone-${esc(b.tone)} big"><span class="cover-field">${esc(sectionTitle(b.field))}</span><span class="cover-title">${esc(b.title)}</span><span class="cover-mark">GU</span></span>
    <div class="bookinfo">
      <p class="para">${esc(b.blurb)}</p>
      ${priceLine(bookPrice(b))}
      <div class="actions"><a class="btn primary" href="#/checkout/b/${esc(b.id)}">${esc(t('book.order'))}</a></div>
    </div>
  </div>
  <section class="block">
    <h2>${esc(t('course.details'))}</h2>
    <dl class="facts">
      <div><dt>${esc(t('course.field'))}</dt><dd>${esc(sectionTitle(b.field))}</dd></div>
      <div><dt>${esc(t('book.pages'))}</dt><dd>${b.pages}</dd></div>
      <div><dt>${esc(t('book.format'))}</dt><dd>PDF</dd></div>
      <div><dt>${esc(t('course.language'))}</dt><dd>${esc(t('course.arabic'))}</dd></div>
      <div><dt>${esc(t('book.delivery'))}</dt><dd>${esc(t('book.deliveryValue'))}</dd></div>
    </dl>
  </section>
  <section class="block">
    <h2>${esc(t('book.howToBuy'))}</h2>
    <ol class="steps">
      <li>${esc(t('book.step1'))}</li>
      <li>${esc(t('book.step2'))}</li>
      <li>${esc(t('book.step3'))}</li>
      <li>${esc(t('book.step4'))}</li>
    </ol>
  </section>
  <a class="back" href="#/store">${esc(t('section.allBooks'))}</a>`;
}

function unlockPage() {
    const lic = licStored();
    const rev = revokeInfo();
    const p = planState();
    const waHref = `${siteLinks.whatsapp[0].href}?text=${encodeURIComponent(t('unlock.waText'))}`;
    return `
  <section class="head">
    <h1>${esc(t('common.haveCode'))}</h1>
    <p class="fact">${esc(t('unlock.fact'))}</p>
    <p class="intro">${esc(t('unlock.intro'))}</p>
  </section>
  ${p ? `<div class="planstate">
    <p class="planstate-title">${esc(t('unlock.activeTitle', { plan: planLabel(p) }))}</p>
    <p class="para">${esc(t('unlock.until', { date: new Date(p.until).toLocaleDateString(LOCALES[lang()] || 'ar-EG') }))}${lic && lic.key ? esc(t('unlock.codeIs', { key: maskKey(lic.key) })) : ''}.</p>
    <button type="button" class="btn" data-unplan>${esc(t('unlock.remove'))}</button>
  </div>` : ''}
  ${rev && !p ? `<div class="banner bad"><span>${esc(t('plan.lastTry', { reason: lockReason(rev.reason) }))}</span></div>` : ''}
  <form class="codeform" data-redeemform>
    <input type="text" name="code" placeholder="${esc(t('redeem.ph'))}" autocomplete="off" spellcheck="false" dir="ltr" maxlength="40">
    <button class="btn primary" type="submit">${esc(t('redeem.btn'))}</button>
  </form>
  <p class="code-result" hidden></p>
  <section class="block">
    <h2>${esc(t('unlock.trouble'))}</h2>
    <p class="para">${esc(t('unlock.troubleBody'))}</p>
    <div class="actions"><a class="btn" href="${waHref}">${esc(t('unlock.wa'))}</a><a class="btn" href="#/subscribe">${esc(t('unlock.plans'))}</a></div>
  </section>
  <p class="note">${esc(t('unlock.note'))}</p>
  <a class="back" href="#/subscribe">${esc(t('unlock.backPlans'))}</a>`;
}

const periodLabel = (p) => (String(p) === 'شهر' ? t('per.month') : String(p));

function plansPage() {
    const p = planState();
    return `
  <section class="head">
    <h1>${esc(t('plans.title'))}</h1>
    <p class="fact">${esc(t('plans.fact', { n: plans.length }))}</p>
    <p class="intro">${esc(t('plans.intro'))}</p>
  </section>
  ${countryBar()}
  <p class="note">${esc(t('plans.trackNote'))}</p>
  ${p ? `<div class="planstate">
    <p class="planstate-title">${esc(t('plans.current', { plan: planLabel(p) }))}</p>
    <p class="para">${esc(t('unlock.until', { date: new Date(p.until).toLocaleDateString(LOCALES[lang()] || 'ar-EG') }))}.</p>
    <button type="button" class="btn" data-unplan>${esc(t('unlock.remove'))}</button>
  </div>` : ''}
  ${pricesHidden() ? `<div class="player-state soon">
    <p class="ps-title">${esc(t('plans.gateTitle'))}</p>
    <p>${esc(t('plans.gateBody'))}</p>
  </div>` : `<div class="tiers">
    ${plans.map((pl) => `
      <div class="tier${pl.badge ? ' featured' : ''}">
        ${pl.badge ? `<span class="badge">${esc(pl.badge)}</span>` : ''}
        <p class="tier-name">${esc(pl.name)}</p>
        <p class="tier-price">${priceLine(planPrice(pl))}<span class="per">/ ${esc(periodLabel(pl.period))}</span></p>
        <p class="tier-tag">${esc(pl.tagline)}</p>
        <ul class="bullets">${pl.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
        ${pl.notIncluded.length ? `<p class="tier-missing">${esc(t('plans.notIncluded', { list: pl.notIncluded.join(' · ') }))}</p>` : ''}
        <div class="actions"><a class="btn primary" href="#/checkout/p/${esc(pl.id)}">${esc(t('plans.choose', { plan: pl.name }))}</a></div>
      </div>`).join('')}
  </div>`}
  <section class="block">
    <h2>${esc(t('plans.haveCode'))}</h2>
    <p class="para">${esc(t('plans.haveCodeBody'))}</p>
    <div class="actions"><a class="btn primary" href="#/unlock">${esc(t('plans.activateWithCode'))}</a></div>
  </section>
  <p class="note">${esc(t('checkout.note'))}</p>`;
}

function itemOf(kind, id) {
    if (kind === 'p') {
        const pl = planById(id);
        if (!pl) return null;
        return { title: pl.name, amount: planPrice(pl), sub: t('item.subPlan', { tag: pl.tagline }), back: '#/subscribe' };
    }
    if (kind === 'b') {
        if (id === bundle.id) return { title: bundle.title, amount: bundlePrice(), sub: t('item.subBundle', { n: bundle.count }), back: '#/store' };
        const b = bookById(id);
        if (!b) return null;
        return { title: b.title, amount: bookPrice(b), sub: t('item.subBook', { pages: b.pages }), back: '#/store' };
    }
    return null;
}

function checkoutPage(kind, id) {
    const item = itemOf(kind, id);
    if (!item) return notFound();
    return `
  <section class="head">
    <h1>${esc(t('checkout.title'))}</h1>
    <p class="fact">${esc(item.sub)}</p>
  </section>
  <div class="checkout">
    <div class="sumline"><span>${esc(item.title)}</span><b>${priceLine(item.amount)}</b></div>
    <div class="sumline"><span>${esc(t('checkout.country'))}</span><b>${esc(countryLabel())}</b></div>
    <div class="sumline total"><span>${esc(t('checkout.total'))}</span><b>${priceLine(item.amount)}</b></div>
  </div>
  ${kind === 'p' ? `<p class="note">${esc(t('plans.trackNote'))}</p>` : ''}
  <section class="block">
    <h2>${esc(t('checkout.yourData'))}</h2>
    <form class="orderform" data-buyerform>
      <label>${esc(t('checkout.name'))}<input type="text" name="name" placeholder="${esc(t('checkout.namePh'))}" autocomplete="name" required></label>
      <label>${esc(t('checkout.phone'))}<input type="tel" name="phone" placeholder="01xxxxxxxxx" inputmode="tel" dir="ltr" required></label>
      <p class="form-note">${esc(t('checkout.dataNote'))}</p>
    </form>
  </section>
  <section class="block">
    <div class="actions">
      <button type="button" class="btn primary" data-topay="${esc(kind)}:${esc(id)}">${esc(t('checkout.toPay'))}</button>
      <a class="btn" href="${item.back}">${esc(t('common.back'))}</a>
    </div>
    <p class="note">${esc(t('checkout.note'))}</p>
  </section>`;
}

function payPage(kind, id) {
    const item = itemOf(kind, id);
    if (!item) return notFound();
    const buyer = store.get('gu.buyer', { name: '', phone: '' });
    return `
  <section class="head">
    <h1>${esc(t('pay.title'))}</h1>
    <p class="fact">${esc(item.title)} · ${esc(fmt(item.amount))}</p>
    <p class="intro">${esc(t('pay.intro'))}</p>
  </section>
  <div class="checkout">
    <div class="sumline"><span>${esc(t('pay.toSend'))}</span><b>${priceLine(item.amount)}</b></div>
    <div class="sumline"><span>${esc(t('pay.currency'))}</span><b>${esc(curLabel())}</b></div>
  </div>
  <section class="block">
    <h2>${esc(t('pay.transferTo'))}</h2>
    ${payment.destinations.map((d) => `<div class="paydest">
      <div class="paydest-top"><span class="paydest-name">${esc(d.label)}</span><span class="paydest-hint">${esc(d.hint)}</span></div>
      <div class="paydest-row"><bdi class="paynum" dir="ltr">${esc(d.number)}</bdi><button type="button" class="btn copy-num" data-copynum="${esc(d.number)}">${esc(t('pay.copyNum'))}</button></div>
    </div>`).join('')}
    <p class="note">${esc(payment.confirmNote)}</p>
  </section>
  <section class="block">
    <h2>${esc(t('pay.confirmTitle'))}</h2>
    <form class="orderform" data-payform>
      <label>${esc(t('checkout.name'))}<input type="text" name="name" placeholder="${esc(t('checkout.namePh'))}" value="${esc(buyer.name || '')}" autocomplete="name"></label>
      <label>${esc(t('checkout.phone'))}<input type="tel" name="phone" placeholder="01xxxxxxxxx" value="${esc(buyer.phone || '')}" inputmode="tel" dir="ltr"></label>
      <label>${esc(t('pay.ref'))}<input type="text" name="ref" placeholder="${esc(t('pay.refPh'))}" dir="ltr" autocomplete="off"></label>
      <p class="form-note">${esc(t('pay.noCards'))}</p>
    </form>
    <p class="code-result" hidden></p>
    <div class="actions">
      <button type="button" class="btn primary" data-sendorder="${esc(kind)}:${esc(id)}">${esc(t('pay.sendOrder'))}</button>
      <a class="btn" href="#/checkout/${esc(kind)}/${esc(id)}">${esc(t('common.back'))}</a>
    </div>
  </section>`;
}

function ordersPage() {
    const list = store.get('gu.orders', []);
    if (!list.length) {
        return `
  <section class="head"><h1>${esc(t('orders.title'))}</h1><p class="intro">${esc(t('orders.none'))}</p></section>
  <div class="actions"><a class="btn primary" href="#/subscribe">${esc(t('common.seePlans'))}</a></div>`;
    }
    return `
  <section class="head">
    <h1>${esc(t('orders.title'))}</h1>
    <p class="fact">${count(list.length, ORDER_WORD)}</p>
    <p class="intro">${esc(t('orders.intro'))}</p>
  </section>
  <div class="list">
    ${list.slice().reverse().map((o) => `<div class="ordercard">
      <div class="ordercard-top"><b>${esc(o.title)}</b><span class="tag ${o.status === 'pending' ? '' : 'ready'}">${o.status === 'pending' ? esc(t('orders.pending')) : esc(t('orders.confirmed'))}</span></div>
      <p class="ordercard-meta">${esc(o.id)} · ${esc(o.amountText)} · ${esc(new Date(o.at).toLocaleDateString(LOCALES[lang()] || 'ar-EG'))}</p>
      <p class="ordercard-meta">${esc(t('orders.ref', { ref: o.ref || '—' }))}</p>
      ${o.status === 'pending' ? `<div class="actions"><a class="btn" href="https://wa.me/201133149420?text=${encodeURIComponent(t('orders.contactText', { id: o.id }))}" target="_blank" rel="noopener">${esc(t('orders.contactTeam'))}</a></div>` : ''}
    </div>`).join('')}
  </div>
  <section class="block">
    <h2>${esc(t('orders.activateTitle'))}</h2>
    <p class="para">${esc(t('orders.activateBody'))}</p>
    <div class="actions"><a class="btn primary" href="#/subscribe">${esc(t('orders.subPage'))}</a></div>
  </section>`;
}

function developerPage() {
    const whatsapp = siteLinks.whatsapp.length
        ? `<p class="para">${esc(t('dev.whatsapp'))} ${siteLinks.whatsapp.map((w) => `<a class="inline" href="${w.href}"><bdi>${esc(w.label)}</bdi></a>`).join(' · ')}</p>`
        : '';
    const phone = siteLinks.phone
        ? `<p class="para">${esc(t('dev.phone'))} <a class="inline" href="${siteLinks.phoneHref}"><bdi>${esc(siteLinks.phone)}</bdi></a></p>`
        : '';
    return `
  <section class="head">
    <h1>${esc(t('dev.nameHonorific'))}</h1>
    <p class="fact">${esc(t('dev.role'))}</p>
    <p class="intro">${esc(t('dev.intro'))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('dev.data'))}</h2>
    <dl class="facts">
      <div><dt>${esc(t('dev.name'))}</dt><dd>${esc(t('dev.nameFull'))}</dd></div>
      <div><dt>${esc(t('dev.roleLabel'))}</dt><dd>${esc(t('dev.roleValue'))}</dd></div>
      <div><dt>${esc(t('course.field'))}</dt><dd>${esc(t('dev.fieldsValue'))}</dd></div>
      <div><dt>${esc(t('dev.supervision'))}</dt><dd>${esc(t('dev.supervisionValue'))}</dd></div>
    </dl>
    <p class="para">${esc(t('dev.nameEn', { name: 'Hany Walid Eskandar' }))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('dev.about'))}</h2>
    <p class="para">${esc(t('dev.aboutBody'))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('dev.supervisedFields'))}</h2>
    <ul class="bullets">${sections.map((s) => `<li>${esc(s.title)}: ${count(bySection(s.id).length, COURSE_WORD)}</li>`).join('')}</ul>
  </section>
  <section class="block">
    <h2>${esc(t('dev.contact'))}</h2>
    ${phone}
    ${whatsapp}
    <div class="actions">
      <a class="btn primary" href="${siteLinks.youtube}" target="_blank" rel="noopener">${esc(t('dev.youtube'))}</a>
      ${siteLinks.facebook ? `<a class="btn" href="${siteLinks.facebook}" target="_blank" rel="noopener">${esc(t('dev.facebook'))}</a>` : ''}
      <a class="btn" href="#/subscribe">${esc(t('dev.subscribeContact'))}</a>
    </div>
  </section>`;
}

// ---------- الحساب ----------
// التطبيق شغال من غير حساب. الشاشة دي اختيارية بالكامل: بتخلي التقدم يتبع المتعلم.
const acct = { ready: false, user: null, mode: 'signup', msg: '', bad: false, busy: false };

function acctMsg() {
    if (!acct.msg) return '';
    return `<p class="acctmsg${acct.bad ? ' bad' : ''}" role="status">${esc(acct.msg)}</p>`;
}

function accountFormHtml() {
    const isUp = acct.mode === 'signup';
    return `
  <section class="head">
    <h1>${esc(t('account.title'))}</h1>
    <p class="intro">${esc(t('account.lead'))}</p>
  </section>
  <section class="block acct">
    <div class="accttabs" role="tablist">
      <button type="button" class="accttab${isUp ? ' on' : ''}" id="acctTabUp" role="tab" aria-selected="${isUp}">${esc(t('account.signup'))}</button>
      <button type="button" class="accttab${isUp ? '' : ' on'}" id="acctTabIn" role="tab" aria-selected="${!isUp}">${esc(t('account.signin'))}</button>
    </div>
    ${acctMsg()}
    <form id="acctForm" class="acctform" novalidate>
      ${isUp ? `<label class="field"><span>${esc(t('account.name'))}</span><input type="text" name="name" autocomplete="name" maxlength="60"></label>` : ''}
      <label class="field"><span>${esc(t('account.email'))}</span><input type="email" name="email" autocomplete="email" required inputmode="email" dir="ltr" value="${esc(gate.email || '')}"></label>
      <label class="field"><span>${esc(t('account.password'))}</span><input type="password" name="password" autocomplete="${isUp ? 'new-password' : 'current-password'}" required minlength="6" dir="ltr"></label>
      <div class="actions">
        <button class="btn primary" type="submit" id="acctGo"${acct.busy ? ' disabled' : ''}>${esc(isUp ? t('account.doSignup') : t('account.doSignin'))}</button>
        ${isUp ? '' : `<button class="btn" type="button" id="acctForgot">${esc(t('account.forgot'))}</button>`}
      </div>
    </form>
  </section>`;
}

function accountSignedHtml(u) {
    const local = localProgress();
    const sum = progressSummary(local);
    const pending = pendingSync();
    return `
  <section class="head">
    <h1>${esc(t('account.title'))}</h1>
    <p class="fact">${esc(t('account.signedInAs'))} <bdi>${esc(u.email || '')}</bdi></p>
    <p class="intro">${u.emailVerified ? esc(t('account.verified')) : esc(t('account.notVerified'))}</p>
  </section>
  <section class="block acct">
    ${acctMsg()}
    <h2>${esc(t('account.progress'))}</h2>
    <dl class="facts">
      <div><dt>${esc(t('account.lessons'))}</dt><dd>${sum.lessons}</dd></div>
      <div><dt>${esc(t('account.exams'))}</dt><dd>${sum.exams}</dd></div>
    </dl>
    <p class="para">${esc(pending ? t('account.pending') : t('account.synced'))}</p>
    <div class="actions">
      <button class="btn primary" type="button" id="acctSync"${acct.busy ? ' disabled' : ''}>${esc(t('account.sync'))}</button>
      ${u.emailVerified ? '' : `<button class="btn" type="button" id="acctResend">${esc(t('account.resend'))}</button>`}
      <button class="btn" type="button" id="acctOut">${esc(t('account.signout'))}</button>
    </div>
  </section>`;
}

function accountPage() {
    if (!acct.ready) {
        return `<section class="head"><h1>${esc(t('account.title'))}</h1><p class="intro">${esc(t('common.loading'))}</p></section>`;
    }
    return acct.user ? accountSignedHtml(acct.user) : accountFormHtml();
}

function acctSet(msg, bad) {
    acct.msg = msg || '';
    acct.bad = !!bad;
}

async function initAccount() {
    // الشاشة بتظهر فورًا بالنموذج، واسترجاع الجلسة بيحصل في الخلفية.
    // مفيش أي رسالة خطأ على أول زيارة: مفيش حساب ده وضع عادي مش عطل.
    if (!acct.ready) {
        acct.ready = true;
        render();
        restoreSession().then((r) => {
            if (r && r.user) {
                acct.user = r.user;
                if (r.sync && !r.sync.ok && r.sync.reason === 'offline') acctSet(t('account.offline'), true);
                render();
            }
        }).catch(() => { /* مفيش جلسة محفوظة أو مفيش نت */ });
        return;
    }
    const form = document.getElementById('acctForm');
    const tabUp = document.getElementById('acctTabUp');
    const tabIn = document.getElementById('acctTabIn');
    if (tabUp) tabUp.addEventListener('click', () => { acct.mode = 'signup'; acctSet(''); render(); });
    if (tabIn) tabIn.addEventListener('click', () => { acct.mode = 'signin'; acctSet(''); render(); });
    if (form) {
        form.addEventListener('submit', async (ev) => {
            ev.preventDefault();
            if (acct.busy) return;
            const data = new FormData(form);
            const email = String(data.get('email') || '').trim();
            const password = String(data.get('password') || '');
            const name = String(data.get('name') || '').trim();
            if (!email || !password) { acctSet(t('auth.missing'), true); render(); return; }
            acct.busy = true;
            acctSet(t('common.loading'));
            render();
            let res;
            try {
                res = acct.mode === 'signup' ? await signUp(email, password, name) : await signIn(email, password);
            } catch (e) {
                res = { ok: false, key: 'auth.generic' };
            }
            acct.busy = false;
            if (!res.ok) { acctSet(t(res.key), true); render(); return; }
            acct.user = currentUser();
            const sync = res.sync || {};
            if (sync.ok) acctSet(acct.mode === 'signup' ? t('account.welcome') : t('account.synced'));
            else acctSet(t('account.offline'), true);
            acct.mode = 'signup';
            render();
        });
    }
    const forgot = document.getElementById('acctForgot');
    if (forgot) {
        forgot.addEventListener('click', async () => {
            const input = document.querySelector('#acctForm input[name="email"]');
            const email = input ? String(input.value || '').trim() : '';
            if (!email) { acctSet(t('auth.missing'), true); render(); return; }
            const r = await resetPassword(email);
            acctSet(r.ok ? t('account.sentReset') : t(r.key), !r.ok);
            render();
        });
    }
    const syncBtn = document.getElementById('acctSync');
    if (syncBtn) {
        syncBtn.addEventListener('click', async () => {
            if (acct.busy) return;
            acct.busy = true; acctSet(t('common.loading')); render();
            const r = await syncProgress();
            acct.busy = false;
            acctSet(r.ok ? t('account.synced') : t('account.offline'), !r.ok);
            render();
        });
    }
    const resend = document.getElementById('acctResend');
    if (resend) {
        resend.addEventListener('click', async () => {
            const r = await resendVerify();
            acctSet(r.ok ? t('account.sentVerify') : t(r.key), !r.ok);
            render();
        });
    }
    const out = document.getElementById('acctOut');
    if (out) {
        out.addEventListener('click', async () => {
            await signOutUser();
            acct.user = null;
            acctSet('');
            render();
        });
    }
}

function seriesPage(id) {
    const s = seriesById(id);
    if (!s) return notFound();
    const open = fieldOpen(s.section);
    return `
  <section class="head">
    <h1>${esc(s.title)}</h1>
    <p class="fact">${count(s.episodes.length, EP_WORD)} · ${esc(fmtDur(epSeconds(s)))}</p>
    <p class="intro">${esc(s.blurb)}</p>
  </section>
  ${planBanner()}
  <section class="block">
    <div class="actions">
      <a class="btn primary" href="#/c/${s.id}/e/1">${esc(t('series.startFirst'))}</a>
      <a class="btn" href="#/subscribe">${open ? esc(t('series.active')) : esc(t('series.openFull'))}</a>
    </div>
    <p class="note">${esc(t('series.note'))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('series.episodes'))}</h2>
    <ol class="eplist">
      ${s.episodes.map((e) => {
        const isOpen = epOpen(s, e);
        return `<li><a class="eprow${isOpen ? '' : ' locked'}" href="#/c/${s.id}/e/${e.n}">
        <span class="epnum">${e.n}</span>
        <span class="epbody">
          <span class="eptitle">${esc(e.title)}</span>
          <span class="epmeta"><span class="dur">${esc(e.dur)}</span><span>${count(e.chapters.length, CHAP_WORD)}</span>${epLive(s, e) ? `<span class="tag ready">${esc(t('series.live'))}</span>` : epVideo(s, e) ? `<span class="tag soon">${esc(t('series.scheduled'))}</span>` : `<span class="tag soon">${esc(t('series.soon'))}</span>`}${epFree(e) ? `<span class="tag free">${esc(t('series.free'))}</span>` : isOpen ? `<span class="tag">${esc(t('series.open'))}</span>` : `<span class="tag">${esc(t('course.bySub'))}</span>`}</span>
          <span class="eptopic">${esc(e.topic)}</span>
        </span>
      </a></li>`;
      }).join('')}
    </ol>
  </section>
  <a class="back" href="#/s/${s.section}">${esc(t('series.backAll', { field: sectionTitle(s.section) }))}</a>`;
}

function episodePage(id, n) {
    const s = seriesById(id);
    if (!s) return notFound();
    const i = s.episodes.findIndex((e) => e.n === n);
    if (i < 0) return notFound();
    const ep = s.episodes[i];
    const open = epOpen(s, ep);
    const prev = s.episodes[i - 1];
    const next = s.episodes[i + 1];
    const vid = epVideo(s, ep);
    const live = !!(vid && isLive(vid));
    const playable = open && live;
    let player;
    if (!open) {
        player = `<div class="player-state locked">
        <p class="ps-title">${esc(t('ep.lockedTitle'))}</p>
        <p>${esc(t('ep.lockedBody'))}</p>
        <div class="actions"><a class="btn primary" href="#/subscribe">${esc(t('common.seePlans'))}</a><a class="btn" href="#/c/${s.id}/e/1">${esc(t('ep.openFree'))}</a></div>
      </div>`;
    } else if (playable) {
        player = `<div class="player" id="player" data-video="${esc(vid.id)}">
        <button class="player-poster" type="button" data-play>
          <span class="pp-play">▶</span>
          <span class="pp-label">${esc(t('ep.play'))}</span>
          <span class="pp-meta">${esc(ep.dur)} · YouTube</span>
        </button>
      </div>`;
    } else if (vid) {
        player = `<div class="player-state soon">
        <p class="ps-title">${esc(t('ep.schedTitle'))}</p>
        <p>${esc(t('ep.schedBody', { when: fmtMoment(vid.at) }))}</p>
      </div>`;
    } else {
        player = `<div class="player-state soon">
        <p class="ps-title">${esc(t('ep.soonTitle'))}</p>
        <p>${esc(t('ep.soonBody'))}</p>
      </div>`;
    }
    return `
  <section class="head">
    <h1>${esc(ep.title)}</h1>
    <p class="fact">${esc(s.title)} · ${esc(t('ep.of', { n: ep.n, total: s.episodes.length }))} · ${esc(ep.dur)}${open ? '' : esc(t('ep.lockedTag'))}</p>
    <p class="intro">${esc(ep.topic)}</p>
  </section>
  ${player}
  <section class="block">
    <h2>${esc(t('ep.chapters'))}</h2>
    <p class="note">${playable ? esc(t('lesson.chapHintPlay')) : esc(t('ep.chapHintTimes'))}</p>
    <ol class="chapters">
      ${ep.chapters.map(([t, label]) => `<li>${playable
        ? `<button class="chap" type="button" data-seek="${secOf(t)}"><span class="ct">${esc(t)}</span><span class="cl">${esc(label)}</span></button>`
        : `<div class="chap"><span class="ct">${esc(t)}</span><span class="cl">${esc(label)}</span></div>`}</li>`).join('')}
    </ol>
  </section>
  <section class="block">
    <h2>${esc(t('ep.nav'))}</h2>
    <div class="actions">
      ${prev ? `<a class="btn" href="#/c/${s.id}/e/${prev.n}">${esc(t('ep.prev'))}</a>` : ''}
      ${next ? `<a class="btn primary" href="#/c/${s.id}/e/${next.n}">${esc(t('ep.next'))}</a>` : ''}
    </div>
  </section>
  <a class="back" href="#/c/${s.id}">${esc(t('ep.backAll', { series: s.title }))}</a>`;
}

function initEpisode() {
    const player = document.getElementById('player');
    if (!player) return;
    const id = player.dataset.video;
    if (!id) return;
    const load = (start) => {
        const q = ['autoplay=1', 'rel=0', 'modestbranding=1'];
        if (start) q.push('start=' + start);
        player.innerHTML = `<iframe class="player-frame" src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${q.join('&')}" title="الحلقة" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        player.classList.add('playing');
    };
    const play = player.querySelector('[data-play]');
    if (play) play.addEventListener('click', () => load(0));
    document.querySelectorAll('[data-seek]').forEach((b) => {
        b.addEventListener('click', () => load(Number(b.dataset.seek)));
    });
}

// ---------- تقدّم المتعلّم (على الجهاز) ----------
function progOf(field) {
    return store.get(`gu.prog.${field}`, { lessons: {}, exams: {} });
}
function setProg(field, p) {
    store.set(`gu.prog.${field}`, p);
    return p;
}
function lessonDone(field, unitId, lessonId) {
    return !!progOf(field).lessons[`${unitId}:${lessonId}`];
}
function toggleLesson(field, unitId, lessonId) {
    const p = progOf(field);
    const key = `${unitId}:${lessonId}`;
    if (p.lessons[key]) delete p.lessons[key]; else p.lessons[key] = Date.now();
    return setProg(field, p);
}
function examRec(field, unitId) {
    return progOf(field).exams[unitId] || null;
}
function unitPassed(field, unit) {
    const rec = examRec(field, unit.id);
    return !!(rec && rec.best >= passMarkOf(unit));
}
function unitDoneLessons(field, unit) {
    return unit.lessons.filter((l) => lessonDone(field, unit.id, l.id)).length;
}
function levelStat(field, level) {
    const units = level.units.length;
    const passed = level.units.filter((u) => unitPassed(field, u)).length;
    return { units, passed, done: units > 0 && passed === units };
}
function trackStat(field, track) {
    const levels = track.levels.map((l) => ({ level: l, ...levelStat(field, l) }));
    const units = levels.reduce((n, l) => n + l.units, 0);
    const passed = levels.reduce((n, l) => n + l.passed, 0);
    return { levels, units, passed, complete: units > 0 && passed === units };
}

// ---------- صفحات المسار الكامل ----------
let tracksLoading = false;

function tracksPage() {
    const rows = sections.filter((s) => fieldMeta[s.id]);
    if (!rows.every((s) => isLoaded(s.id)) && !tracksLoading) {
        tracksLoading = true;
        Promise.all(rows.map((s) => loadTrack(s.id))).then(() => {
            tracksLoading = false;
            if (location.hash.indexOf('#/tracks') === 0) render();
        });
    }
    return `
  <section class="head">
    <h1>${esc(t('tracks.title'))}</h1>
    <p class="fact">${count(rows.length, FIELD_WORD)} · ${esc(t('tracks.fourLevels'))}</p>
    <p class="intro">${esc(t('tracks.lead'))}</p>
  </section>
  <section class="block">
    <h2>${esc(t('tracks.fields'))}</h2>
    <div class="list">
      ${rows.map((s) => {
        const tr = trackOf(s.id);
        const tot = trackTotals(tr);
        const st = trackStat(s.id, tr);
        return `<a class="course" href="#/t/${s.id}">
        <span class="course-title">${esc(tr.title)}</span>
        <span class="course-meta"><span class="tag">${count(tr.levels.length, LEVEL_WORD)}</span>${tot.ready ? `<span>${count(tot.units, UNIT_WORD)}</span><span class="tag ready">${esc(t('tracks.doneOf', { p: st.passed, n: tot.units }))}</span>` : `<span class="tag soon">${esc(t('common.inProduction'))}</span>`}</span>
        <span class="course-summary">${esc(s.blurb)}</span>
      </a>`;
      }).join('')}
    </div>
    <p class="note">${esc(t('tracks.note'))}</p>
  </section>
  <a class="back" href="#/">${esc(t('common.home'))}</a>`;
}

function trackPage(field) {
    const s = sections.find((x) => x.id === field);
    const tr = trackOf(field);
    if (!s || !tr) return notFound();
    const tot = trackTotals(tr);
    const st = trackStat(field, tr);
    return `
  <section class="head">
    <h1>${esc(tr.title)}</h1>
    <p class="fact">${count(tr.levels.length, LEVEL_WORD)}${tot.ready ? ` · ${count(tot.units, UNIT_WORD)} · ${count(tot.lessons, LESSON_WORD)} · ${count(tot.questions, QUESTION_WORD)}` : ` · ${esc(t('common.inProduction'))}`}</p>
    <p class="intro">${esc(s.blurb)}</p>
  </section>
  <section class="block trackwhy">
    <h2>${esc(t('track.why'))}</h2>
    <ul class="bullets">
      <li>${esc(t('track.pay1'))}</li>
      <li>${esc(t('track.pay2'))}</li>
      <li>${esc(t('track.pay3'))}</li>
      <li>${esc(t('track.pay4'))}</li>
    </ul>
    <p class="note">${esc(t('track.note'))}</p>
  </section>
  ${tot.ready ? planBanner('track') : `<div class="banner"><span>${esc(t('track.soonBanner'))}</span><a class="inline" href="#/subscribe">${esc(t('common.seePlans'))}</a></div>`}
  <section class="block">
    <h2>${esc(t('track.levels'))}</h2>
    <div class="levels">
      ${st.levels.map(({ level, units, passed, done }) => `
      <div class="levelcard">
        <div class="levelhead">
          <span class="levelname">${esc(level.name)}</span>
          <span class="levelmeta">${units ? esc(t('track.unitsOf', { p: passed, n: units })) : esc(t('track.addingSoon'))}</span>
        </div>
        <div class="bar"><span style="width:${units ? Math.round((passed / units) * 100) : 0}%"></span></div>
        ${units ? `<ul class="unitlist">
          ${level.units.map((u, i) => {
            const ok = unitPassed(field, u);
            const lessons = u.lessons.length;
            const doneLessons = unitDoneLessons(field, u);
            return `<li><a class="unitrow${ok ? ' done' : ''}" href="#/t/${field}/u/${u.id}">
              <span class="unitnum">${i + 1}</span>
              <span class="unitbody">
                <span class="unittitle">${esc(u.title)}</span>
                <span class="unitmeta">${lessons ? `<span>${count(lessons, LESSON_WORD)}</span>` : `<span>${esc(t('track.levelExam'))}</span>`}<span>${count(u.exam ? u.exam.questions.length : 0, QUESTION_WORD)}</span>${ok ? `<span class="tag ready">${esc(t('track.examPassed'))}</span>` : doneLessons === lessons && lessons ? `<span class="tag">${esc(t('track.examLeft'))}</span>` : ''}</span>
              </span>
            </a></li>`;
          }).join('')}
        </ul>` : `<p class="note">${esc(t('track.unitsLater'))}</p>`}
        ${done ? `<div class="certline"><span class="tag ready">${esc(t('track.levelCertReady', { level: level.name }))}</span>${fieldOpen(field) ? `<button class="btn small" type="button" data-cert-request data-field="${field}" data-level="${level.id}">${esc(t('track.requestCert'))}</button>` : `<a class="inline" href="#/subscribe">${esc(t('track.subToRequest'))}</a>`}</div>` : ''}
      </div>`).join('')}
    </div>
  </section>
  <section class="block">
    <h2>${esc(t('track.fieldCert'))}</h2>
    <p class="para">${st.complete ? esc(t('track.fieldCertDone')) : esc(t('track.fieldCertNeed', { p: st.passed, n: st.units }))}</p>
    <div class="actions">
      ${st.complete && fieldOpen(field) ? `<button class="btn primary" type="button" data-cert-request data-field="${field}" data-level="field">${esc(t('track.requestFieldCert'))}</button>` : ''}
      <a class="btn" href="#/verify">${esc(t('track.verifyCert'))}</a>
    </div>
    <form class="certform" id="certForm" hidden>
      <label class="field"><span>${esc(t('track.certNameLabel'))}</span><input id="certName" name="name" type="text" autocomplete="name" placeholder="${esc(t('track.certNamePh'))}" required></label>
      <p class="note">${esc(t('track.certNameNote'))}</p>
      <div class="actions"><button class="btn primary" type="submit">${esc(t('track.certSend'))}</button></div>
    </form>
  </section>
  <a class="back" href="#/s/${field}">${esc(t('track.backField'))}</a>`;
}

function unitPage(field, unitId) {
    const tr = trackOf(field);
    const found = tr ? findUnit(tr, unitId) : null;
    if (!found) return notFound();
    const { level, unit } = found;
    const open = fieldOpen(field);
    const rec = examRec(field, unitId);
    const pass = passMarkOf(unit);
    const passed = unitPassed(field, unit);
    const questions = unit.exam ? unit.exam.questions.length : 0;
    return `
  <section class="head">
    <h1>${esc(unit.title)}</h1>
    <p class="fact">${esc(level.name)} · ${unit.lessons.length ? count(unit.lessons.length, LESSON_WORD) : esc(t('track.levelExam'))}${questions ? ` · ${count(questions, QUESTION_WORD)}` : ''}</p>
    ${unit.summary ? `<p class="intro">${esc(unit.summary)}</p>` : ''}
  </section>
  <section class="block">
    <h2>${unit.lessons.length ? esc(t('unit.lessonsTitle')) : esc(t('unit.examOnlyTitle'))}</h2>
    ${unit.lessons.length ? `<ul class="lessonlist">
      ${unit.lessons.map((l, i) => {
        const done = lessonDone(field, unit.id, l.id);
        const bits = [l.video && l.minutes ? t('dur.m', { m: l.minutes }) : '', l.chapters && l.chapters.length ? count(l.chapters.length, CHAP_WORD) : '', l.video ? t('unit.video') : ''].filter(Boolean).join(' · ');
        return `<li><a class="lessonrow${done ? ' done' : ''}" href="#/t/${field}/u/${unit.id}/l/${l.id}">
          <span class="lnum">${done ? '✓' : i + 1}</span>
          <span class="lbody"><span class="ltitle">${esc(l.title)}</span><span class="lmeta">${esc(bits)}</span></span>
        </a></li>`;
      }).join('')}
    </ul>` : `<p class="para">${esc(t('unit.noLessons'))}</p>`}
    ${open ? '' : `<p class="note">${esc(t('unit.lockedNote'))}</p>`}
  </section>
  <section class="block">
    <h2>${esc(t('unit.examTitle'))}</h2>
    ${questions ? `<p class="para">${count(questions, QUESTION_WORD)} · ${esc(t('unit.examIntro', { pass }))}</p>
    <dl class="facts">
      <div><dt>${esc(t('unit.best'))}</dt><dd>${rec ? rec.best + '%' : '—'}</dd></div>
      <div><dt>${esc(t('unit.attempts'))}</dt><dd>${rec ? rec.attempts.length : 0}</dd></div>
      <div><dt>${esc(t('unit.status'))}</dt><dd>${passed ? esc(t('unit.passedWord')) : esc(t('unit.notYet'))}</dd></div>
    </dl>
    <div class="actions">${open ? `<a class="btn primary" href="#/t/${field}/u/${unitId}/exam">${rec ? esc(t('unit.retake')) : esc(t('unit.startExam'))}</a>` : `<a class="btn primary" href="#/subscribe">${esc(t('unit.subToExam'))}</a><a class="btn" href="#/unlock">${esc(t('common.haveCode'))}</a>`}</div>` : `<p class="note">${esc(t('unit.questionsLater'))}</p>`}
  </section>
  <a class="back" href="#/t/${field}">${esc(t('unit.backTrack'))}</a>`;
}

function blockHtml(b) {
    if (!b || !b.type) return '';
    if (b.type === 'text') return `<p class="para">${esc(b.text)}</p>`;
    if (b.type === 'note') return `<p class="note">${esc(b.text)}</p>`;
    if (b.type === 'list') return `<ul class="bullets">${(b.items || []).map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
    if (b.type === 'code') return `<div class="codebox"><button class="copy" type="button" data-copy>${esc(t('common.copy'))}</button><pre dir="ltr"><code dir="ltr">${esc(b.code)}</code></pre></div>`;
    return '';
}

function trackLessonPage(field, unitId, lessonId) {
    const tr = trackOf(field);
    const found = tr ? findUnit(tr, unitId) : null;
    if (!found) return notFound();
    const { level, unit } = found;
    const idx = unit.lessons.findIndex((l) => l.id === lessonId);
    if (idx < 0) return notFound();
    const lesson = unit.lessons[idx];
    const open = fieldOpen(field);
    const done = lessonDone(field, unit.id, lesson.id);
    const prev = unit.lessons[idx - 1];
    const next = unit.lessons[idx + 1];
    const chapters = lesson.chapters || [];
    const hasVideo = !!lesson.video;
    const playable = !!(open && hasVideo);
    return `
  <section class="head">
    <h1>${esc(lesson.title)}</h1>
    <p class="fact">${esc(level.name)} · ${esc(t('lesson.of', { i: idx + 1, n: unit.lessons.length }))}${hasVideo && lesson.minutes ? ` · ${t('dur.m', { m: lesson.minutes })}` : ''}</p>
    ${lesson.summary ? `<p class="intro">${esc(lesson.summary)}</p>` : ''}
  </section>
  ${!open ? `<div class="player-state locked"><p class="ps-title">${esc(t('lesson.lockedTitle'))}</p><p>${esc(t('lesson.lockedBody'))}</p><div class="actions"><a class="btn primary" href="#/subscribe">${esc(t('common.seePlans'))}</a><a class="btn" href="#/unlock">${esc(t('common.haveCode'))}</a></div></div>` : ''}
  ${open ? (premiumKeyFor(course.id, index)
        ? `<div class="player" id="player" data-premium="${esc(premiumKeyFor(course.id, index))}"><button class="player-poster" type="button" data-premium-play><span class="pp-play">▶</span><span class="pp-label">${esc(t('lesson.play'))}</span><span class="pp-meta">${esc(lesson.dur || '')}</span></button></div>`
        : lesson.video
        ? `<div class="player" id="player" data-video="${esc(lesson.video)}"><button class="player-poster" type="button" data-play><span class="pp-play">▶</span><span class="pp-label">${esc(t('lesson.play'))}</span><span class="pp-meta">${esc(lesson.dur || '')}</span></button></div>`
        : `<div class="player-state soon"><p class="ps-title">${esc(t('lesson.noVideoTitle'))}</p><p>${esc(t('lesson.noVideoBody'))}</p></div>`) : ''}
  ${(lesson.goals && lesson.goals.length) ? `<section class="block"><h2>${esc(t('lesson.goals'))}</h2><ul class="bullets">${lesson.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></section>` : ''}
  ${chapters.length ? `<section class="block">
    <h2>${esc(t('lesson.chapters'))}</h2>
    <p class="note">${playable ? esc(t('lesson.chapHintPlay')) : hasVideo ? esc(t('lesson.chapHintTimes')) : esc(t('lesson.chapHintTitles'))}</p>
    <ol class="chapters">
      ${chapters.map((c) => `<li>${playable
        ? `<button class="chap" type="button" data-seek="${secOf(c.t)}"><span class="ct">${esc(c.t)}</span><span class="cl">${esc(c.title)}</span></button>`
        : `<div class="chap">${hasVideo ? `<span class="ct">${esc(c.t)}</span>` : ''}<span class="cl">${esc(c.title)}</span></div>`}</li>`).join('')}
    </ol>
  </section>` : ''}
  ${(lesson.blocks && lesson.blocks.length) ? `<section class="block"><h2>${esc(t('lesson.explanation'))}</h2>${lesson.blocks.map(blockHtml).join('')}</section>` : ''}
  ${lesson.exercise ? `<section class="block">
    <h2>${esc(t('lesson.exercise'))}</h2>
    <div class="exercise">
      <p class="para">${esc(lesson.exercise.task)}</p>
      ${lesson.exercise.hint ? `<p class="note">${esc(t('lesson.hint', { h: lesson.exercise.hint }))}</p>` : ''}
      ${lesson.exercise.solution ? `<details class="sol"><summary>${esc(t('lesson.showSolution'))}</summary><div class="codebox"><pre dir="ltr"><code dir="ltr">${esc(lesson.exercise.solution)}</code></pre></div></details>` : ''}
    </div>
  </section>` : ''}
  <section class="block">
    <div class="actions">
      ${open ? `<button class="btn ${done ? '' : 'primary'}" type="button" data-lesson="${unit.id}:${lesson.id}" data-field="${field}">${done ? esc(t('lesson.unmark')) : esc(t('lesson.mark'))}</button>` : ''}
      ${prev ? `<a class="btn" href="#/t/${field}/u/${unit.id}/l/${prev.id}">${esc(t('lesson.prev'))}</a>` : ''}
      ${next ? `<a class="btn" href="#/t/${field}/u/${unit.id}/l/${next.id}">${esc(t('lesson.next'))}</a>` : `<a class="btn" href="#/t/${field}/u/${unit.id}">${esc(t('unit.examTitle'))}</a>`}
    </div>
  </section>
  <a class="back" href="#/t/${field}/u/${unit.id}">${esc(t('lesson.backUnit'))}</a>`;
}

let examRun = null;

function shuffle(list) {
    const b = list.slice();
    for (let i = b.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const x = b[i]; b[i] = b[j]; b[j] = x;
    }
    return b;
}

const AXIS_KEYS = { basics: 'axis.basics', logic: 'axis.logic', page: 'axis.page', data: 'axis.data', states: 'axis.states', tools: 'axis.tools', mixed: 'axis.mixed' };
const axisLabel = (a) => (AXIS_KEYS[a] ? t(AXIS_KEYS[a]) : a);
// البنوك بتكتب المحور «mixed» أو «مركّب»، والاتنين نفس الحاجة.
const MIXED_AXES = ['mixed', 'مركّب'];
const isMixed = (q) => MIXED_AXES.indexOf(q.axis) >= 0;

// ورقة الامتحان: من بنك الأسئلة لو موجود، وإلا من أسئلة الوحدة المكتوبة.
// كل محاولة بتسحب ورقة جديدة، ومفيش سؤال بيتكرر جوه المحاولة الواحدة.
// البنك بيخدم امتحان المستوى (الوحدة اللي مفيهاش دروس) وإعادة محاولاته بس.
// امتحان الوحدة بيفضل على أسئلته المكتوبة، لأن بنك المستوى فيه أسئلة من وحدات
// الطالب لسه ماوصلش لها.
function drawPaper(unit, embedded, pool) {
    const exam = unit.exam || {};
    const isAssessment = !unit.lessons || unit.lessons.length === 0;
    const axes = Array.isArray(exam.axis) ? exam.axis : exam.axis ? [exam.axis] : [];
    if (pool && pool.length && isAssessment) {
        if (exam.blueprint) {
            const picked = [];
            Object.keys(exam.blueprint).forEach((ax) => {
                picked.push.apply(picked, shuffle(pool.filter((q) => q.axis === ax)).slice(0, exam.blueprint[ax]));
            });
            if (picked.length) return shuffle(picked);
        }
        if (axes.length) {
            const fromAxes = shuffle(pool.filter((q) => axes.indexOf(q.axis) >= 0));
            if (fromAxes.length) return fromAxes.slice(0, Math.min(exam.draw || embedded.length || 12, fromAxes.length));
        }
        if (isAssessment) {
            // ورقة المستوى 40 سؤال دايمًا لما البنك موجود، حتى لو أسئلة الوحدة المدمجة أقل.
            const total = Math.min(exam.draw || 40, pool.length);
            const mixed = pool.filter(isMixed);
            const mixedCount = Math.min(mixed.length, Math.round(total * 0.25));
            const others = Array.from(new Set(pool.map((q) => q.axis).filter((a) => a && !isMixed({ axis: a }))));
            const picked = shuffle(mixed).slice(0, mixedCount);
            let left = total - mixedCount;
            const per = others.length ? Math.floor(left / others.length) : 0;
            others.forEach((ax, i) => {
                const k = i === others.length - 1 ? left : Math.min(per, left);
                picked.push.apply(picked, shuffle(pool.filter((q) => q.axis === ax)).slice(0, k));
                left -= k;
            });
            if (picked.length) return shuffle(picked);
        }
    }
    // امتحان المستوى هو ورقة الشهادة: كل أسئلته (40) في الجلسة الواحدة.
    // امتحان الوحدة قصير (12) لأنه نقطة مراجعة على وحدة واحدة.
    const size = isAssessment ? (exam.draw || embedded.length) : (exam.draw || Math.min(embedded.length, 12));
    return shuffle(embedded).slice(0, size);
}

function examPage(field, unitId) {
    const tr = trackOf(field);
    const found = tr ? findUnit(tr, unitId) : null;
    if (!found) return notFound();
    const { level, unit } = found;
    const embedded = (unit.exam && unit.exam.questions) || [];
    const bank = drawPaper(unit, embedded, getBank(field, level.id) || []);
    if (!bank.length) {
        return `<section class="head"><h1>${esc(t('exam.title', { unit: unit.title }))}</h1><p class="intro">${esc(t('unit.questionsLater'))}</p></section><a class="back" href="#/t/${field}/u/${unitId}">${esc(t('exam.backUnit'))}</a>`;
    }
    if (!fieldOpen(field)) {
        return `<section class="head"><h1>${esc(t('exam.title', { unit: unit.title }))}</h1><p class="intro">${esc(t('exam.lockedIntro'))}</p></section><div class="actions"><a class="btn primary" href="#/subscribe">${esc(t('common.seePlans'))}</a><a class="btn" href="#/unlock">${esc(t('common.haveCode'))}</a></div><a class="back" href="#/t/${field}/u/${unitId}">${esc(t('exam.backUnit'))}</a>`;
    }
    const pass = passMarkOf(unit);
    if (examRun && examRun.field === field && examRun.unitId === unitId && examRun.done) {
        return examReview(field, unit, examRun);
    }
    if (!examRun || examRun.field !== field || examRun.unitId !== unitId || examRun.done) {
        const picked = bank.slice(); // الورقة جاهزة من drawPaper: مسحوبة ومخلوطة
        examRun = { field, unitId, pass, questions: picked, answers: picked.map(() => null), done: false };
    }
    const run = examRun;
    return `
  <section class="head">
    <h1>${esc(t('exam.title', { unit: unit.title }))}</h1>
    <p class="fact">${count(run.questions.length, QUESTION_WORD)} · ${esc(t('exam.passLine', { pass }))}</p>
    <p class="intro">${esc(t('exam.intro'))}</p>
  </section>
  <form id="examForm" class="examform">
    ${run.questions.map((q, qi) => `
    <fieldset class="qcard">
      <legend class="qtext"><span class="qnum">${qi + 1}</span> ${esc(q.text)}</legend>
      ${q.options.map((opt, oi) => `<label class="opt"><input type="radio" name="q${qi}" value="${oi}"><span>${esc(opt)}</span></label>`).join('')}
    </fieldset>`).join('')}
    <div class="actions"><button class="btn primary" type="submit" data-exam-submit>${esc(t('exam.submit'))}</button><a class="btn" href="#/t/${field}/u/${unitId}">${esc(t('common.cancel'))}</a></div>
  </form>`;
}

function examReview(field, unit, run) {
    const correct = run.questions.filter((q, i) => run.answers[i] === q.answer).length;
    const score = Math.round((correct / run.questions.length) * 100);
    const floor = (unit.exam && unit.exam.minPerAxis) || 0;
    const axes = Array.from(new Set(run.questions.map((q) => q.axis).filter(Boolean)));
    const axisRows = axes.map((ax) => {
        const items = run.questions.map((q, i) => ({ q, i })).filter((x) => x.q.axis === ax);
        const ok = items.filter((x) => run.answers[x.i] === x.q.answer).length;
        const pct = Math.round((ok / items.length) * 100);
        return { ax, ok, total: items.length, pct, below: floor ? pct < Math.round(floor * 100) : false };
    });
    const weak = axisRows.filter((r) => r.below);
    const passed = score >= run.pass && weak.length === 0;
    return `
  <section class="head">
    <h1>${passed ? esc(t('exam.passedTitle')) : esc(t('exam.failedTitle'))}</h1>
    <p class="fact">${esc(t('exam.scoreLine', { score, correct, total: run.questions.length, pass: run.pass }))}</p>
    <p class="intro">${passed ? esc(t('exam.passedBody')) : weak.length ? esc(t('exam.axisWeak', { floor: Math.round(floor * 100), axes: weak.map((r) => axisLabel(r.ax)).join('، ') })) : esc(t('exam.retryBody'))}</p>
  </section>
  ${axisRows.length > 1 ? `<section class="block">
    <h2>${esc(t('exam.axisTitle'))}</h2>
    <dl class="facts">
      ${axisRows.map((r) => `<div><dt>${esc(axisLabel(r.ax))}</dt><dd>${esc(t('exam.axisRow', { ok: r.ok, total: r.total, pct: r.pct }))}${r.below ? esc(t('exam.belowFloor')) : ''}</dd></div>`).join('')}
    </dl>
  </section>` : ''}
  <section class="block">
    <h2>${esc(t('exam.reviewTitle'))}</h2>
    <ol class="review">
      ${run.questions.map((q, i) => {
        const mine = run.answers[i];
        const ok = mine === q.answer;
        return `<li class="revcard ${ok ? 'ok' : 'bad'}">
        <p class="qtext"><span class="qnum">${i + 1}</span> ${esc(q.text)}</p>
        <p class="revline"><span class="tag ${ok ? 'ready' : 'soon'}">${ok ? esc(t('exam.answerRight')) : esc(t('exam.answerWrong'))}</span></p>
        ${ok ? '' : `<p class="revline">${esc(t('exam.yourAnswer', { a: mine === null ? t('exam.noAnswer') : q.options[mine] }))}</p>`}
        <p class="revline">${esc(t('exam.rightAnswerLabel'))} <b>${esc(q.options[q.answer])}</b></p>
        ${q.why ? `<p class="why">${esc(q.why)}</p>` : ''}
      </li>`;
      }).join('')}
    </ol>
    <div class="actions">
      <a class="btn primary" href="#/t/${field}/u/${run.unitId}/exam" data-exam-retry>${esc(t('exam.tryAgain'))}</a>
      <a class="btn" href="#/t/${field}/u/${run.unitId}">${esc(t('lesson.backUnit'))}</a>
      <a class="btn" href="#/t/${field}">${esc(t('unit.backTrack'))}</a>
    </div>
  </section>`;
}

// ---------- الشهادات ----------
const LOCALES = { ar: 'ar-EG', en: 'en-GB', fr: 'fr-FR', it: 'it-IT' };
const fmtDate = (iso) => {
    const d = new Date(String(iso) + 'T00:00:00');
    return isNaN(d.getTime()) ? String(iso) : d.toLocaleDateString(LOCALES[lang()] || 'ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
};

function certRequestBody(field, levelId, name) {
    const s = sections.find((x) => x.id === field);
    const t = trackOf(field);
    const levelLabel = levelId === 'field' ? 'شهادة المجال' : levelName(levelId);
    const lines = [
        'طلب شهادة — Golden Union',
        `الاسم: ${name}`,
        `المجال: ${s ? s.title : field}`,
        `المسار: ${t ? t.title : field}`,
        `المستوى: ${levelLabel}`,
        `التاريخ: ${new Date().toISOString().slice(0, 10)}`
    ];
    return lines.join('\n');
}

function verifyPage(code) {
    return `
  <section class="head">
    <h1>${esc(t('track.verifyCert'))}</h1>
    <p class="intro">${esc(t('verify.intro'))}</p>
  </section>
  <section class="block">
    <form id="verifyForm" class="verifyform">
      <label class="field"><span>${esc(t('verify.codeLabel'))}</span><input id="verifyCode" type="text" inputmode="latin" autocomplete="off" spellcheck="false" placeholder="GU-CERT-XXXX-XXXX-XXXX" value="${esc(code || '')}"></label>
      <div class="actions"><button class="btn primary" type="submit">${esc(t('verify.submit'))}</button></div>
    </form>
    <div id="verifyOut" class="verifyout" data-code="${esc(code || '')}"></div>
  </section>
  <a class="back" href="#/">${esc(t('common.home'))}</a>`;
}

function certPage(code) {
    return `
  <section class="head">
    <h1>${esc(t('cert.title'))}</h1>
    <p class="fact">${esc(t('cert.fact'))}</p>
  </section>
  <div id="certOut" data-code="${esc(code || '')}"></div>
  <a class="back" href="#/verify/${esc(code || '')}">${esc(t('cert.verifyLink'))}</a>`;
}

async function initVerify() {
    const out = document.getElementById('verifyOut');
    if (!out) return;
    const code = out.dataset.code;
    if (!code) return;
    out.innerHTML = `<p class="note">${esc(t('verify.checking'))}</p>`;
    const r = await verifyCode(code);
    out.innerHTML = verifyResultHtml(r, code);
}

async function initCert() {
    const out = document.getElementById('certOut');
    if (!out) return;
    const code = out.dataset.code;
    out.innerHTML = `<p class="note">${esc(t('cert.reading'))}</p>`;
    const r = await verifyCode(code);
    if (!r.ok) { out.innerHTML = verifyResultHtml(r, code); return; }
    const e = r.entry;
    const s = sections.find((x) => x.id === e.field);
    const fieldTitle = s ? s.title : e.field;
    const levelLabel = e.level === 'field' ? t('cert.fieldCertFull') : t('cert.levelOf', { level: levelName(e.level) });
    out.innerHTML = `
    <div class="certcard" id="certCard">
      <div class="certhead"><span class="certmark">GU</span><span class="certissuer">Golden Union Group</span></div>
      <p class="certkind">${esc(t('cert.kind'))}</p>
      <p class="certname">${esc(e.name)}</p>
      <p class="certfor">${esc(t('cert.forLevel', { level: levelLabel }))}</p>
      <p class="certtrack">${esc(t('cert.track', { field: fieldTitle }))}</p>
      <p class="certdate">${esc(t('cert.issued', { date: fmtDate(e.issued) }))}</p>
      <div class="certfoot">
        <span class="certcode">${esc(codeLabel(e.code))}</span>
        <span class="certurl">${esc(t('cert.verifyAt', { url: location.origin + location.pathname + '#/verify/' + codeLabel(e.code) }))}</span>
      </div>
    </div>
    <div class="actions"><button class="btn" type="button" data-print>${esc(t('cert.print'))}</button><a class="btn" href="#/verify/${esc(codeLabel(e.code))}">${esc(t('cert.verifyPage'))}</a></div>`;
}

function verifyResultHtml(r, code) {
    if (r.ok) {
        const e = r.entry;
        const s = sections.find((x) => x.id === e.field);
        return `<div class="verifycard ok">
        <p class="vtitle">${esc(t('verify.valid'))}</p>
        <dl class="facts">
          <div><dt>${esc(t('verify.name'))}</dt><dd>${esc(e.name)}</dd></div>
          <div><dt>${esc(t('course.field'))}</dt><dd>${esc(s ? s.title : e.field)}</dd></div>
          <div><dt>${esc(t('course.level'))}</dt><dd>${esc(e.level === 'field' ? t('cert.fieldFull') : levelName(e.level))}</dd></div>
          <div><dt>${esc(t('verify.issued'))}</dt><dd>${esc(fmtDate(e.issued))}</dd></div>
          <div><dt>${esc(t('verify.code'))}</dt><dd>${esc(codeLabel(e.code))}</dd></div>
        </dl>
        <div class="actions"><a class="btn primary" href="#/cert/${esc(codeLabel(e.code))}">${esc(t('verify.view'))}</a></div>
      </div>`;
    }
    const msg = {
        missing: ['verify.missingTitle', 'verify.missingBody'],
        revoked: ['verify.revokedTitle', 'verify.revokedBody'],
        tampered: ['verify.tamperedTitle', 'verify.tamperedBody'],
        net: ['verify.netTitle', 'verify.netBody']
    }[r.reason] || ['verify.errTitle', 'verify.errBody'];
    const msgTitle = t(msg[0]);
    const msgBody = t(msg[1]);
    return `<div class="verifycard ${r.reason === 'net' ? '' : 'bad'}"><p class="vtitle">${esc(msgTitle)}</p><p class="para">${esc(msgBody)}</p></div>`;
}

// رسائل التفعيل بتتقرا من القاموس وقت العرض، عشان تتبع لغة الواجهة الحالية.
const licMsg = () => ({
    refunded: t('lic.refunded'),
    chargeback: t('lic.chargeback'),
    disabled: t('lic.disabled'),
    invalid: t('lic.invalid'),
    retry: t('lic.retry'),
    unconfigured: t('lic.unconfigured')
});

async function handleLicenseSubmit(form) {
    const box = document.getElementById('licState');
    const show = (cls, text) => {
        licPending = { cls: cls || '', text };
        if (!box) return;
        box.hidden = false;
        box.className = `code-result${cls ? ' ' + cls : ''}`;
        box.textContent = text;
    };
    const input = form.querySelector('input[name=key]');
    const btn = form.querySelector('button[type=submit]');
    const key = normKey(input.value);
    if (!key) { show('bad', t('lic.enterCode')); return; }
    show('', t('lic.checking'));
    if (btn) btn.disabled = true;
    const res = await checkLicense(key);
    if (btn) btn.disabled = false;
    const state = applyLicense(key, res);
    if (state === 'valid') {
        const p = planState();
        show('good', t('lic.ok', { extra: p ? t('lic.okUntil', { plan: planLabel(p), date: new Date(p.until).toLocaleDateString(LOCALES[lang()] || 'ar-EG') }) : '' }));
        setTimeout(render, 1200);
        return;
    }
    const msgs = licMsg();
    show('bad', msgs[state] || msgs.retry);
    // بعد القفل بنعيد رسم الصفحة عشان بلوك «اشتراكك شغال» مايفضلش ظاهر وهو مش شغال.
    if (state === 'refunded' || state === 'chargeback' || state === 'disabled' || (state === 'invalid' && revokeInfo())) render();
}

function submitExam(form) {
    const run = examRun;
    if (!run) return;
    run.answers = run.questions.map((q, i) => {
        const sel = form.querySelector(`input[name="q${i}"]:checked`);
        return sel ? Number(sel.value) : null;
    });
    const correct = run.questions.filter((q, i) => run.answers[i] === q.answer).length;
    run.score = Math.round((correct / run.questions.length) * 100);
    run.done = true;
    const p = progOf(run.field);
    const rec = p.exams[run.unitId] || { best: 0, attempts: [] };
    rec.attempts.push({ at: new Date().toISOString(), score: run.score, passed: run.score >= run.pass });
    rec.best = Math.max(rec.best, run.score);
    p.exams[run.unitId] = rec;
    setProg(run.field, p);
    render();
}

function notFound() {
    return `<section class="head"><h1>${esc(t('nf.title'))}</h1><p class="intro">${esc(t('nf.body'))}</p></section>
  <a class="back" href="#/">${esc(t('nf.back'))}</a>`;
}

// ---------- التفاعل ----------
app.addEventListener('click', (e) => {
    const country = e.target.closest('[data-country]');
    if (country) {
        state.country = country.dataset.country;
        state.q = '';
        store.set('gu.country', state.country);
        render();
        return;
    }
    const copy = e.target.closest('[data-copy]');
    if (copy) {
        const code = copy.closest('.codebox').querySelector('code');
        const text = code ? code.textContent : '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => { copy.textContent = t('common.copied'); setTimeout(() => { copy.textContent = t('common.copy'); }, 1500); }).catch(() => {});
        }
        return;
    }
    const opt = e.target.closest('.opt');
    if (opt) {
        const box = opt.closest('.quiz');
        if (!box) return; // خيارات الامتحان مش كويز مكتوب، ليها معالجها لوحدها
        const answer = Number(opt.dataset.a);
        const chosen = Number(opt.dataset.o);
        box.querySelectorAll('.opt').forEach((b) => {
            b.classList.remove('correct', 'wrong');
            if (Number(b.dataset.o) === answer) b.classList.add('correct');
        });
        if (chosen !== answer) opt.classList.add('wrong');
        const why = box.querySelector('.why');
        if (why) why.hidden = false;
        return;
    }
    const doneBtn = e.target.closest('[data-done]');
    if (doneBtn) {
        const [courseId, idx] = doneBtn.dataset.done.split(':');
        toggleDone(courseId, Number(idx));
        render();
        return;
    }
    const unplan = e.target.closest('[data-unplan]');
    if (unplan) {
        store.del('gu.plan');
        render();
        return;
    }
    const topay = e.target.closest('[data-topay]');
    if (topay) {
        const [kind, id] = topay.dataset.topay.split(':');
        const form = app.querySelector('[data-buyerform]');
        if (form) {
            const name = form.querySelector('[name=name]').value.trim();
            const phone = form.querySelector('[name=phone]').value.trim();
            if (!name || !phone) {
                const note = form.querySelector('.form-note');
                if (note) { note.textContent = t('checkout.needContact'); note.style.color = '#a33a2a'; }
                return;
            }
            store.set('gu.buyer', { name, phone });
        }
        location.hash = `#/pay/${kind}/${id}`;
        return;
    }
    const copynum = e.target.closest('[data-copynum]');
    if (copynum) {
        const num = copynum.dataset.copynum;
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(num).then(() => {
                copynum.textContent = t('common.copied');
                setTimeout(() => { copynum.textContent = t('pay.copyNum'); }, 1600);
            }).catch(() => {});
        }
        return;
    }
    const sendorder = e.target.closest('[data-sendorder]');
    if (sendorder) {
        const [kind, id] = sendorder.dataset.sendorder.split(':');
        const item = itemOf(kind, id);
        const form = app.querySelector('[data-payform]');
        const result = app.querySelector('.code-result');
        if (!item || !form) return;
        const name = form.querySelector('[name=name]').value.trim();
        const phone = form.querySelector('[name=phone]').value.trim();
        const ref = form.querySelector('[name=ref]').value.trim();
        if (!name || !phone || !ref) {
            result.hidden = false;
            result.className = 'code-result bad';
            result.textContent = t('pay.needFields');
            return;
        }
        const orderId = 'GU-ORD-' + Math.random().toString(36).slice(2, 7).toUpperCase();
        const amountText = fmt(item.amount);
        const orders = store.get('gu.orders', []);
        orders.push({ id: orderId, title: item.title, amountText, ref, name, phone, at: new Date().toISOString(), status: 'pending', kind, itemId: id });
        store.set('gu.orders', orders);
        store.set('gu.buyer', { name, phone });
        const lines = [
            `طلب جديد — ${orderId}`,
            `• الطلب: ${item.title}`,
            `• السعر: ${amountText}`,
            `• البلد: ${countryLabel()}`,
            `• الاسم: ${name}`,
            `• الموبايل: ${phone}`,
            `• مرجع التحويل: ${ref}`,
            `• الحالة: قيد المراجعة`
        ].join('\n');
        window.open(`https://wa.me/201133149420?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
        result.hidden = false;
        result.className = 'code-result good';
        result.textContent = t('pay.sent');
        setTimeout(() => { location.hash = '#/orders'; }, 900);
        return;
    }
});

let certAsk = null;
app.addEventListener('click', (e) => {
    const lesson = e.target.closest('[data-lesson]');
    if (lesson) {
        const [unitId, lessonId] = lesson.dataset.lesson.split(':');
        toggleLesson(lesson.dataset.field, unitId, lessonId);
        render();
        return;
    }
    const req = e.target.closest('[data-cert-request]');
    if (req) {
        certAsk = { field: req.dataset.field, level: req.dataset.level };
        const form = document.getElementById('certForm');
        if (form) {
            form.hidden = false;
            const input = form.querySelector('#certName');
            if (input) input.focus();
            form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }
    const retry = e.target.closest('[data-exam-retry]');
    if (retry) {
        examRun = null;
        setTimeout(render, 0);
        return;
    }
    const print = e.target.closest('[data-print]');
    if (print) { window.print(); return; }
});
app.addEventListener('input', (e) => {
    if (e.target.id !== 'countrySearch') return;
    state.q = e.target.value;
    const ul = app.querySelector('.countrylist');
    if (ul) ul.innerHTML = countryListHtml();
});

app.addEventListener('submit', (e) => {
    const examForm = e.target.closest('#examForm');
    if (examForm) {
        e.preventDefault();
        submitExam(examForm);
        return;
    }
    const verifyForm = e.target.closest('#verifyForm');
    if (verifyForm) {
        e.preventDefault();
        const val = verifyForm.querySelector('#verifyCode').value;
        location.hash = '#/verify/' + encodeURIComponent(normCode(val));
        setTimeout(() => { if (location.hash.indexOf('#/verify') === 0) initVerify(); }, 30);
        return;
    }
    const certForm = e.target.closest('#certForm');
    if (certForm) {
        e.preventDefault();
        const name = (certForm.querySelector('#certName').value || '').trim();
        if (!name || !certAsk) return;
        const text = certRequestBody(certAsk.field, certAsk.level, name);
        window.open(`https://wa.me/201133149420?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        return;
    }
    const redeemForm = e.target.closest('[data-redeemform]');
    if (redeemForm) {
        e.preventDefault();
        handleRedeem(redeemForm);
        return;
    }
});


// ---------- بوابة التسجيل ----------
// مفيش أي واجهة قبل الحساب: التطبيق بيقف على شاشة التسجيل، والبلد جزء من التسجيل.
const gate = { ready: false, user: null, country: null, mode: 'signup', err: '', busy: false, busyNote: '', email: '', unknownProfile: false };

function countryOptions(selected) {
    const list = countries.slice().sort((a, b) => a.ar.localeCompare(b.ar, 'ar'));
    return `<option value="">${esc(t('gate.pick'))}</option>`
        + list.map((c) => `<option value="${esc(c.c)}"${c.c === selected ? ' selected' : ''}>${esc(lang() === 'ar' ? c.ar : (c.en || c.ar))}</option>`).join('');
}

function renderGate() {
    // سؤال البلد بيظهر بس لما نكون قارنا ملف الحساب فعلاً ولقيناه من غير بلد.
    const needsCountry = !!(gate.user && !gate.country && !gate.unknownProfile);
    const isUp = gate.mode === 'signup';
    document.body.classList.add('gated');
    app.innerHTML = `
  <section class="head">
    <h1>${esc(t(needsCountry ? 'gate.countryTitle' : 'gate.title'))}</h1>
    <p class="intro">${esc(t(needsCountry ? 'gate.countryIntro' : 'gate.intro'))}</p>
  </section>
  <section class="block acct">
    ${needsCountry ? '' : `<div class="accttabs" role="tablist">
      <button type="button" class="accttab${isUp ? ' on' : ''}" id="gateUp" role="tab" aria-selected="${isUp}">${esc(t('account.signup'))}</button>
      <button type="button" class="accttab${isUp ? '' : ' on'}" id="gateIn" role="tab" aria-selected="${!isUp}">${esc(t('account.signin'))}</button>
    </div>`}
    ${gate.err ? `<p class="acctmsg err">${esc(gate.err)}</p>` : ''}
    ${gate.unknownProfile ? `<p class="acctmsg err">${esc(t('auth.profileFail'))}</p>
    <div class="actions"><button class="btn primary" type="button" id="gateRetry">${esc(t('common.retry'))}</button></div>` : ''}
    <form id="gateForm" class="acctform" novalidate${gate.unknownProfile ? ' hidden' : ''}>
      ${(!needsCountry && isUp) ? `<label class="field"><span>${esc(t('account.name'))}</span><input type="text" name="name" autocomplete="name" maxlength="60"></label>` : ''}
      ${needsCountry ? '' : `<label class="field"><span>${esc(t('account.email'))}</span><input type="email" name="email" autocomplete="email" required inputmode="email" dir="ltr" value="${esc(gate.email || '')}"></label>
      <label class="field"><span>${esc(t('account.password'))}</span><input type="password" name="password" autocomplete="${isUp ? 'new-password' : 'current-password'}" required minlength="6" dir="ltr"></label>`}
      ${(needsCountry || isUp) ? `<label class="field"><span>${esc(t('gate.country'))}</span>
        <select name="country" required>${countryOptions(gate.country || '')}</select>
        <small class="note">${esc(t('gate.countryHint'))}</small>
      </label>` : ''}
      <div class="actions"><button class="btn primary" type="submit"${gate.busy ? ' disabled' : ''}>${esc(needsCountry ? t('gate.save') : (isUp ? t('account.doSignup') : t('account.doSignin')))}</button></div>
      <p class="acctmsg" id="gateBusy" role="status" aria-live="polite"${gate.busy ? '' : ' hidden'}>${esc(gate.busyNote || t('auth.working'))}</p>
    </form>
  </section>`;
    const form = document.getElementById('gateForm');
    if (form) form.addEventListener('submit', onGateSubmit);
    const up = document.getElementById('gateUp');
    if (up) up.addEventListener('click', () => { gate.mode = 'signup'; gate.err = ''; renderGate(); });
    const inn = document.getElementById('gateIn');
    if (inn) inn.addEventListener('click', () => { gate.mode = 'signin'; gate.err = ''; renderGate(); });
    const retry = document.getElementById('gateRetry');
    if (retry) retry.addEventListener('click', () => { gate.unknownProfile = false; bootGate(); });
}

// قراءة ملف الحساب: محاولتين، والفشل معناه "معرفناش" مش "مفيش بلد".
async function readProfile(uid) {
    for (let i = 0; i < 2; i++) {
        const prof = await loadProfile(uid).catch(() => null);
        if (prof) return prof;
        if (i === 0) await new Promise((r) => setTimeout(r, 700));
    }
    return null;
}

function openApp() {
    document.body.classList.remove('gated');
    render();
}

async function onGateSubmit(ev) {
    ev.preventDefault();
    if (gate.busy) return;
    const form = ev.currentTarget;
    const country = (form.country && form.country.value) || '';
    const needsCountry = !!(gate.user && !gate.country) || gate.mode === 'signup';
    if (needsCountry && !country) { gate.err = t('gate.needCountry'); renderGate(); return; }
    const typedEmail = ((form.email && form.email.value) || '').trim();
    if (typedEmail) gate.email = typedEmail;
    gate.busy = true; gate.err = ''; gate.busyNote = ''; renderGate();
    // الشكل بيفضل شغال بس السيرفر بيمطّل: بعد ٦ ثواني نقول للمستخدم إننا لسه بنحاول
    // بدل ما يفضل قاعد على زرار مقفول من غير أي كلام.
    const slowTimer = setTimeout(() => {
        if (!gate.busy) return;
        gate.busyNote = t('auth.slow');
        const el = document.getElementById('gateBusy');
        if (el) { el.textContent = gate.busyNote; el.hidden = false; }
    }, 6000);
    try {
        if (gate.user && !gate.country) {
            await withTimeout(saveCountry(gate.user.uid, country), 15000);
            gate.country = country;
            state.accountCountry = country;
            try { await syncProgress(); } catch (e) { /* المزامنة هتحصل في أول زيارة تانية */ }
            gate.busy = false; clearTimeout(slowTimer); gate.busyNote = '';
            openApp();
            return;
        }
        const email = ((form.email && form.email.value) || '').trim();
        const password = (form.password && form.password.value) || '';
        const name = ((form.name && form.name.value) || '').trim();
        if (!email || !password) { gate.busy = false; clearTimeout(slowTimer); gate.busyNote = ''; gate.err = t('auth.missing'); renderGate(); return; }
        const res = gate.mode === 'signup'
            ? await withTimeout(signUp(email, password, name, country), 25000)
            : await withTimeout(signIn(email, password), 25000);
        if (!res.ok) { gate.busy = false; clearTimeout(slowTimer); gate.busyNote = ''; gate.err = t(res.key); renderGate(); return; }
        gate.user = currentUser();
        if (gate.mode === 'signup') {
            await withTimeout(saveCountry(gate.user.uid, country), 15000);
            gate.country = country;
        } else {
            const prof = await withTimeout(readProfile(gate.user.uid), 20000);
    state.profile = prof;
            if (!prof) { gate.busy = false; clearTimeout(slowTimer); gate.busyNote = ''; gate.err = t('auth.generic'); renderGate(); return; }
            gate.country = prof.country || null;
        }
        gate.busy = false; clearTimeout(slowTimer); gate.busyNote = '';
        if (!gate.country) { renderGate(); return; }
        state.accountCountry = gate.country;
        try { state.claims = await withTimeout(accountClaims(), 15000); } catch (e) { state.claims = null; }
        openApp();
    } catch (e) {
        gate.busy = false; clearTimeout(slowTimer); gate.busyNote = '';
        gate.err = isTimeout(e) ? t('auth.timeout') : t('auth.generic');
        renderGate();
    }
}

// تفعيل الكود: بيتقفل ويتحط على الحساب في دفعة واحدة، والقواعد بتتحقق على السيرفر.
async function handleRedeem(form) {
    const result = form.parentElement.querySelector('.code-result');
    const input = form.querySelector('input[name=code]');
    const btn = form.querySelector('button[type=submit]');
    const raw = ((input && input.value) || '').trim();
    const show = (cls, text) => {
        if (!result) return;
        result.hidden = false;
        result.className = 'code-result' + (cls ? ' ' + cls : '');
        result.textContent = text;
    };
    if (raw.replace(/[^A-Za-z0-9]/g, '').length < 8) { show('bad', t('redeem.badFormat')); return; }
    if (btn) btn.disabled = true;
    show('', t('common.loading'));
    try {
        const res = await redeemCode(raw);
        if (res.ok) {
            const u = currentUser();
            if (u) {
                state.profile = await readProfile(u.uid);
                try { state.claims = await accountClaims(true); } catch (e) { /* المطالبات مش شرط */ }
            }
            show('good', t('redeem.done'));
            setTimeout(render, 900);
            return;
        }
        const map = {
            code_used: 'redeem.used',
            code_other_account: 'redeem.otherAccount',
            code_not_found: 'redeem.notFound',
            code_expired: 'redeem.expired',
            bad_code_format: 'redeem.badFormat',
            no_user: 'redeem.signIn'
        };
        show('bad', t(map[res.error] || 'redeem.retry'));
    } catch (e) {
        show('bad', t('redeem.retry'));
    } finally {
        if (btn) btn.disabled = false;
    }
}

async function bootGate() {
    // مفيش أي صفحة بتترسم قبل ما نعرف حالة الجلسة: شاشة تحميل محايدة بس،
    // وكل خطوة ليها سقف زمني عشان ما نعلّقش على "ثانية واحدة" للأبد.
    gate.ready = false;
    gate.unknownProfile = false;
    render();
    let s = null;
    try { s = await withTimeout(restoreSession(), 8000); } catch (e) { s = null; }
    gate.ready = true;
    if (!s || !s.user) { render(); return; } // زائر من غير جلسة: البوابة على طول
    gate.user = s.user;
    let prof = null;
    try { prof = await withTimeout(readProfile(s.user.uid), 20000); } catch (e) { prof = null; }
    state.profile = prof;
    if (!prof) { gate.unknownProfile = true; render(); return; } // فشل قراءة مش "مفيش بلد"
    gate.country = prof.country || null;
    if (gate.country) {
        state.accountCountry = gate.country;
        try { state.claims = await withTimeout(accountClaims(), 15000); } catch (e) { state.claims = null; }
        openApp();
    } else {
        render();
    }
}

function render() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (!gate.ready) {
        // شاشة تحميل محايدة: مفيش صفحة ولا بوابة، والناف بار مخفي لحد ما نعرف الجلسة.
        document.body.classList.add('gated');
        app.innerHTML = `<section class="head"><p class="intro">${esc(t('common.loading'))}</p></section>`;
        return;
    }
    if (!gate.user || !gate.country) { renderGate(); return; }
    if (parts[0] !== 'unlock') licPending = null;
    if (parts[0] === 't' && parts[1] && fieldMeta[parts[1]] && !isLoaded(parts[1])) {
        app.innerHTML = `<section class="head"><h1>${esc(t('loading.track'))}</h1><p class="intro">${esc(t('common.loading'))}</p></section>`;
        loadTrack(parts[1]).then(render);
        return;
    }
    if (parts[0] === 't' && parts[1] && parts[2] === 'u' && parts[4] === 'exam') {
        const tr = trackOf(parts[1]);
        const fu = tr ? findUnit(tr, parts[3]) : null;
        if (fu && getBank(parts[1], fu.level.id) === null) {
            app.innerHTML = `<section class="head"><h1>${esc(t('loading.exam'))}</h1><p class="intro">${esc(t('common.loading'))}</p></section>`;
            loadBank(parts[1], fu.level.id).then(render);
            return;
        }
    }
    let html;
    let tab = 'home';
    if (parts.length === 0) {
        html = home();
    } else if (parts[0] === 'account') {
        html = accountPage();
    } else if (parts[0] === 'developer') {
        html = developerPage(); tab = 'developer';
    } else if (parts[0] === 'unlock') {
        html = unlockPage(); tab = 'subscribe';
    } else if (parts[0] === 'subscribe') {
        html = plansPage(); tab = 'subscribe';
    } else if (parts[0] === 'pay' && parts[1] && parts[2]) {
        html = payPage(parts[1], parts[2]); tab = parts[1] === 'p' ? 'subscribe' : 'store';
    } else if (parts[0] === 'orders') {
        html = ordersPage(); tab = 'subscribe';
    } else if (parts[0] === 'country') {
        html = countryPage();
    } else if (parts[0] === 'store') {
        html = storePage(); tab = 'store';
    } else if (parts[0] === 'book' && parts[1]) {
        html = bookPage(parts[1]); tab = 'store';
    } else if (parts[0] === 'checkout' && parts[1] && parts[2]) {
        html = checkoutPage(parts[1], parts[2]); tab = parts[1] === 'p' ? 'subscribe' : 'store';
    } else if (parts[0] === 'lab' && parts[1]) {
        const lab = labById(parts[1]);
        html = lab ? renderLab(lab.id) : notFound();
    } else if (parts[0] === 'tracks') {
        html = tracksPage(); tab = 'tracks';
    } else if (parts[0] === 't' && parts[1] && parts[2] === 'u' && parts[3] && parts[4] === 'l' && parts[5]) {
        html = trackLessonPage(parts[1], parts[3], parts[5]); tab = 'tracks';
    } else if (parts[0] === 't' && parts[1] && parts[2] === 'u' && parts[3] && parts[4] === 'exam') {
        html = examPage(parts[1], parts[3]); tab = 'tracks';
    } else if (parts[0] === 't' && parts[1] && parts[2] === 'u' && parts[3]) {
        html = unitPage(parts[1], parts[3]); tab = 'tracks';
    } else if (parts[0] === 't' && parts[1]) {
        html = trackPage(parts[1]); tab = 'tracks';
    } else if (parts[0] === 'verify') {
        html = verifyPage(parts[1] ? decodeURIComponent(parts[1]) : '');
    } else if (parts[0] === 'cert' && parts[1]) {
        html = certPage(decodeURIComponent(parts[1]));
    } else if (parts[0] === 's' && parts[1]) {
        html = sectionPage(parts[1]);
    } else if (parts[0] === 'c' && parts[1] && parts[2] === 'e' && parts[3] !== undefined) {
        html = episodePage(parts[1], Number(parts[3]));
    } else if (parts[0] === 'c' && parts[1] && parts[2] === 'l' && parts[3] !== undefined) {
        html = lessonPage(parts[1], Number(parts[3]));
    } else if (parts[0] === 'c' && parts[1] && seriesById(parts[1])) {
        html = seriesPage(parts[1]);
    } else if (parts[0] === 'c' && parts[1]) {
        html = coursePage(parts[1]);
    } else {
        html = notFound();
    }
    app.innerHTML = html;
    document.querySelectorAll('.tabbar a').forEach((a) => {
        const on = a.dataset.tab === tab;
        a.classList.toggle('active', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    // علامة ظاهرة إن فيه تقدم لسه متزامنش: من غيرها المستخدم مش شايف إن فيه حاجة مستنية.
    const acctChip = document.getElementById('accountChip');
    if (acctChip) {
        const pend = pendingSync();
        acctChip.classList.toggle('pending', pend);
        const label = pend ? `${t('account.aria')} - ${t('account.pendingShort')}` : t('account.aria');
        acctChip.setAttribute('aria-label', label);
        acctChip.setAttribute('title', label);
    }
    const chip = document.getElementById('countryChip');
    if (chip) chip.innerHTML = `<span>${esc(countryLabel())}</span><span class="chip-cur">${esc(curShort())}</span>`;
    window.scrollTo(0, 0);
    if (parts[0] === 'lab' && parts[1] && labById(parts[1])) initLab(parts[1]);
    if (parts[0] === 'c' && parts[2] === 'e') initEpisode();
    if (parts[0] === 't' && parts[2] === 'u' && parts[4] === 'l') initEpisode();
    if (parts[0] === 'verify') initVerify();
    if (parts[0] === 'cert') initCert();
    if (parts[0] === 'account') initAccount();
    document.title = (app.querySelector('h1') || {}).textContent || t('app.title');
}

window.addEventListener('hashchange', render);
applyLang();
// مشغّل الدرس المدفوع: بيطلب رابط موقّع من الدالة، وبيعرضه في مشغّل واحد.
// لو الحساب مش مستحق، بيظهر قفل بسعر السوق اللي على الحساب ولينك الباقات.
function wirePremiumPlayer() {
    document.addEventListener('click', async (ev) => {
        const btn = ev.target && ev.target.closest ? ev.target.closest('[data-premium-play]') : null;
        if (!btn) return;
        const wrap = btn.closest('#player');
        const key = wrap && wrap.dataset.premium;
        if (!wrap || !key || wrap.dataset.busy) return;
        wrap.dataset.busy = '1';
        btn.disabled = true;
        let res = null;
        try {
            const tok = await idToken();
            if (!tok) throw new Error('no_token');
            res = await fetch(LESSON_FN, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tok}` },
                body: JSON.stringify({ lesson: key })
            });
        } catch (e) { res = null; }
        let body = null;
        try { body = res ? await res.json() : null; } catch (e) { body = null; }
        if (res && res.ok && body && body.url) {
            wrap.innerHTML = `<video class="player-frame" controls autoplay playsinline preload="metadata" src="${esc(body.url)}"></video>`;
            wrap.classList.add('playing');
            return;
        }
        const price = (() => { try { return fmt(market().plans[0]); } catch (e) { return ''; } })();
        wrap.outerHTML = `<div class="player-state locked">
      <p class="ps-title">${esc(t('lesson.lockedTitle'))}</p>
      <p>${esc(t('lesson.lockedBody2'))}</p>
      ${price ? `<p class="note">${esc(price)}</p>` : ''}
      <div class="actions"><a class="btn primary" href="#/subscribe">${esc(t('common.seePlans'))}</a><a class="btn" href="#/unlock">${esc(t('common.haveCode'))}</a></div>
    </div>`;
    });
}

wirePremiumPlayer();
bootGate();
initLicense();

const langSel = document.getElementById('langSel');
if (langSel) {
    langSel.addEventListener('change', () => {
        setLang(langSel.value);
        applyLang();
        render();
    });
}

if ('serviceWorker' in navigator) {
    // لما نسخة جديدة تاخد التحكم، الصفحة بتعمل تحديث واحد عشان المستخدم يشوف أحدث نسخة.
    const hadController = !!navigator.serviceWorker.controller;
    let reloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || reloading) return;
        reloading = true;
        window.location.reload();
    });
    window.addEventListener('load', () => {
        // updateViaCache: 'none' — المتصفح يسأل عن sw.js من الشبكة كل مرة، فالنشر الجديد
        // يوصل فورًا بدل ما يستنى عشر دقايق كاش.
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).catch(() => {});
    });
}
