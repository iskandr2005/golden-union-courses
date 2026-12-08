// مثال كامل لملف مستوى: انسخه على premium/<field>/<level>.js واملا المحتوى.
// ده نفس الشكل اللي التطبيق بيقراه بالظبط.
export const level = {
  field: 'dev',
  level: 'beginner',
  units: [
    {
      id: 'dev-b-u1',
      title: 'أول صفحة ويب',
      summary: 'تبني أول صفحة من الصفر وتفهم إزاي المتصفح بيقراها.',
      series: 'web',
      lessons: [
        {
          id: 'dev-b-u1-l1',
          title: 'إزاي الصفحة بتتبني',
          summary: 'المتصفح والسيرفر والملفات التلاتة.',
          minutes: 12,
          video: null,
          dur: '12:04',
          goals: ['تفهم الفرق بين المتصفح والسيرفر', 'تعرف وظيفة HTML و CSS و JavaScript', 'تفتح أول صفحة على جهازك'],
          chapters: [
            { t: '00:00', title: 'النتيجة اللي هنبنيها' },
            { t: '01:10', title: 'المتصفح والسيرفر' },
            { t: '03:20', title: 'تلات ملفات وتلات مسؤوليات' },
            { t: '06:05', title: 'أول صفحة على جهازك' }
          ],
          blocks: [
            { type: 'text', text: 'الصفحة اللي بتشوفها في المتصفح بتتبني من ملفات على سيرفر. المتصفح بيطلب الملف، والسيرفر بيرجّعه، والمتصفح بيرسمه.' },
            { type: 'list', items: ['HTML: المحتوى والهيكل', 'CSS: الشكل والتنسيق', 'JavaScript: التفاعل'] },
            { type: 'code', lang: 'html', code: '<!doctype html>\n<html lang="ar" dir="rtl">\n  <head><title>أول صفحة</title></head>\n  <body><h1>أهلاً</h1></body>\n</html>' },
            { type: 'note', text: 'احفظ الملف باسم index.html وافتحه في المتصفح، مش محتاج سيرفر في الأول.' }
          ],
          exercise: {
            task: 'اعمل صفحة فيها عنوان باسمك وفقرة تعريفية، وافتحها في المتصفح.',
            hint: 'استخدم h1 للعنوان و p للفقرة.',
            solution: '<h1>محمد</h1>\n<p>بتعلم تطوير الويب.</p>'
          }
        },
        {
          id: 'dev-b-u1-l2',
          title: 'التنسيق بأول سطر CSS',
          summary: 'تغيّر الشكل من غير ما تلمس المحتوى.',
          minutes: 9,
          video: null,
          goals: ['تربط ملف CSS بالصفحة', 'تفهم المحددات الأساسية'],
          chapters: [
            { t: '00:00', title: 'ليه CSS' },
            { t: '02:15', title: 'ربط الملف' },
            { t: '05:40', title: 'أول قاعدة' }
          ],
          blocks: [
            { type: 'text', text: 'CSS بيفصل الشكل عن المحتوى، فتقدر تغيّر التنسيق كله من مكان واحد.' },
            { type: 'code', lang: 'css', code: 'body { font-family: system-ui; }\nh1 { color: #1f6f60; }' }
          ],
          exercise: { task: 'غيّر لون العنوان وحجم الخط في صفحتك.', solution: 'h1 { color: #b45309; font-size: 32px; }' }
        }
      ],
      exam: {
        passMark: 70,
        questions: [
          { id: 'dev-b-u1-q1', text: 'مين اللي بيرسم الصفحة اللي بتشوفها؟', options: ['السيرفر', 'المتصفح', 'ملف CSS', 'الدومين'], answer: 1, why: 'السيرفر بيبعت الملفات، والمتصفح هو اللي بيرسمها.' },
          { id: 'dev-b-u1-q2', text: 'إيه وظيفة HTML؟', options: ['التفاعل', 'المحتوى والهيكل', 'التنسيق', 'الاستضافة'], answer: 1, why: 'HTML هو هيكل الصفحة ومحتواها.' },
          { id: 'dev-b-u1-q3', text: 'إزاي تربط ملف CSS بالصفحة؟', options: ['بـ link في head', 'بـ script في body', 'بتغيير اسم الملف', 'بـ img'], answer: 0, why: 'الربط بيتم بوسم link داخل head.' }
        ]
      }
    }
  ]
};
