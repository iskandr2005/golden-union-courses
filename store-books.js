// مكتبة الكتب: كتاب لكل مجال. الأسعار بالجنيه المصري، والعرض بيتحوّل لعملة الزائر.
// ملفات PDF مش منشورة جوه التطبيق: بتتسلّم للعميل بعد تأكيد الطلب.

export const books = [
    {
        id: 'cyber',
        field: 'cyber',
        title: 'الأمن السيبراني: من الأساسيات للاحتراف',
        pages: 125,
        priceClass: 'core',
        blurb: 'الكتاب الأساسي في المجال: المفاهيم، التهديدات، الحماية العملية، ومسار الشغل في الأمن السيبراني.',
        tone: 'cyber'
    },
    {
        id: 'websec',
        field: 'cyber',
        title: 'أمن تطبيقات الويب',
        pages: 77,
        priceClass: 'standard',
        blurb: 'الثغرات الشائعة في الويب: SQL Injection و XSS والتحقق من المدخلات، وإزاي تحمي تطبيقك منها.',
        tone: 'cyber'
    },
    {
        id: 'appsec',
        field: 'cyber',
        title: 'أمن التطبيقات',
        pages: 77,
        priceClass: 'standard',
        blurb: 'تأمين التطبيقات من جوه: إدارة الصلاحيات، حماية البيانات، ومراجعة الكود قبل النشر.',
        tone: 'cyber'
    },
    {
        id: 'netsec',
        field: 'net',
        title: 'أمن الشبكات',
        pages: 76,
        priceClass: 'standard',
        blurb: 'حماية الشبكة من الداخل: الجدار الناري، مراقبة الترافيك، وتقسيم الشبكة بشكل آمن.',
        tone: 'net'
    },
    {
        id: 'socialeng',
        field: 'cyber',
        title: 'الهندسة الاجتماعية',
        pages: 79,
        priceClass: 'standard',
        blurb: 'أخطر باب في أي شركة هو الإنسان. إزاي بيتستغل المخترقين الثقة، وإزاي تدرّب فريقك عليها.',
        tone: 'cyber'
    },
    {
        id: 'webdev',
        field: 'dev',
        title: 'تطوير الويب من الصفر',
        pages: 79,
        priceClass: 'standard',
        blurb: 'HTML و CSS و JavaScript لحد نشر موقع حقيقي على النت، بشرح عربي وأمثلة كاملة.',
        tone: 'dev'
    },
    {
        id: 'apps',
        field: 'dev',
        title: 'تطوير تطبيقات الموبايل',
        pages: 76,
        priceClass: 'standard',
        blurb: 'من فكرة التطبيق لحد نسخة تتركب على الموبايل، مع أساسيات الواجهة والبيانات.',
        tone: 'dev'
    },
    {
        id: 'systems',
        field: 'dev',
        title: 'تطوير الأنظمة',
        pages: 76,
        priceClass: 'standard',
        blurb: 'بناء أنظمة بتشتغل لسنين: هيكل المشروع، قواعد البيانات، والتشغيل والصيانة.',
        tone: 'dev'
    },
    {
        id: 'games',
        field: 'dev',
        title: 'تطوير الألعاب',
        pages: 75,
        priceClass: 'standard',
        blurb: 'من فكرة اللعبة لحد نسخة قابلة للعب: الحركة، التصادم، المستويات، والنشر.',
        tone: 'dev'
    },
    {
        id: 'content',
        field: 'design',
        title: 'صناعة المحتوى',
        pages: 76,
        priceClass: 'standard',
        blurb: 'محتوى الناس بتقفه وتتفرج عليه: الفكرة، السكربت، التصوير، والنشر بخطة.',
        tone: 'design'
    },
    {
        id: 'editing',
        field: 'design',
        title: 'مونتاج الفيديو',
        pages: 76,
        priceClass: 'standard',
        blurb: 'من الملف الخام للفيديو النهائي: القص، الصوت، الألوان، والإخراج اللي يخلّي الناس تكمّل.',
        tone: 'design'
    },
    {
        id: 'marketing',
        field: 'marketing',
        title: 'التسويق الرقمي',
        pages: 76,
        priceClass: 'standard',
        blurb: 'توصل للناس اللي بتشتري فعلًا: الإعلان، المحتوى، القياس، وتحسين النتيجة كل أسبوع.',
        tone: 'marketing'
    }
];

export const bookById = (id) => books.find((b) => b.id === id) || null;
export const booksOfField = (field) => books.filter((b) => b.field === field);

export const bundle = {
    id: 'bundle',
    title: 'مكتبة Golden Union كاملة',
    count: books.length,
    blurb: 'كل الكتب الـ 12 بسعر واحد، بدل ما تشتريهم واحد واحد.'
};
