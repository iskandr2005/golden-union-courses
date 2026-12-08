// محتوى كورس قواعد البيانات: من الجداول للاستعلامات للتحسين.

export const databases = {
    courseId: 'databases',
    lessons: [
        {
            minutes: 14,
            objectives: ['تفهم الجدول والصف والعمود', 'تكتب أول جدول وتدخل بيانات', 'تعرف أنواع البيانات الأساسية'],
            blocks: [
                {
                    h: 'قاعدة البيانات إيه؟',
                    p: [
                        'قاعدة البيانات مكان منظم لتخزين البيانات بشكل تقدر تسأله أسئلة بسرعة. الجدول زي شيت إكسيل: أعمدة ثابتة وصفوف بيانات.',
                        'الفرق عن الشيت إن قاعدة البيانات بتمنع البيانات الغلط، وبتقدر تستعلم منها بسرعة مع ملايين الصفوف.'
                    ],
                    code: `CREATE TABLE students (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  email TEXT UNIQUE,\n  enrolled_at TEXT NOT NULL\n);\n\nINSERT INTO students (name, email, enrolled_at)\nVALUES ('هاني وليد', 'hany@example.com', '2026-12-08');`
                },
                {
                    h: 'أنواع البيانات',
                    p: ['اختار النوع الصح من الأول، لأن تغييره بعدين بيوجع.'],
                    list: ['INTEGER: أرقام صحيحة', 'NUMERIC/DECIMAL: مبالغ (مش FLOAT)', 'TEXT: نصوص', 'DATE/TIMESTAMP: تواريخ', 'BOOLEAN: صح/غلط']
                },
                {
                    h: 'الاستعلام الأساسي',
                    p: [
                        'SELECT بيختار أعمدة، FROM بيحدد الجدول، WHERE بيفلتر، ORDER BY بيرتب، LIMIT بيحدد العدد. ده 90% من شغلك اليومي.'
                    ],
                    code: `SELECT name, email\nFROM students\nWHERE enrolled_at >= '2026-12-01'\nORDER BY name\nLIMIT 10;`
                }
            ],
            practice: {
                task: 'اعمل جدول courses(id, title, price, active) وأدخل 3 كورسات، واكتب استعلام بيرجّع الكورسات الفعّالة مرتبة بالسعر.',
                steps: ['اعمل الجدول بالأنواع الصح', 'أدخل 3 صفوف', 'استخدم WHERE active = 1', 'رتب بالسعر'],
                solution: `CREATE TABLE courses (\n  id INTEGER PRIMARY KEY,\n  title TEXT NOT NULL,\n  price NUMERIC NOT NULL,\n  active BOOLEAN NOT NULL DEFAULT 1\n);\nINSERT INTO courses (title, price) VALUES ('بايثون', 199), ('تطوير الويب', 199), ('الأمن السيبراني', 249);\n\nSELECT title, price FROM courses WHERE active = 1 ORDER BY price DESC;`
            },
            quiz: [
                { q: 'أنسب نوع للمبلغ؟', o: ['FLOAT', 'NUMERIC', 'TEXT'], a: 1, why: 'NUMERIC بيحفظ الكسور بدقة للمبالغ.' },
                { q: 'إيه اللي بيفلتر الصفوف؟', o: ['WHERE', 'ORDER BY', 'LIMIT'], a: 0, why: 'WHERE بيحدد الصفوف اللي ترجع.' }
            ],
            recap: ['الجدول أعمدة ثابتة وصفوف بيانات', 'اختار النوع الصح من الأول', 'SELECT و WHERE و ORDER BY هما الأساس']
        },
        {
            minutes: 16,
            objectives: ['تستخدم JOIN بين جدولين', 'تعمل تجميع بـ GROUP BY', 'تفهم NULL وإزاي تتعامل معاه'],
            blocks: [
                {
                    h: 'JOIN: ربط الجداول',
                    p: [
                        'البيانات بتتوزع على جداول مترابطة: طلاب وكورسات وتسجيل. JOIN بيرجّعهم في نتيجة واحدة بالمفتاح المشترك.',
                        'INNER JOIN بيرجّع المتطابق بس، و LEFT JOIN بيرجّع كل صفوف الجدول الأول حتى لو مفيش تطابق.'
                    ],
                    code: `SELECT s.name, c.title\nFROM enrollments e\nJOIN students s ON s.id = e.student_id\nJOIN courses c ON c.id = e.course_id;`
                },
                {
                    h: 'التجميع',
                    p: [
                        'GROUP BY بيجمع الصفوف في مجموعات، والدوال COUNT و SUM و AVG بتحسب لكل مجموعة. HAVING بيفلتر المجموعات بعد التجميع، مش الصفوف.'
                    ],
                    code: `SELECT c.title, COUNT(*) AS students, SUM(c.price) AS revenue\nFROM enrollments e\nJOIN courses c ON c.id = e.course_id\nGROUP BY c.title\nHAVING COUNT(*) >= 2;`
                },
                {
                    h: 'NULL مش صفر',
                    p: [
                        'NULL معناها قيمة مش موجودة، مش صفر ومش نص فاضي. أي مقارنة مع NULL بترجع مجهول، فبنستخدم IS NULL و IS NOT NULL.',
                        'وخد بالك: COUNT(*) بيعد كل الصفوف، COUNT(column) بيتجاهل NULL.'
                    ],
                    code: `SELECT * FROM students WHERE email IS NULL;\nSELECT COUNT(*) AS all_rows, COUNT(email) AS with_email FROM students;`
                }
            ],
            practice: {
                task: 'اعمل جدول enrollments، واكتب استعلام بيرجّع اسم كل كورس وعدد الطلاب فيه، مرتب من الأكبر للأصغر.',
                steps: ['اعمل جدول enrollments(student_id, course_id)', 'أدخل بيانات', 'JOIN مع courses', 'GROUP BY مع COUNT'],
                solution: `SELECT c.title, COUNT(e.student_id) AS students\nFROM courses c\nLEFT JOIN enrollments e ON e.course_id = c.id\nGROUP BY c.title\nORDER BY students DESC;`
            },
            quiz: [
                { q: 'إيه الفرق بين INNER JOIN و LEFT JOIN؟', o: ['مفيش فرق', 'LEFT بيرجّع كل صفوف الجدول الأول حتى بدون تطابق', 'INNER أسرع دايماً'], a: 1, why: 'LEFT بيحافظ على صفوف الجدول الأول.' },
                { q: 'إزاي تفلتر مجموعات بعد التجميع؟', o: ['WHERE', 'HAVING', 'ORDER BY'], a: 1, why: 'HAVING بتشتغل على نتائج التجميع.' }
            ],
            recap: ['JOIN بيربط الجداول بالمفاتيح', 'GROUP BY و HAVING للتجميع والفلترة', 'NULL بيتفحص بـ IS NULL']
        },
        {
            minutes: 16,
            objectives: ['تعدّل البيانات بأمان', 'تستخدم المعاملات (transactions)', 'تفهم الفرق بين التعديل والحذف'],
            blocks: [
                {
                    h: 'UPDATE و DELETE',
                    p: [
                        'UPDATE بيغيّر صفوف، و DELETE بيحذفها. أخطر غلطة في الشغل: تنفّذ UPDATE من غير WHERE، فتغيّر كل الجدول.',
                        'القاعدة: اكتب SELECT بنفس الشرط الأول، شوف الصفوف اللي هتتأثر، وبعدها حوّله لـ UPDATE.'
                    ],
                    code: `-- الأول شوف\nSELECT * FROM courses WHERE id = 3;\n\n-- بعدها عدّل\nUPDATE courses SET price = 249 WHERE id = 3;\n\n-- الحذف بنفس الحذر\nDELETE FROM enrollments WHERE student_id = 12 AND course_id = 3;`
                },
                {
                    h: 'المعاملات',
                    p: [
                        'المعاملة (transaction) بتخلي مجموعة عمليات تنجح كلها أو تفشل كلها. تحويل مبلغ من حساب لحساب لازم يكون معاملة واحدة، وإلا الفلوس تختفي أو تتكرر.',
                        'BEGIN لبداية، COMMIT للتثبيت، ROLLBACK للرجوع.'
                    ],
                    code: `BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;`
                },
                {
                    h: 'الحذف الناعم',
                    p: [
                        'في الأنظمة الحقيقية نادرًا ما بنحذف صف فعليًا. بنحط عمود deleted_at وبنفلتر عليه. كده البيانات قابلة للاسترجاع والمراجعة، ومش بنكسر تقارير قديمة.'
                    ]
                }
            ],
            practice: {
                task: 'زوّد سعر كورس معين بـ 20%، واتأكد بالـ SELECT قبل وبعد، وبعدها جرّب معاملة تحويل رصيد وتلغيها بـ ROLLBACK.',
                steps: ['SELECT قبل التعديل', 'UPDATE بـ WHERE', 'SELECT بعد التعديل', 'BEGIN ثم تعديلين ثم ROLLBACK'],
                solution: `SELECT id, price FROM courses WHERE id = 2;\nUPDATE courses SET price = price * 1.2 WHERE id = 2;\nSELECT id, price FROM courses WHERE id = 2;\n\nBEGIN;\nUPDATE accounts SET balance = balance - 50 WHERE id = 1;\nROLLBACK;`
            },
            quiz: [
                { q: 'إيه أخطر غلطة في UPDATE؟', o: ['نسيان WHERE', 'استخدام NUMERIC', 'الترتيب'], a: 0, why: 'من غير WHERE بتغيّر كل الصفوف.' },
                { q: 'ROLLBACK بيعمل إيه؟', o: ['يثبت التغييرات', 'يرجع عن التغييرات في المعاملة', 'يحذف الجدول'], a: 1, why: 'بيلغي المعاملة المفتوحة.' }
            ],
            recap: ['اختبر بـ SELECT قبل UPDATE أو DELETE', 'المعاملات بتحمي العمليات المترابطة', 'الحذف الناعم أأمن من الحذف الفعلي']
        },
        {
            minutes: 15,
            objectives: ['تفهم الفهرس وإزاي يسرّع', 'تقرا خطة التنفيذ', 'تعرف الاستعلامات البطيئة الشائعة'],
            blocks: [
                {
                    h: 'الفهرس زي فهرس الكتاب',
                    p: [
                        'من غير فهرس، قاعدة البيانات بتقرا كل الصفوف عشان تلاقي اللي انت عايزه. الفهرس بيخليها تروح للصف مباشرة.',
                        'الفهرس على أعمدة WHERE و JOIN، مش على كل الأعمدة. كل فهرس بياخد مساحة وبيبطّأ الإدخال.'
                    ],
                    code: `CREATE INDEX idx_enroll_student ON enrollments(student_id);\nCREATE INDEX idx_enroll_course ON enrollments(course_id);`
                },
                {
                    h: 'خطة التنفيذ',
                    p: [
                        'EXPLAIN بيقولك قاعدة البيانات هتنفّذ الاستعلام إزاي: بيدوّر كامل ولا بيستخدم فهرس. لو شفت SCAN على جدول كبير، فيه مشكلة.',
                        'قِس بالزمن الفعلي، متخمنش.'
                    ],
                    code: `EXPLAIN QUERY PLAN\nSELECT * FROM enrollments WHERE student_id = 42;`
                },
                {
                    h: 'أخطاء شائعة بتقتل الأداء',
                    p: ['الاستعلام جوه حلقة (N+1)، وفهرسة عمود وتفلتر عليه بدالة، وجلب كل الأعمدة بدل اللي محتاجه بس.'],
                    list: [
                        'استعلام جوه loop: اجمعهم في استعلام واحد',
                        'WHERE LOWER(email) = ... بيمنع استخدام الفهرس',
                        'SELECT * بيسحب بيانات مش محتاجها'
                    ]
                }
            ],
            practice: {
                task: 'شغّل EXPLAIN على استعلام بيفلتر بـ student_id، وشوف هل بيستخدم الفهرس، وبعدها قارن قبل وبعد إضافة الفهرس.',
                steps: ['شغّل EXPLAIN قبل الفهرس', 'ضيف الفهرس', 'شغّل EXPLAIN تاني', 'قارن النتيجة'],
                solution: `EXPLAIN QUERY PLAN SELECT * FROM enrollments WHERE student_id = 42;\nCREATE INDEX idx_enroll_student ON enrollments(student_id);\nEXPLAIN QUERY PLAN SELECT * FROM enrollments WHERE student_id = 42;\n-- المفروض تشوف SEARCH بدل SCAN`
            },
            quiz: [
                { q: 'الفهرس بيتحط على أعمدة إيه؟', o: ['كل الأعمدة', 'اللي بتفلتر أو تربط بيها كتير', 'الأعمدة النصية بس'], a: 1, why: 'الفهرسة الزيادة بتضر.' },
                { q: 'SCAN في خطة التنفيذ معناها إيه؟', o: ['بحث كامل في الجدول', 'استخدام فهرس', 'خطأ'], a: 0, why: 'SCAN = قراءة كل الصفوف.' }
            ],
            recap: ['الفهرس بيسرّع البحث على أعمدة الاستعلام', 'EXPLAIN بيوريك الخطة', 'N+1 و SELECT * من أسباب البطء']
        },
        {
            minutes: 16,
            objectives: ['تصمم قاعدة بيانات لتطبيق حقيقي', 'تستخدم النسخ الاحتياطي', 'تعرف إمتى تحتاج خادم قاعدة بيانات'],
            blocks: [
                {
                    h: 'التصميم من الاستخدام',
                    p: [
                        'ابدأ من الأسئلة اللي التطبيق هيسألها: مين الطلاب في الكورس؟ إيه إجمالي الإيراد الشهر ده؟ كل سؤال بيحدد جدول وعمود وفهرس.',
                        'التطبيع (normalization) بيمنع تكرار البيانات، لكن التطبيع الزيادة بيصعّب الاستعلام. وازن بين الاتنين.'
                    ]
                },
                {
                    h: 'النسخ الاحتياطي',
                    p: [
                        'قاعدة البيانات أهم أصل في النظام. نسخة يومية تلقائية في مكان تاني، وتجربة استرجاع شهرية. مفيش excuses هنا.',
                        'في SQLite الملف نفسه هو القاعدة، فانسخه بأمر .backup مش بـ copy وقت الشغل.'
                    ]
                },
                {
                    h: 'SQLite ولا خادم؟',
                    p: [
                        'SQLite ممتاز لتطبيق صغير أو تطبيق موبايل أو موقع بزوار قليلين، وصفر تكلفة تشغيل. PostgreSQL أو MySQL لما يبقى فيه مستخدمين متزامنين كتير وكتابة كثيفة.',
                        'القاعدة: ابدأ بسيط، وانتقل لما الحاجة تثبت إنك محتاج.'
                    ]
                }
            ],
            practice: {
                task: 'صمم قاعدة بيانات لتطبيق كورسات: طلاب، كورسات، اشتراكات، ودفعات. اكتب الجداول والعلاقات وثلاث استعلامات محتاجها التطبيق.',
                steps: ['حدد الأسئلة المطلوبة', 'اكتب الجداول والمفاتيح', 'اكتب الاستعلامات', 'أضف الفهارس اللازمة'],
                solution: `students(id, name, phone)\ncourses(id, title, price)\nsubscriptions(id, student_id, course_id, starts_at, ends_at)\npayments(id, subscription_id, amount, paid_at)\n\n-- 1) طلاب كورس معين\nSELECT s.name FROM subscriptions sub JOIN students s ON s.id = sub.student_id WHERE sub.course_id = 3;\n-- 2) إيراد شهر\nSELECT SUM(amount) FROM payments WHERE paid_at >= '2026-12-01';\n-- 3) اشتراكات هتنتهي الشهر ده\nSELECT * FROM subscriptions WHERE ends_at < '2027-01-01';`
            },
            quiz: [
                { q: 'إمتى تنتقل من SQLite لخادم قاعدة بيانات؟', o: ['لما يبقى فيه كتابة كثيرة ومستخدمين متزامنين', 'لما الجدول يبقى 100 صف', 'من الأول'], a: 0, why: 'SQLite بيقف عند التزامن العالي.' },
                { q: 'إيه اللي بيمنع فقدان البيانات؟', o: ['نسخة احتياطية متجربة في مكان تاني', 'الفهرس', 'JOIN'], a: 0, why: 'النسخة الاحتياطية المتجربة هي الضمانة.' }
            ],
            recap: ['التصميم بيبدأ من الأسئلة', 'نسخة احتياطية يومية ومتجربة', 'ابدأ بـ SQLite وانتقل عند الحاجة']
        }
    ]
};
