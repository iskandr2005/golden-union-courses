// ---------- الحساب ----------
// التطبيق شغال من غير حساب خالص. التقدم بيتحفظ على الجهاز أول، والحساب وظيفته
// إن التقدم يتبع المتعلم على أي جهاز تاني. عشان كده Firebase مش بيتحمّل غير لما
// حد يفتح شاشة الحساب - يعني فتح التطبيق أوفلاين مش محتاج نت.

import { firebaseConfig } from './firebase-config.js?v=20261213231000';
import { lang } from './i18n.js?v=20261213231000';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.5/';
const PROG_PREFIX = 'gu.prog.';
const PENDING_KEY = 'gu.sync.pending';

let loading = null;
let mods = null;
let appRef = null;
let authRef = null;
let dbRef = null;

export const user = () => (authRef ? authRef.currentUser : null);
export const isLoaded = () => !!authRef;

// بيحمّل SDK مرة واحدة، وبس لما نحتاجه.
export function initAuth() {
    if (loading) return loading;
    loading = (async () => {
        const [appMod, authMod, dbMod] = await Promise.all([
            import(`${SDK}firebase-app.js`),
            import(`${SDK}firebase-auth.js`),
            import(`${SDK}firebase-firestore.js`)
        ]);
        // getApp() بيرمي استثناء لو مفيش app، فبنسأل getApps الأول.
        const existing = appMod.getApps ? appMod.getApps() : [];
        appRef = existing && existing.length ? existing[0] : appMod.initializeApp(firebaseConfig);
        authRef = authMod.getAuth(appRef);
        dbRef = dbMod.getFirestore(appRef);
        try { await authMod.setPersistence(authRef, authMod.browserLocalPersistence); } catch (e) { /* الوضع الخاص */ }
        mods = { appMod, authMod, dbMod };
        return mods;
    })();
    // لو التحميل فشل (نت واقف مثلًا) بنصفّر الحالة عشان المحاولة الجاية تشتغل.
    loading = loading.catch((e) => { loading = null; throw e; });
    return loading;
}

// ---------- التقدم المحلي ----------
export function localProgress() {
    const out = {};
    try {
        for (let i = 0; i < localStorage.length; i += 1) {
            const key = localStorage.key(i);
            if (!key || key.indexOf(PROG_PREFIX) !== 0) continue;
            const field = key.slice(PROG_PREFIX.length);
            try { out[field] = JSON.parse(localStorage.getItem(key)) || { lessons: {}, exams: {} }; } catch (e) { /* سطر تالف */ }
        }
    } catch (e) { /* التخزين مقفول */ }
    return out;
}

export function applyProgress(map) {
    try {
        Object.keys(map || {}).forEach((field) => {
            localStorage.setItem(`${PROG_PREFIX}${field}`, JSON.stringify(map[field]));
        });
    } catch (e) { /* التخزين مقفول */ }
}

// الدمج: الدروس اللي خلصت بتتجمع (مفيش حاجة بتتمسح)، والامتحان بياخد أعلى نتيجة،
// والمحاولات بتتجمع من غير تكرار. التاريخ الأقدم للدرس بيفضل، لأنه تاريخ التعلم الحقيقي.
export function mergeProgress(a, b) {
    const out = {};
    const fields = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
    fields.forEach((field) => {
        const A = (a || {})[field] || {};
        const B = (b || {})[field] || {};
        const lessons = Object.assign({}, A.lessons || {});
        Object.keys(B.lessons || {}).forEach((k) => {
            const cur = lessons[k];
            const next = B.lessons[k];
            if (cur === undefined || cur === null) lessons[k] = next;
            else lessons[k] = Math.min(Number(cur) || 0, Number(next) || 0);
        });
        const exams = {};
        const units = new Set([...Object.keys(A.exams || {}), ...Object.keys(B.exams || {})]);
        units.forEach((unitId) => {
            const x = (A.exams || {})[unitId] || { best: 0, attempts: [] };
            const y = (B.exams || {})[unitId] || { best: 0, attempts: [] };
            const attempts = (x.attempts || []).slice();
            (y.attempts || []).forEach((at) => {
                if (!attempts.some((z) => z && z.at === at.at && z.score === at.score)) attempts.push(at);
            });
            attempts.sort((p, q) => String((p && p.at) || '').localeCompare(String((q && q.at) || '')));
            exams[unitId] = { best: Math.max(Number(x.best) || 0, Number(y.best) || 0), attempts };
        });
        out[field] = { lessons, exams };
    });
    return out;
}

export function progressSummary(map) {
    let lessons = 0;
    let exams = 0;
    Object.keys(map || {}).forEach((field) => {
        lessons += Object.keys((map[field] || {}).lessons || {}).length;
        exams += Object.keys((map[field] || {}).exams || {}).length;
    });
    return { lessons, exams };
}

// البلد بيتحفظ في أول كتابة للملف نفسه، عشان القواعد ترفض أي ملف من غير بلد.
let pendingCountry = null;
export const setPendingCountry = (c) => { pendingCountry = c || null; };

export const pendingSync = () => {
    try { return localStorage.getItem(PENDING_KEY) === '1'; } catch (e) { return false; }
};
function setPending(on) {
    try {
        if (on) localStorage.setItem(PENDING_KEY, '1');
        else localStorage.removeItem(PENDING_KEY);
    } catch (e) { /* ignore */ }
}

// ---------- المزامنة ----------
// بتقرا النسخة اللي على السيرفر، بتدمجها مع المحلية، وبترفع الناتج.
// لو النت واقف: التقدم بيفضل محلي والعلامة بتفضل إن فيه حاجة مستنية تطلع.
export async function syncProgress() {
    const { dbMod } = await initAuth();
    const u = authRef.currentUser;
    if (!u) return { ok: false, reason: 'signed-out' };
    const ref = dbMod.doc(dbRef, 'users', u.uid);
    const local = localProgress();
    let remote = {};
    let existed = false;
    try {
        const snap = await dbMod.getDoc(ref);
        if (snap.exists()) {
            existed = true;
            remote = (snap.data() || {}).progress || {};
        }
    } catch (e) {
        setPending(true);
        return { ok: false, reason: 'offline' };
    }
    const merged = mergeProgress(local, remote);
    applyProgress(merged);
    const now = new Date().toISOString();
    const payload = {
        email: u.email || '',
        name: u.displayName || '',
        lang: lang(),
        lastSeenAt: now,
        createdAt: existed ? ((remote && remote.createdAt) || now) : now,
        progress: merged
    };
    if (pendingCountry) {
        payload.country = pendingCountry;
        payload.countrySetAt = now;
    }
    // لو الملف فيه تاريخ إنشاء من السيرفر بنجيبه من الدوك نفسه
    if (existed) {
        try {
            const snap = await dbMod.getDoc(ref);
            const data = (snap.exists() && snap.data()) || {};
            if (data.createdAt) payload.createdAt = data.createdAt;
            if (data.name) payload.name = data.name || payload.name;
        } catch (e) { /* اختياري */ }
    }
    try {
        await dbMod.setDoc(ref, payload, { merge: true });
        setPending(false);
        return { ok: true, merged, existed };
    } catch (e) {
        setPending(true);
        return { ok: false, reason: 'write-failed', message: String((e && e.code) || e) };
    }
}

// ---------- الدخول والتسجيل ----------
function friendly(e) {
    const code = String((e && (e.code || e.message)) || '');
    if (code.indexOf('email-already-in-use') >= 0) return 'auth.emailInUse';
    if (code.indexOf('invalid-email') >= 0) return 'auth.invalidEmail';
    if (code.indexOf('weak-password') >= 0) return 'auth.weakPassword';
    if (code.indexOf('wrong-password') >= 0 || code.indexOf('invalid-credential') >= 0) return 'auth.wrongPassword';
    if (code.indexOf('user-not-found') >= 0) return 'auth.noUser';
    if (code.indexOf('too-many-requests') >= 0) return 'auth.tooMany';
    if (code.indexOf('network') >= 0 || code.indexOf('unavailable') >= 0) return 'auth.offline';
    if (code.indexOf('missing-email') >= 0 || code.indexOf('missing-password') >= 0) return 'auth.missing';
    return 'auth.generic';
}

export async function signUp(email, password, name, country) {
    const { authMod } = await initAuth();
    try {
        const cred = await authMod.createUserWithEmailAndPassword(authRef, email, password);
        if (name) { try { await authMod.updateProfile(cred.user, { displayName: name }); } catch (e) { /* اختياري */ } }
        setPendingCountry(country || null);
        const sync = await syncProgress();
        setPendingCountry(null);
        try { await authMod.sendEmailVerification(cred.user); } catch (e) { /* الإيميل مش شرط للدخول */ }
        return { ok: true, sync };
    } catch (e) {
        return { ok: false, key: friendly(e) };
    }
}

export async function signIn(email, password) {
    const { authMod } = await initAuth();
    try {
        await authMod.signInWithEmailAndPassword(authRef, email, password);
        const sync = await syncProgress();
        return { ok: true, sync };
    } catch (e) {
        return { ok: false, key: friendly(e) };
    }
}

export async function signOutUser() {
    const { authMod } = await initAuth();
    await authMod.signOut(authRef);
    return { ok: true };
}

export async function resetPassword(email) {
    const { authMod } = await initAuth();
    try {
        await authMod.sendPasswordResetEmail(authRef, email);
        return { ok: true };
    } catch (e) {
        return { ok: false, key: friendly(e) };
    }
}

export async function resendVerify() {
    const { authMod } = await initAuth();
    const u = authRef.currentUser;
    if (!u) return { ok: false, key: 'auth.generic' };
    try {
        await authMod.sendEmailVerification(u);
        return { ok: true };
    } catch (e) {
        return { ok: false, key: friendly(e) };
    }
}

// ---------- بيانات الحساب ----------
// البلد بيتحفظ مع الحساب مرة واحدة وقت التسجيل، ومش بيتقرا من المتصفح تاني.
// توكن Firebase للمستخدم الحالي: بيتاخد لحظة الاستخدام، ومش بيتخزن في أي مكان.
export async function idToken() {
    await initAuth();
    const u = authRef.currentUser;
    if (!u) return null;
    try { return await u.getIdToken(); } catch (e) { return null; }
}

// مطالبات الحساب (premium_until وغيره) بتيجي من التوكن نفسه، مش من المتصفح.
export async function accountClaims() {
    await initAuth();
    const u = authRef.currentUser;
    if (!u) return null;
    try {
        const r = await u.getIdTokenResult();
        return r && r.claims ? r.claims : null;
    } catch (e) { return null; }
}

// كود الشراء: بنقفل الكود وبنحط premium_until في نفس الدفعة، والقواعد على السيرفر
// هي اللي بتتحقق إن الكود للحساب ده، مستعملش، والصلاحية مساوية لمدته.
export async function redeemCode(rawCode) {
    await initAuth();
    const u = authRef.currentUser;
    if (!u) return { ok: false, error: 'no_user' };
    const code = String(rawCode || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (code.length < 8 || code.length > 40) return { ok: false, error: 'bad_code_format' };
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
    const hash = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    const mod = await import(`${SDK}firebase-firestore.js`);
    const codeRef = mod.doc(dbRef, 'codes', hash);
    let snap = null;
    try { snap = await mod.getDoc(codeRef); } catch (e) { return { ok: false, error: 'code_not_found' }; }
    if (!snap || !snap.exists()) return { ok: false, error: 'code_not_found' };
    const data = snap.data() || {};
    if (data.used) return { ok: false, error: 'code_used' };
    if (data.uid && data.uid !== u.uid) return { ok: false, error: 'code_other_account' };
    if (data.expiresAt && new Date(data.expiresAt.toDate ? data.expiresAt.toDate() : data.expiresAt).getTime() < Date.now()) {
        return { ok: false, error: 'code_expired' };
    }
    const days = Number(data.days || 365);
    const until = new Date(Date.now() + days * 86400000);
    const batch = mod.writeBatch(dbRef);
    batch.update(mod.doc(dbRef, 'users', u.uid), { premium_until: until, lastCodeId: hash });
    batch.update(codeRef, { used: true, usedAt: mod.serverTimestamp(), usedBy: u.uid });
    try { await batch.commit(); } catch (e) { return { ok: false, error: 'refused' }; }
    return { ok: true, until };
}

export async function loadProfile(uid) {
    await initAuth();
    const mod = await import(`${SDK}firebase-firestore.js`);
    const snap = await mod.getDoc(mod.doc(dbRef, 'users', uid));
    return snap.exists() ? snap.data() : null;
}

export async function saveCountry(uid, country) {
    await initAuth();
    const mod = await import(`${SDK}firebase-firestore.js`);
    await mod.setDoc(mod.doc(dbRef, 'users', uid), { country, countrySetAt: mod.serverTimestamp() }, { merge: true });
    return { ok: true };
}

// بيسترجع الجلسة اللي على الجهاز (لو فيه)، وبيزامن لو النت متاح.
export async function restoreSession() {
    await initAuth();
    const u = authRef.currentUser;
    if (!u) return null;
    const sync = await syncProgress();
    return { user: u, sync };
}

// قيم للاختبار المحلي فقط (مش بتتنادى من التطبيق).
export const _internals = { mergeProgress };
