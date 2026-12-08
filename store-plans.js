// الأسعار لكل سوق. كل بلد بيشوف سعر السوق بتاعه بعملته، من غير تحويل ولا تضارب عملات.
// مصر أرخص سوق، والخليج أعلى، وباقي العالم بالدولار.

export const markets = {
    EG: { name: 'مصر', currency: 'EGP', plans: [600, 1200, 1800], books: { core: 399, standard: 349 }, bundle: 2999 },
    SA: { name: 'السعودية', currency: 'SAR', plans: [99, 249, 449], books: { core: 69, standard: 59 }, bundle: 399 },
    AE: { name: 'الإمارات', currency: 'AED', plans: [99, 249, 449], books: { core: 69, standard: 59 }, bundle: 399 },
    KW: { name: 'الكويت', currency: 'KWD', plans: [9, 22, 39], books: { core: 6, standard: 5 }, bundle: 35 },
    QA: { name: 'قطر', currency: 'QAR', plans: [99, 249, 449], books: { core: 69, standard: 59 }, bundle: 399 },
    BH: { name: 'البحرين', currency: 'BHD', plans: [10, 25, 45], books: { core: 7, standard: 6 }, bundle: 39 },
    OM: { name: 'عُمان', currency: 'OMR', plans: [10, 25, 45], books: { core: 7, standard: 6 }, bundle: 39 },
    ROW: { name: 'باقي العالم', currency: 'USD', plans: [25, 59, 99], books: { core: 19, standard: 15 }, bundle: 99 }
};

export const marketOf = (countryCode) => (markets[countryCode] ? countryCode : 'ROW');

// سعر السوق بيتحدد هنا وبس. وقت الدفع: بلد وسيلة الدفع هو الحقيقة.
// بلد الحساب بديل لما مفيش دفع، وآخر حل ROW.
export function resolveMarket({ paymentCountry = null, accountCountry = null } = {}) {
    if (paymentCountry && markets[paymentCountry]) return paymentCountry;
    if (accountCountry && markets[accountCountry]) return accountCountry;
    return 'ROW';
}

export const currencies = {
    EGP: { name: 'الجنيه المصري', short: 'ج.م', decimals: 0, before: false },
    SAR: { name: 'الريال السعودي', short: 'ر.س', decimals: 0, before: false },
    AED: { name: 'الدرهم الإماراتي', short: 'د.إ', decimals: 0, before: false },
    KWD: { name: 'الدينار الكويتي', short: 'د.ك', decimals: 0, before: false },
    QAR: { name: 'الريال القطري', short: 'ر.ق', decimals: 0, before: false },
    BHD: { name: 'الدينار البحريني', short: 'د.ب', decimals: 0, before: false },
    OMR: { name: 'الريال العماني', short: 'ر.ع', decimals: 0, before: false },
    USD: { name: 'الدولار الأمريكي', short: '$', decimals: 0, before: true }
};

export const plans = [
    {
        id: 'starter',
        name: 'الباقة الأساسية',
        priceKey: 0,
        period: 'شهر',
        scope: 'field',
        tagline: 'مجال واحد كامل، تختاره وقت التفعيل.',
        features: [
            'كل كورسات مجال واحد (تختاره انت)',
            'كل الدروس مفتوحة، مش درس مجاني بس',
            'المعامل العملية',
            'تحديثات المجال مجانًا طول الاشتراك'
        ],
        notIncluded: ['مكتبة الكتب']
    },
    {
        id: 'pro',
        name: 'الباقة الاحترافية',
        priceKey: 1,
        period: 'شهر',
        scope: 'all',
        badge: 'الأكثر اختيارًا',
        tagline: 'كل المجالات + المعامل العملية.',
        features: [
            'كل الـ 13 مجال مفتوحة',
            'المعامل العملية (الأمن السيبراني والشبكات)',
            'تمارين واختبارات كل درس',
            'تحديثات كل المجالات مجانًا'
        ],
        notIncluded: ['مكتبة الكتب']
    },
    {
        id: 'complete',
        name: 'الباقة الكاملة',
        priceKey: 2,
        period: 'شهر',
        scope: 'all+books',
        tagline: 'كل حاجة: المجالات والمعامل ومكتبة الكتب.',
        features: [
            'كل الـ 13 مجال مفتوحة',
            'المعامل العملية',
            'مكتبة الكتب الرقمية كاملة',
            'أولوية في الرد على الأسئلة'
        ],
        notIncluded: []
    }
];

export const planById = (id) => plans.find((p) => p.id === id) || null;

// طرق الدفع اللي هتكون متاحة لما الحساب يجهز. مفيش أي بيانات كروت في التطبيق.
export const payMethods = [
    { id: 'vodafone', name: 'فودافون كاش', note: 'أسرع طريقة لمعظم الناس في مصر' },
    { id: 'instapay', name: 'إنستاباي', note: 'تحويل من أي بنك مصري' },
    { id: 'bank', name: 'تحويل بنكي', note: 'للمشتركين من خارج مصر' }
];

export const checkoutNote = 'الدفع الإلكتروني في التطبيق لسه مش مفعّل. الطلب بيتبعت على واتساب، والتفعيل بيتم بعد تأكيد الدفع مع الفريق.';

export const pricing = {
    note: 'السعر النهائي بعملة بلدك. مصر والشرق الأوسط والخليج وباقي العالم لكل سوق سعره.'
};

// الدفع اليدوي المؤقت لحد ما بوابة الدفع تبقى جاهزة.
// لو حبيت تحوّل لبوابة دفع بعدين، ده المكان الوحيد اللي بيتغيّر: بدّل mode لـ 'gateway'
// وحط بيانات البوابة، والشاشات بتقرا من هنا.
export const payment = {
    mode: 'manual',
    destinations: [
        { id: 'instapay', label: 'إنستاباي', number: '01275150713', hint: 'تحويل من أي بنك مصري على الرقم ده' },
        { id: 'wallet', label: 'اتصالات كاش', number: '01133149420', hint: 'تحويل على المحفظة من أي فرع أو تطبيق اتصالات' }
    ],
    confirmNote: 'بعد التحويل اكتب رقم العملية هنا. الفريق بيراجع التحويل وبيبعتلك كود التفعيل. مفيش تفعيل تلقائي.'
};
