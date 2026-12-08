// ---------- التفعيل بكود الشراء ----------
// الكود بييجي من المتجر في رسالة الشراء (Gumroad license key).
// المتصفح مش قادر ينادي Gumroad مباشرة (مفيش CORS)، فبينادي دالة صغيرة عندنا
// بتراجع الكود وبترجّع الحالة. الملف ده هو المكان الوحيد اللي بيعرف شكل الرد.

// رابط الدالة (POST /verify). فاضي معناها الدالة لسه ما اتنشرتش.
// لما تتنشر: حط الرابط هنا وبس.
export const LICENSE_ENDPOINT = '';

// تنضيف الكود من المسافات والمحارف المخفية.
export function normKey(raw) {
    return String(raw || '').trim().replace(/[\s\u200f\u200e]+/g, '');
}

const localHost = () => {
    try {
        return ['localhost', '127.0.0.1', '::1'].indexOf(location.hostname) >= 0 || location.protocol === 'file:';
    } catch (e) { return false; }
};

// محاكي محلي بس، للاختبار قبل ما الدالة تتنشر. عمره ما بيشتغل على الموقع المنشور.
// نفس منطق STUB في الدالة: كود واحد سليم، وأي حاجة تانية مش موجودة.
function localStub(key) {
    if (key === 'TEST-0000-0000-0000') return { state: 'valid' };
    if (key.indexOf('RETRY') === 0) return { state: 'retry' };
    if (key.indexOf('REFUND') === 0) return { state: 'refunded' };
    if (key.indexOf('CHARGE') === 0) return { state: 'chargeback' };
    return { state: 'invalid', reason: 'invalid' };
}

// بيرجّع { state, reason? } وعمره ما بيرمي استثناء.
// state: valid | invalid | refunded | chargeback | disabled | retry | unconfigured
//   retry = مش عارفين نتأكد (شبكة أو خطأ من الدالة). الاشتراك اللي على الجهاز بيفضل شغال.
export async function checkLicense(key, opts) {
    const k = normKey(key);
    if (!k || k.length < 8 || k.length > 64) return { state: 'invalid', reason: 'invalid' };
    if (!LICENSE_ENDPOINT) {
        return localHost() ? localStub(k) : { state: 'unconfigured' };
    }
    const ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), (opts && opts.timeoutMs) || 12000) : null;
    try {
        const res = await fetch(LICENSE_ENDPOINT, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ license_key: k }),
            signal: ctrl ? ctrl.signal : undefined,
            cache: 'no-store'
        });
        if (!res.ok) return { state: 'retry' };
        const data = await res.json().catch(() => null);
        if (!data) return { state: 'retry' };
        if (data.valid) return { state: 'valid', email: data.email || null };
        const reason = String(data.reason || '').toLowerCase();
        if (reason === 'error') return { state: 'retry' };
        if (reason === 'refunded') return { state: 'refunded', reason };
        if (reason === 'chargeback') return { state: 'chargeback', reason };
        if (reason === 'disabled') return { state: 'disabled', reason };
        return { state: 'invalid', reason: 'invalid' };
    } catch (e) {
        return { state: 'retry' };
    } finally {
        if (timer) clearTimeout(timer);
    }
}
