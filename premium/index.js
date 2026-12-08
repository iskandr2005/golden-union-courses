// مسارات «من الصفر للاحتراف»: ملف لكل مجال ولكل مستوى، بيتحمّل وقت الحاجة.
// الشكل الكامل للمحتوى في docs/premium-manifest.md

export const LEVELS = [
    { id: 'beginner', name: 'مبتدئ' },
    { id: 'intermediate', name: 'متوسط' },
    { id: 'advanced', name: 'متقدم' },
    { id: 'pro', name: 'احتراف' }
];

export const fieldMeta = {
    dev: 'تطوير الويب والتطبيقات',
    cyber: 'الأمن السيبراني',
    net: 'الشبكات والأنظمة',
    data: 'البيانات والذكاء الاصطناعي',
    design: 'التصميم والمحتوى',
    marketing: 'التسويق الرقمي',
    ecommerce: 'التجارة الإلكترونية',
    office: 'المهارات المكتبية',
    business: 'إدارة الأعمال',
    biz: 'البيزنس وريادة الأعمال',
    finance: 'المحاسبة والمالية',
    media: 'التصوير والصوت',
    lang: 'اللغات',
    law: 'القانون',
    academic: 'المواد الدراسية'
};

const cache = new Map();
const loading = new Map();

export const levelKey = (field, levelId) => `${field}/${levelId}`;

export function getLevel(field, levelId) {
    const k = levelKey(field, levelId);
    return cache.has(k) ? cache.get(k) : null;
}

export function isLoaded(field) {
    return LEVELS.every((l) => cache.has(levelKey(field, l.id)));
}

export function loadLevel(field, levelId) {
    const k = levelKey(field, levelId);
    if (cache.has(k)) return Promise.resolve(cache.get(k));
    if (loading.has(k)) return loading.get(k);
    const p = import(`./${field}/${levelId}.js`)
        .then((m) => { const lv = (m && m.level) || null; cache.set(k, lv); return lv; })
        .catch(() => { cache.set(k, null); return null; });
    loading.set(k, p);
    return p;
}


const bankCache = new Map();
const bankLoading = new Map();

export function getBank(field, levelId) {
    const k = levelKey(field, levelId);
    return bankCache.has(k) ? bankCache.get(k) : null;
}

// بنك الأسئلة اختياري: لو مفيش ملف bank-<level>.js بنرجع مصفوفة فاضية.
export function loadBank(field, levelId) {
    const k = levelKey(field, levelId);
    if (bankCache.has(k)) return Promise.resolve(bankCache.get(k));
    if (bankLoading.has(k)) return bankLoading.get(k);
    const p = import(`./${field}/bank-${levelId}.js`)
        .then((m) => { const b = (m && m.bank) || []; bankCache.set(k, b); return b; })
        .catch(() => { bankCache.set(k, []); return []; });
    bankLoading.set(k, p);
    return p;
}

export function loadTrack(field) {
    return Promise.all(LEVELS.map((l) => loadLevel(field, l.id)));
}

export function trackLevels(field) {
    return LEVELS.map((l) => {
        const lv = getLevel(field, l.id);
        return { id: l.id, name: l.name, units: (lv && lv.units) || [] };
    });
}
