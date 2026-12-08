// محتوى كورس تطوير الويب: HTML ثم CSS ثم JavaScript ثم الربط بالبيانات ثم النشر.

export const web = {
    courseId: 'web',
    lessons: [
        {
            minutes: 15,
            objectives: [
                'تفهم إزاي المتصفح بيقرا صفحة الويب',
                'تكتب صفحة HTML كاملة بعنوان ونص وصورة ولينك',
                'تفتح صفحتك على جهازك وتشوفها'
            ],
            blocks: [
                {
                    h: 'الصفحة بتتكوّن من إيه؟',
                    p: [
                        'أي صفحة ويب هي ملف نصي اسمه HTML. المتصفح بيقراه ويحوّله لعناصر: عنوان، فقرة، صورة، لينك. مش سحر، ده نص ليه قواعد.',
                        'كل عنصر بيتكتب بوسم (tag) بيفتح وبين قفل: <p>النص</p>. الوسم بيقول للمتصفح نوع المحتوى، والمحتوى بيتكتب جواه.'
                    ],
                    code: `<!doctype html>\n<html lang="ar" dir="rtl">\n<head>\n  <meta charset="utf-8">\n  <title>أول صفحة ليا</title>\n</head>\n<body>\n  <h1>أهلاً بيك</h1>\n  <p>دي أول صفحة بكتبها بنفسي.</p>\n  <img src="me.jpg" alt="صورتي">\n  <a href="https://python.org">موقع بايثون</a>\n</body>\n</html>`
                },
                {
                    h: 'العناصر اللي هتستخدمها كل يوم',
                    p: [
                        'h1 للعنوان الرئيسي (واحد بس في الصفحة)، h2 للعناوين الفرعية، p للفقرات، ul و li للقوائم، a للروابط، img للصور.',
                        'dir="rtl" في وسم html بيخلي اتجاه الصفحة من اليمين للشمال، وده أساسي لأي محتوى عربي.'
                    ],
                    code: `<ul>\n  <li>أول نقطة</li>\n  <li>تاني نقطة</li>\n</ul>\n\n<a href="#/s/dev">كل كورسات البرمجة</a>`
                },
                {
                    h: 'تشوف صفحتك على جهازك',
                    p: [
                        'احفظ الملف باسم index.html، ودوس عليه دبل كليك. هيفتح في المتصفح وانت شايف شغلك. عدّل في الملف، احفظ، واعمل Refresh.',
                        'الصورة لازم تكون في نفس الفولدر باسم مطابق، وإلا هتلاقي أيقونة مكسورة.'
                    ]
                }
            ],
            practice: {
                task: 'اعمل صفحة index.html فيها عنوان باسمك، فقرة تعريفية، صورة، وقائمة بثلاث كورسات عايز تتعلمها.',
                steps: ['اكتب الهيكل الأساسي كامل', 'حط h1 باسمك', 'ضيف p و img و ul بثلاث li', 'افتحها في المتصفح واتأكد إن العربي من اليمين'],
                solution: `<!doctype html>\n<html lang="ar" dir="rtl">\n<head><meta charset="utf-8"><title>هاني</title></head>\n<body>\n  <h1>هاني وليد</h1>\n  <p>بتعلم تطوير الويب من الصفر.</p>\n  <img src="me.jpg" alt="صورتي">\n  <ul>\n    <li>بايثون</li>\n    <li>تطوير الويب</li>\n    <li>الأمن السيبراني</li>\n  </ul>\n</body>\n</html>`
            },
            quiz: [
                { q: 'إيه اللي بيخلي الصفحة العربية تبدأ من اليمين؟', o: ['lang="ar"', 'dir="rtl"', 'align="right"'], a: 1, why: 'dir="rtl" بيحدد اتجاه الصفحة.' },
                { q: 'الوسم اللي بيعمل لينك إيه؟', o: ['<a>', '<p>', '<img>'], a: 0, why: 'a مع href بتعمل رابط.' }
            ],
            recap: ['الصفحة ملف HTML والمتصفح بيحوّله لعناصر', 'h1 و p و ul و a و img هي الأساس', 'dir="rtl" أساسي للعربي']
        },
        {
            minutes: 18,
            objectives: [
                'تنسّق صفحتك بـ CSS من ملف خارجي',
                'تستخدم الألوان والمسافات والخطوط بشكل منظم',
                'تخلي الصفحة تتظبط على الموبايل بـ Flexbox و media query'
            ],
            blocks: [
                {
                    h: 'CSS إيه وازاي بتوصل بالصفحة',
                    p: [
                        'CSS هي اللي بتحدد الشكل: الألوان، الحجم، المسافات، الترتيب. بتتكتب في ملف styles.css وبتتوصل من HTML بوسم link.',
                        'القاعدة في CSS بتتكوّن من محدّد (selector) ومجموعة خصائص: h1 { color: #0e3b3a; font-size: 28px; }.'
                    ],
                    code: `<link rel="stylesheet" href="styles.css">\n\n/* styles.css */\nbody {\n  font-family: system-ui, "Segoe UI", Tahoma, sans-serif;\n  margin: 0;\n  padding: 16px;\n  line-height: 1.7;\n  color: #14201f;\n}\nh1 { font-size: 26px; color: #0e3b3a; }`
                },
                {
                    h: 'الصندوق: المسافات والإطار',
                    p: [
                        'كل عنصر في CSS صندوق: padding مسافة من جوه، margin مسافة من بره، border الإطار، و border-radius بيدوّر الأركان.',
                        'لو المسافات مش مضبوطة، الصفحة بتبان مكركبة حتى لو الألوان حلوة. 16px حوالين المحتوى بتفرق كتير.'
                    ],
                    code: `.card {\n  background: #fff;\n  border: 1px solid #e3e8e7;\n  border-radius: 12px;\n  padding: 16px;\n  margin-bottom: 12px;\n}`
                },
                {
                    h: 'Flexbox والموبايل',
                    p: [
                        'display: flex بيخلي العناصر جنب بعض في صف، و flex-wrap بيسمح لها تنزل سطر جديد لما المساحة تخلص. ده اللي بيخلي التصميم متجاوب من غير حسابات.',
                        'media query بتغيّر التنسيق حسب عرض الشاشة: @media (max-width: 600px) { ... }. الموبايل الأول في الشركة دايماً.'
                    ],
                    code: `.grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.grid > * { flex: 1 1 260px; }\n\n@media (max-width: 600px) {\n  h1 { font-size: 22px; }\n}`
                }
            ],
            practice: {
                task: 'خد صفحتك من الدرس الأول، حط الكورسات الثلاثة في كروت جنب بعض على الشاشة الكبيرة وتحت بعض على الموبايل.',
                steps: ['اعمل div class="grid" حوالين الكروت', 'كل كورس في div class="card"', 'ضيف CSS بتاع .grid و .card', 'صغّر نافذة المتصفح وشوف التغيير'],
                solution: `<div class="grid">\n  <div class="card"><h2>بايثون</h2><p>من الصفر للاحتراف</p></div>\n  <div class="card"><h2>تطوير الويب</h2><p>HTML و CSS و JS</p></div>\n  <div class="card"><h2>الأمن السيبراني</h2><p>أساسيات الحماية</p></div>\n</div>`
            },
            quiz: [
                { q: 'إيه الفرق بين padding و margin؟', o: ['مفيش فرق', 'padding مسافة من جوه و margin من بره', 'padding للصور بس'], a: 1, why: 'padding جوه الصندوق، margin برّاه.' },
                { q: 'إيه اللي بيخلي التصميم يتظبط على الموبايل؟', o: ['media query و flex-wrap', 'خط أكبر', 'صور أقل'], a: 0, why: 'media query بتغيّر التنسيق حسب عرض الشاشة.' }
            ],
            recap: ['CSS في ملف خارجي بيتوصل بـ link', 'كل عنصر صندوق: padding و margin و border', 'Flexbox و media query هما أساس التصميم المتجاوب']
        },
        {
            minutes: 20,
            objectives: [
                'تتعامل مع عناصر الصفحة من JavaScript',
                'تتفاعل مع ضغطات المستخدم وتغيّر الصفحة من غير إعادة تحميل',
                'تخزّن بيانات بسيطة في المتصفح'
            ],
            blocks: [
                {
                    h: 'JavaScript بتدخل فين؟',
                    p: [
                        'HTML بيعمل العناصر، CSS بتنسّقها، JavaScript بتخليها تتفاعل: زرار بيضيف حاجة، بحث بيفلتر، نموذج بيتحقق قبل الإرسال.',
                        'بتتوصل بالصفحة بوسم script في آخر body، أو بملف خارجي app.js بـ type="module".'
                    ],
                    code: `document.querySelector("#add").addEventListener("click", () => {\n  const input = document.querySelector("#task");\n  const value = input.value.trim();\n  if (!value) return;\n  const li = document.createElement("li");\n  li.textContent = value;\n  document.querySelector("#list").appendChild(li);\n  input.value = "";\n});`
                },
                {
                    h: 'من القيمة للشاشة',
                    p: [
                        'القراءة بـ .value للخانات و .textContent للنصوص. الكتابة في الصفحة بتعمل عنصر جديد بـ createElement وبتضيفه بـ appendChild.',
                        'تفضيل دايماً textContent على innerHTML لما تكون القيمة جاية من المستخدم، عشان تمنع أي كود بيتحط في الصفحة (ثغرة XSS).'
                    ]
                },
                {
                    h: 'التخزين المحلي',
                    p: [
                        'localStorage بيحفظ نص بسيط في المتصفح ويفضل بعد القفل. لازم تحوّل بـ JSON.stringify قبل الحفظ و JSON.parse بعد القراءة.'
                    ],
                    code: `const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");\ntasks.push("مهمة جديدة");\nlocalStorage.setItem("tasks", JSON.stringify(tasks));`
                }
            ],
            practice: {
                task: 'اعمل قائمة مهام بسيطة: خانة كتابة وزرار إضافة، والمهام بتفضل موجودة بعد ما تقفل الصفحة وتفتحها.',
                steps: ['حط input و button و ul في HTML', 'اقرا القيمة عند الضغط', 'ضيف li جديد للقائمة', 'احفظ في localStorage واقرا منه وقت فتح الصفحة'],
                solution: `const list = document.querySelector("#list");\nconst saved = JSON.parse(localStorage.getItem("tasks") || "[]");\nsaved.forEach((t) => {\n  const li = document.createElement("li");\n  li.textContent = t;\n  list.appendChild(li);\n});\n\nfunction add() {\n  const input = document.querySelector("#task");\n  const v = input.value.trim();\n  if (!v) return;\n  const li = document.createElement("li");\n  li.textContent = v;\n  list.appendChild(li);\n  saved.push(v);\n  localStorage.setItem("tasks", JSON.stringify(saved));\n  input.value = "";\n}`
            },
            quiz: [
                { q: 'إيه الأأمن لعرض نص جاي من المستخدم؟', o: ['innerHTML', 'textContent', 'eval'], a: 1, why: 'textContent بيعرض النص كنص مش كود.' },
                { q: 'localStorage بيحفظ إيه؟', o: ['نصوص بس', 'أي نوع على طول', 'ملفات'], a: 0, why: 'بيحفظ نص، فبنستخدم JSON للتحويل.' }
            ],
            recap: ['JS بتقرا العناصر وتغيّرها وتستجيب للأحداث', 'textContent أأمن من innerHTML', 'localStorage مع JSON بيحفظ بيانات المتصفح']
        },
        {
            minutes: 22,
            objectives: [
                'تقرا بيانات من API بـ fetch وتتعامل مع الأخطاء',
                'تفهم شكل الرد JSON وتحوّله لبيانات',
                'تعرض البيانات في الصفحة بحالات تحميل وخطأ وفاضي'
            ],
            blocks: [
                {
                    h: 'الـ API إيه؟',
                    p: [
                        'الـ API باب بتطلب منه بيانات وبيبعتهالك JSON. أي تطبيق حقيقي بياخد بياناته من مكان مش من الصفحة نفسها.',
                        'fetch بترجع Promise، فبتستخدم await جواها، ولازم تشيك على response.ok قبل ما تقرا البيانات.'
                    ],
                    code: `async function loadCourses() {\n  const res = await fetch("https://api.example.com/courses");\n  if (!res.ok) throw new Error("فشل التحميل: " + res.status);\n  const data = await res.json();\n  return data;\n}`
                },
                {
                    h: 'حالات الواجهة: تحميل، خطأ، فاضي',
                    p: [
                        'المستخدم لازم يعرف إيه اللي بيحصل: "جاري التحميل..."، "حصل خطأ جرّب تاني"، "مفيش بيانات". الواجهة اللي بتسيب الشاشة فاضية بتخلي المستخدم يقفل التطبيق.',
                        'استخدم try/catch حوالين الطلب، واعرض رسالة واضحة بدل ما تسيب الخطأ في الكونسول.'
                    ],
                    code: `try {\n  setStatus("جاري التحميل...");\n  const data = await loadCourses();\n  render(data);\n} catch (err) {\n  setStatus("حصل خطأ، جرّب تاني");\n  console.error(err);\n}`
                },
                {
                    h: 'قاعدة البيانات بتدخل منين؟',
                    p: [
                        'الصفحة نفسها مبتتكلمش قاعدة بيانات مباشرة، لأن ده بيكشف بيانات الاتصال لأي حد. الترتيب الصح: الصفحة → API → قاعدة البيانات.',
                        'في المشاريع الحقيقية بتحط Supabase أو Firebase أو سيرفر Node بين الصفحة والبيانات، وده اللي بيحمي الصلاحيات.'
                    ]
                }
            ],
            practice: {
                task: 'اربط صفحتك بـ API مجاني بيرجّع بيانات (زي jsonplaceholder)، واعرض 5 عناصر، واظهر رسالة لو الطلب فشل.',
                steps: ['اكتب دالة async بتحمّل البيانات', 'شيك على res.ok', 'اعرض العناصر في قائمة', 'حط try/catch ورسالة خطأ للمستخدم'],
                solution: `async function load() {\n  const box = document.querySelector("#out");\n  box.textContent = "جاري التحميل...";\n  try {\n    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");\n    if (!res.ok) throw new Error(res.status);\n    const posts = await res.json();\n    box.innerHTML = "";\n    posts.forEach((p) => {\n      const el = document.createElement("p");\n      el.textContent = p.title;\n      box.appendChild(el);\n    });\n  } catch (e) {\n    box.textContent = "حصل خطأ في التحميل، جرّب تاني";\n  }\n}`
            },
            quiz: [
                { q: 'قبل ما تقرا JSON من الرد، تشيك على إيه؟', o: ['response.ok', 'response.type', 'مفيش حاجة'], a: 0, why: 'ok بيقولك الطلب نجح ولا لأ قبل ما تحاول تقرا البيانات.' },
                { q: 'ليه الصفحة مش بتتكلم مع قاعدة البيانات مباشرة؟', o: ['بطيء', 'بيكشف بيانات الاتصال والصلاحيات', 'مينفعش تقنيًا'], a: 1, why: 'لازم API في النص يحمي البيانات.' }
            ],
            recap: ['fetch + await + شيك على ok', 'الواجهة لازم تعرض تحميل وخطأ وفاضي', 'الصفحة بتكلم API، والـ API بيكلم قاعدة البيانات']
        },
        {
            minutes: 20,
            objectives: [
                'تنشر موقعك على النت مجانًا',
                'تفهم الفرق بين النشر على استضافة ثابتة واستضافة فيها سيرفر',
                'تعمل خطة صيانة وتحديث للموقع'
            ],
            blocks: [
                {
                    h: 'النشر: من فولدر على جهازك لرابط',
                    p: [
                        'الاستضافة الثابتة (GitHub Pages أو Netlify أو Cloudflare Pages) بتاخد ملفاتك وتعرضها على رابط، ومجانية للمشاريع الصغيرة.',
                        'شرط إن الموقع يبقى HTML و CSS و JS بس، من غير سيرفر. أي حاجة محتاجة سيرفر (دفع، تسجيل دخول) بتحتاج استضافة تانية.',
                        'على GitHub Pages: اعمل repository، ارفع الملفات، وفعّل Pages من Settings على branch main و root. اللينك بيبقى username.github.io/repo.'
                    ]
                },
                {
                    h: 'قبل النشر: قائمة تحقق',
                    p: ['النشر مش رفع ملفات وخلاص. القائمة دي بتوفر عليك مشاكل بعد ما اللينك يطلع للناس.'],
                    list: [
                        'الملف الأساسي اسمه index.html في الجذر',
                        'كل الصور والخطوط مساراتها صح (حروف كبيرة وصغيرة بتفرق)',
                        'الصفحة بتفتح على الموبايل من غير تمرير أفقي',
                        'مفيش كلمة سر أو مفتاح API مكتوب في الكود',
                        'الروابط الخارجية بتفتح في تاب جديد بـ rel="noopener"'
                    ]
                },
                {
                    h: 'الصيانة بعد النشر',
                    p: [
                        'الموقع مش بيخلص لما ينشر. راقب: هل بيفتح؟ هل الأخطاء بتظهر في الكونسول؟ هل فيه شكاوى من المستخدمين؟',
                        'استخدم git للنسخ: كل تعديل commit برسالة واضحة، فتقدر ترجع لأي نسخة شغالة لو حصلت مشكلة.'
                    ],
                    code: `git init\ngit add .\ngit commit -m "أول نسخة من الموقع"\ngit push origin main`
                }
            ],
            practice: {
                task: 'انشر صفحتك على GitHub Pages، وافتح اللينك من الموبايل، واتأكد إنها بتظهر صح، وبعدها عدّل سطر واحد وارفع التعديل وشوفه ظهر.',
                steps: ['اعمل repo جديد', 'ارفع الملفات على branch main', 'فعّل Pages من Settings', 'استنى دقيقة وافتح اللينك', 'عدّل وارفع واعمل refresh'],
                solution: `# من فولدر المشروع\n# 1) repo جديد على GitHub\n# 2) ارفع الملفات على main\n# 3) Settings → Pages → Deploy from a branch → main / (root)\n# 4) اللينك: https://USERNAME.github.io/REPO/`
            },
            quiz: [
                { q: 'إيه الشرط الأساسي للنشر على استضافة ثابتة؟', o: ['موقع HTML و CSS و JS بس', 'سيرفر Node', 'قاعدة بيانات'], a: 0, why: 'الاستضافة الثابتة بتعرض ملفات بس من غير تنفيذ.' },
                { q: 'ليه مينفعش تحط مفتاح API في كود الواجهة؟', o: ['بيبطّأ الموقع', 'أي حد يقدر يشوفه ويستخدمه', 'مينفعش تقنيًا'], a: 1, why: 'كود الواجهة مكشوف للجميع.' }
            ],
            recap: ['الاستضافة الثابتة مجانية ومناسبة للمواقع اللي مفيهاش سيرفر', 'قائمة التحقق قبل النشر بتوفر مشاكل كتير', 'git والنسخ بتنظم التحديث والرجوع']
        }
    ]
};
