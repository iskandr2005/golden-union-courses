// مولّد تلقائيًا من uploaded.json — متعدلش الملف ده بإيدك.
// كل مفتاح: '<seriesId>:<episodeNumber>'. at هو وقت النشر المجدول على يوتيوب.
// لتحديثه: node scripts/sync-videos.mjs uploaded.json ثم commit وpush.
export const videos = {
  'web:1': { id: 'M5eogM8qGPg', at: '2026-12-01T18:00:19Z', status: 'public' }, // أساسيات تطوير المواقع | الحلقة 1: إزاي الموقع بيشتغل وأول صفحة ليك
  'web:2': { id: 'VR2rKod8KUw', at: '2026-12-02T18:00:15Z', status: 'public' }, // أساسيات تطوير المواقع | الحلقة 2: أساس كل موقع، لغة HTML والعناصر
  'web:3': { id: 'lXyv7yvG3HI', at: '2026-12-03T16:00:20Z', status: 'public' }, // أساسيات تطوير المواقع | الحلقة 3: الروابط بين الصفحات
  'web:4': { id: 'Fb4kZMhL4BQ', at: '2026-12-03T19:00:08Z', status: 'public' }, // أساسيات تطوير المواقع | الحلقة 4: الصور والقوائم والوسائط
  'web:5': { id: '1g1hyoMxWLE', at: '2026-12-04T16:00:01Z', status: 'public' }, // أساسيات تطوير المواقع | الحلقة 5: الجداول وعناصر بنية الصفحة
  'apps:1': { id: 'd7rrF2RqIOA', at: '2026-12-04T19:00:34Z', status: 'public' }, // كيف تعمل تطبيقات الموبايل | أساسيات تطوير تطبيقات الموبايل (1)
  'apps:2': { id: 'Vka2gRQ355I', at: '2026-12-08T19:00:00Z', status: 'scheduled' }, // اختيار المسار: أصلي أو متعدد المنصات | أساسيات تطوير تطبيقات الموبايل (2)
  'apps:3': { id: 'SEOuEQf7EZw', at: '2026-12-13T16:00:00Z', status: 'scheduled' }, // تجهيز بيئة العمل | أساسيات تطوير تطبيقات الموبايل (3)
  'apps:4': { id: '5fa-KYoRq1I', at: '2026-12-13T19:00:00Z', status: 'scheduled' }, // لغة Dart الأساسية 1 | أساسيات تطوير تطبيقات الموبايل (4)
  'apps:5': { id: 'ZsVpq_wsS_M', at: '2026-12-14T16:00:00Z', status: 'scheduled' }, // لغة Dart الأساسية 2 | أساسيات تطوير تطبيقات الموبايل (5)
  'apps:6': { id: 'UiT6njkxSz8', at: '2026-12-14T19:00:00Z', status: 'scheduled' }, // أول تطبيق Flutter | أساسيات تطوير تطبيقات الموبايل (6)
  'games:1': { id: 'tvHbSHS710U', at: '2026-12-06T16:00:03Z', status: 'public' }, // كيف تُصنع اللعبة | أساسيات تطوير الألعاب (1)
  'games:2': { id: 'FkdqpU8w43E', at: '2026-12-10T16:00:00Z', status: 'scheduled' }, // أدوات تطوير الألعاب واختيار المحرك | أساسيات تطوير الألعاب (2)
  'cyber:1': { id: 'AtOwnhieJAw', at: '2026-12-05T16:00:10Z', status: 'public' }, // مقدمة: إيه هو الأمن السيبراني ولماذا يهمنا | أساسيات الأمن السيبراني (1)
  'cyber:2': { id: 'rRgrOWPzYTw', at: '2026-12-09T16:00:00Z', status: 'scheduled' }, // مثلث الحماية: السرية والسلامة والإتاحة | أساسيات الأمن السيبراني (2)
  'networks:1': { id: 'nJp4aDQkLZk', at: '2026-12-05T19:00:25Z', status: 'public' }, // ما هي الشبكة | أساسيات الشبكات (1)
  'networks:2': { id: 'oYz9sbOPTPg', at: '2026-12-09T19:00:00Z', status: 'scheduled' }, // نموذج أو إس آي وتي سي بي آي بي | أساسيات الشبكات (2)
  'networks:3': { id: 'fGzkkf-wLac', at: '2026-12-12T19:00:00Z', status: 'scheduled' }, // ليه عنوان | أساسيات الشبكات (3)
  'marketing:1': { id: 'jrINllhh1_M', at: '2026-12-06T19:00:37Z', status: 'public' }, // ما هو التسويق الرقمي | أساسيات التسويق الرقمي (1)
  'marketing:2': { id: 'tE1B9thr5Vc', at: '2026-12-10T19:00:00Z', status: 'scheduled' }, // فهم الجمهور | أساسيات التسويق الرقمي (2)
  'marketing:3': { id: 'y4o3Ki2t62Y', at: '2026-12-15T16:00:00Z', status: 'scheduled' }, // أهداف الحملة ومؤشرات الأداء | أساسيات التسويق الرقمي (3)
  'design:1': { id: '6IaImEG-_-o', at: '2026-12-07T19:00:34Z', status: 'public' }, // أساسيات التصميم | التصميم قرارات (1)
  'design:2': { id: '7TWBRJxATcc', at: '2026-12-11T19:00:00Z', status: 'scheduled' }, // اللون | أساسيات التصميم الجرافيكي (2)
  'writing:1': { id: 'mp0n7oIeVI4', at: '2026-12-08T16:00:00Z', status: 'scheduled' }, // أساسيات الكتابة | أساسيات كتابة المحتوى (1)
  'writing:2': { id: 'xeRxzuvUCyk', at: '2026-12-12T16:00:00Z', status: 'scheduled' }, // الجمهور | أساسيات كتابة المحتوى (2)
  'editing:1': { id: 'wLcuBiiM7qI', at: '2026-12-07T16:00:18Z', status: 'public' }, // أساسيات المونتاج | أساسيات مونتاج الفيديو (1)
  'editing:2': { id: 'Je3kusXPz48', at: '2026-12-11T16:00:00Z', status: 'scheduled' }, // القص والترتيب | أساسيات مونتاج الفيديو (2)
};

export const videoOf = (sid, n) => videos[`${sid}:${n}`] || null;

// الفيديو بيفتح لما يبقى منشور فعلًا. المجدول بيتعرض بمعاده لحد ما يفتح.
export const isLive = (v, now = Date.now()) => !!v && (!v.at || Date.parse(v.at) <= now);
