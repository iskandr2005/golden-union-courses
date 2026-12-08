// محتوى كورس تطبيقات الموبايل: من اختيار التقنية لحد نسخة قابلة للتثبيت.

export const mobile = {
    courseId: 'mobile',
    lessons: [
        {
            minutes: 14,
            objectives: [
                'تختار التقنية المناسبة لتطبيقك',
                'تفهم دورة حياة التطبيق على الموبايل',
                'تجهّز بيئة تطوير شغالة على جهازك'
            ],
            blocks: [
                {
                    h: 'اختار التقنية قبل ما تكتب كود',
                    p: [
                        'قدامك طريقين: تطبيق أصلي (Native) بلغة الجهاز نفسه، أو تطبيق هجين/متعدد المنصات بكود واحد. كل طريق له تكلفة وفايدة.',
                        'لو هدفك توصل للناس بسرعة وبميزانية صغيرة، الكود الواحد (Flutter أو React Native) أسرع. لو التطبيق محتاج أداء عالي أو ميزات نظام عميقة، الأصلي أفضل.'
                    ],
                    list: [
                        'Flutter: كود واحد لأندرويد و iOS، واجهات سريعة، مجاني',
                        'React Native: JavaScript، مناسب لو انت أصلًا بتعرف ويب',
                        'Kotlin: أندرويد أصلي، أفضل تحكم',
                        'Swift: iOS أصلي، محتاج جهاز ماك'
                    ]
                },
                {
                    h: 'دورة حياة التطبيق',
                    p: [
                        'التطبيق مش بيشتغل زي صفحة ويب. ليه حالات: بيفتح، بيروح للخلفية، النظام بيقفله لو الذاكرة قلت، وبيرجع تاني. الكود لازم يتعامل مع كل حالة.',
                        'القاعدة: احفظ بيانات المستخدم قبل ما التطبيق يروح للخلفية، ومتخليش أي شغل طويل يشتغل وانت مش واثق إنه هيكمل.'
                    ]
                },
                {
                    h: 'تجهيز البيئة',
                    p: [
                        'لـ Flutter: نزّل SDK، وبعدين شغّل flutter doctor، وهو بيقولك الناقص: أندرويد ستوديو، محاكي، أو ترخيصات. متكملش غير لما كل حاجة تبقى ✓.',
                        'جرّب التطبيق على محاكي الأول، وبعدها على موبايل حقيقي، لأن المحاكي مش بيبان فيه بطء الأداء ولا مشاكل الشبكة.'
                    ],
                    code: `flutter doctor\nflutter create myapp\ncd myapp\nflutter run`
                }
            ],
            practice: {
                task: 'نزّل Flutter وشغّل flutter doctor لحد ما كل الفحوصات تبقى ✓، واعمل مشروع اسمه myapp وشغّله على المحاكي.',
                steps: ['نزّل SDK وضيفه للـ PATH', 'شغّل flutter doctor وحل الناقص', 'اعمل flutter create myapp', 'شغّل flutter run'],
                solution: `flutter doctor -v\nflutter create myapp\ncd myapp\nflutter run   # اختار الجهاز من القائمة`
            },
            quiz: [
                { q: 'إمتى تختار تطبيق أصلي؟', o: ['دايماً', 'لما تحتاج أداء عالي أو ميزات نظام عميقة', 'لما تكون مستعجل'], a: 1, why: 'الأصلي بيدي تحكم وأداء أعلى بتكلفة أكبر.' },
                { q: 'أمر flutter doctor بيعمل إيه؟', o: ['ينشر التطبيق', 'يفحص بيئة التطوير ويقول الناقص', 'يمسح المشروع'], a: 1, why: 'بيشخّص البيئة ويوريك المشاكل.' }
            ],
            recap: ['اختار التقنية على حسب الهدف والميزانية', 'التطبيق ليه دورة حياة لازم تتعامل معاها', 'flutter doctor أول خطوة قبل أي كود']
        },
        {
            minutes: 18,
            objectives: [
                'تبني واجهة فيها أكثر من شاشة وتنقّل بينها',
                'تستخدم القوائم والكروت والأزرار بشكل منظم',
                'تفهم الفرق بين Stateless و Stateful'
            ],
            blocks: [
                {
                    h: 'الواجهة عناصر فوق بعض',
                    p: [
                        'في Flutter كل حاجة Widget: نص، صورة، زر، وحتى الترتيب نفسه. الشاشة شجرة من الودجات: Column بيحطهم فوق بعض، Row جنب بعض، ListView بيلف عليهم.',
                        'ابدأ من الشكل: ارسم الشاشة على ورق، وقسّمها لصناديق، وبعدها اكتب الودجات.'
                    ],
                    code: `Scaffold(\n  appBar: AppBar(title: Text("كورساتي")),\n  body: ListView(\n    children: [\n      ListTile(title: Text("بايثون"), subtitle: Text("5 دروس")),\n      ListTile(title: Text("تطوير الويب"), subtitle: Text("5 دروس")),\n    ],\n  ),\n)`
                },
                {
                    h: 'التنقل بين الشاشات',
                    p: [
                        'Navigator.push بيفتح شاشة جديدة، و Navigator.pop بيرجع. كل شاشة Widget كامل، وممكن تاخد بيانات من الشاشة اللي قبلها.'
                    ],
                    code: `Navigator.push(\n  context,\n  MaterialPageRoute(builder: (_) => CoursePage(course: course)),\n);`
                },
                {
                    h: 'Stateless و Stateful',
                    p: [
                        'StatelessWidget واجهة مش بتتغير. StatefulWidget فيها حالة بتتغير (عدّاد، قائمة، تحميل) وبتعيد رسم نفسها لما الحالة تتغير بـ setState.',
                        'غلطة شائعة: تخزين الحالة في متغير عادي جوه الشاشة وتستنى الواجهة تتحدث لوحدها. من غير setState الواجهة مش هتتغير.'
                    ],
                    code: `class Counter extends StatefulWidget {\n  @override\n  State<Counter> createState() => _CounterState();\n}\n\nclass _CounterState extends State<Counter> {\n  int count = 0;\n  @override\n  Widget build(BuildContext context) {\n    return TextButton(\n      onPressed: () => setState(() => count++),\n      child: Text("ضغطات: $count"),\n    );\n  }\n}`
                }
            ],
            practice: {
                task: 'اعمل شاشة فيها قائمة بثلاث كورسات، ولما تضغط على كورس تفتح شاشة تفاصيل فيها اسمه وعدد دروسه وزرار رجوع.',
                steps: ['اعمل ListView بثلاث ListTile', 'حط onTap لكل واحد', 'اعمل شاشة تفاصيل بتاخد بيانات الكورس', 'استخدم Navigator.push و pop'],
                solution: `ListView(\n  children: courses.map((c) => ListTile(\n    title: Text(c.title),\n    subtitle: Text("\${c.lessons} دروس"),\n    onTap: () => Navigator.push(context,\n      MaterialPageRoute(builder: (_) => CoursePage(course: c))),\n  )).toList(),\n)`
            },
            quiz: [
                { q: 'امتى تستخدم StatefulWidget؟', o: ['لما الواجهة فيها بيانات بتتغير', 'دايماً', 'لما مفيش بيانات'], a: 0, why: 'الحالة المتغيرة محتاجة Stateful مع setState.' },
                { q: 'إيه اللي بيرجعك للشاشة السابقة؟', o: ['Navigator.push', 'Navigator.pop', 'setState'], a: 1, why: 'pop بيقفل الشاشة الحالية ويرجع.' }
            ],
            recap: ['كل حاجة Widget والشاشة شجرة', 'Navigator للتنقل بين الشاشات', 'setState هي اللي بتحدّث الواجهة']
        },
        {
            minutes: 18,
            objectives: [
                'تتعامل مع بيانات المستخدم والتحقق منها',
                'تحفظ بيانات محليًا على الجهاز',
                'تتعامل مع الصلاحيات والإنترنت'
            ],
            blocks: [
                {
                    h: 'التحقق من المدخلات',
                    p: [
                        'أي خانة بيستخدمها المستخدم لازم تتحقق قبل ما تتحفظ: فاضي؟ رقم؟ إيميل صح؟ التحقق في الواجهة بيمنع أخطاء كتير قبل ما توصل للبيانات.',
                        'في Flutter استخدم Form مع TextFormField و validator.'
                    ],
                    code: `final formKey = GlobalKey<FormState>();\nForm(\n  key: formKey,\n  child: TextFormField(\n    validator: (v) => (v == null || v.trim().isEmpty) ? "اكتب اسمك" : null,\n  ),\n)\n// عند الإرسال:\nif (formKey.currentState!.validate()) { /* كمل */ }`
                },
                {
                    h: 'التخزين المحلي',
                    p: [
                        'shared_preferences بيحفظ قيم بسيطة (نص، رقم، بوليان)، و sqflite أو Hive لقواعد بيانات محلية أكبر.',
                        'القاعدة: البيانات البسيطة في prefs، وأي بيانات ليها بحث أو علاقات في قاعدة بيانات محلية.'
                    ],
                    code: `final prefs = await SharedPreferences.getInstance();\nawait prefs.setString("name", "هاني");\nfinal name = prefs.getString("name") ?? "";`
                },
                {
                    h: 'الصلاحيات والإنترنت',
                    p: [
                        'الكاميرا والموقع والإشعارات محتاجة صلاحية من المستخدم. اطلبها وقت الحاجة مع سبب واضح، مش أول ما التطبيق يفتح.',
                        'وكل نداء شبكة لازم يتعامل مع حالات: تحميل، نجاح، فشل، ومفيش إنترنت. التطبيق اللي بيهنج من غير نت الناس بتحذفه.'
                    ]
                }
            ],
            practice: {
                task: 'اعمل شاشة إعدادات فيها خانة اسم وخانة رقم، تتحقق إن الاسم مش فاضي والرقم 11 رقم، وتحفظهم محليًا وتقراهم لما تفتح تاني.',
                steps: ['حط Form مع خانتين', 'اكتب validator لكل واحدة', 'احفظ بـ shared_preferences', 'اقرا القيم في initState واعرضها'],
                solution: `validator: (v) {\n  if (v == null || v.trim().isEmpty) return "الاسم مطلوب";\n  return null;\n},\n// للرقم:\nvalidator: (v) => (v != null && v.trim().length == 11) ? null : "الرقم لازم 11 رقم",`
            },
            quiz: [
                { q: 'أفضل مكان لتخزين إعدادات بسيطة زي الاسم؟', o: ['shared_preferences', 'قاعدة بيانات كاملة', 'ملف نصي على السيرفر'], a: 0, why: 'prefs مصمم للقيم البسيطة.' },
                { q: 'امتى تطلب صلاحية الكاميرا؟', o: ['أول ما التطبيق يفتح', 'وقت ما المستخدم يحتاجها مع سبب واضح', 'مبتطلبش'], a: 1, why: 'الطلب في وقته مع السبب بيقلل الرفض.' }
            ],
            recap: ['التحقق من المدخلات قبل الحفظ', 'prefs للبسيط وقاعدة بيانات للكبير', 'الصلاحيات وقت الحاجة والإنترنت بيتعامل معاه']
        },
        {
            minutes: 16,
            objectives: [
                'تربط التطبيق بـ API وتتعامل مع الأخطاء',
                'تعرض حالة التحميل للمستخدم',
                'تتعامل مع البيانات القديمة (الكاش)'
            ],
            blocks: [
                {
                    h: 'نداء الشبكة',
                    p: [
                        'http package بيبعت الطلبات. أي طلب محتاج timeout، ومحتاج شيك على statusCode، ومحتاج try/catch عشان التطبيق ميقفلش لو النت فصل.',
                        'افصل طبقة الشبكة عن الواجهة: دالة واحدة بترجع البيانات أو بترفع خطأ، والواجهة بتتعامل مع الحالتين.'
                    ],
                    code: `Future<List<Course>> fetchCourses() async {\n  final res = await http\n      .get(Uri.parse("https://api.example.com/courses"))\n      .timeout(const Duration(seconds: 10));\n  if (res.statusCode != 200) throw Exception("فشل التحميل");\n  final data = jsonDecode(utf8.decode(res.bodyBytes)) as List;\n  return data.map((e) => Course.fromJson(e)).toList();\n}`
                },
                {
                    h: 'شاشة بتحترم المستخدم',
                    p: [
                        'كل شاشة بتحمّل بيانات لازم يكون فيها ثلاث حالات: مؤشر تحميل، رسالة خطأ بزرار "جرّب تاني"، والمحتوى. غير كده المستخدم مش عارف يحصل إيه.',
                        'استخدم FutureBuilder أو إدارة حالة بسيطة، وابدأ بمؤشر تحميل واضح.'
                    ]
                },
                {
                    h: 'الكاش: البيانات مش بتيجي في ثانية',
                    p: [
                        'خزّن آخر نسخة من البيانات محليًا واعرضها فورًا، وحدّثها من الشبكة في الخلفية. ده الفرق بين تطبيق حاسس إنه سريع وتطبيق بطيء.'
                    ]
                }
            ],
            practice: {
                task: 'اربط شاشة الكورسات بـ API حقيقي، وضيف الحالات الثلاث، وجرّب تفصل النت وتشوف إيه اللي بيظهر.',
                steps: ['اكتب دالة fetch مع timeout', 'استخدم FutureBuilder', 'اعرض مؤشر ورسالة خطأ بزرار', 'جرّب من غير نت'],
                solution: `FutureBuilder<List<Course>>(\n  future: fetchCourses(),\n  builder: (context, snap) {\n    if (snap.connectionState == ConnectionState.waiting) {\n      return const Center(child: CircularProgressIndicator());\n    }\n    if (snap.hasError) {\n      return Center(child: Text("مفيش اتصال، جرّب تاني"));\n    }\n    final items = snap.data ?? [];\n    return ListView(children: items.map((c) => CourseTile(c)).toList());\n  },\n)`
            },
            quiz: [
                { q: 'إيه اللي لازم يكون في كل نداء شبكة؟', o: ['timeout وفحص الحالة ومعالجة الخطأ', 'loop', 'طباعة بس'], a: 0, why: 'من غيرهم التطبيق بيهنج أو بيقفل.' },
                { q: 'فايدة الكاش إيه؟', o: ['يعرض بيانات فورًا ويحدّث بعدها', 'يمنع التحديث', 'يوفر مساحة'], a: 0, why: 'بيخلي التطبيق حاسس إنه أسرع.' }
            ],
            recap: ['طبقة شبكة منفصلة مع timeout ومعالجة أخطاء', 'ثلاث حالات للشاشة دايماً', 'الكاش بيحسّن الإحساس بالسرعة']
        },
        {
            minutes: 18,
            objectives: [
                'تجهّز نسخة قابلة للتثبيت على الموبايل',
                'تختبر قبل النشر',
                'تعرف خطوات النشر على Google Play'
            ],
            blocks: [
                {
                    h: 'بناء النسخة',
                    p: [
                        'flutter build apk --release بيطلع ملف APK تقدر تنزّله على أي موبايل أندرويد للتجربة. و flutter build appbundle بيطلع ملف AAB للنشر على Google Play.',
                        'قبل البناء، غيّر اسم التطبيق والأيقونة ورقم الإصدار، وتأكد إن مفيش مفتاح API مكتوب في الكود.'
                    ],
                    code: `flutter build apk --release\nflutter build appbundle --release`
                },
                {
                    h: 'اختبر زي مستخدم حقيقي',
                    p: [
                        'جرّب التطبيق على موبايل حقيقي بشاشة صغيرة، ومع نت ضعيف، ومع بيانات فاضية. الأخطاء اللي بتظهر هنا هي اللي بتقيّم التطبيق في المتجر.'
                    ]
                },
                {
                    h: 'النشر على Google Play',
                    p: [
                        'محتاج حساب مطوّر (رسوم لمرة واحدة)، وسياسة خصوصية، ووصف وأيقونة وصور شاشة. المراجعة بتاخد أيام، والرفض بيحصل لأسباب بسيطة زي نقص سياسة الخصوصية.',
                        'متوعدش الناس بموعد نشر قبل ما التطبيق يقبل فعلاً.'
                    ]
                }
            ],
            practice: {
                task: 'ابني نسخة release من تطبيقك، ركّبها على موبايل أندرويد حقيقي، وجرّب كل شاشة، واكتب ثلاث مشاكل لقيتها.',
                steps: ['غيّر الاسم والإصدار', 'شغّل flutter build apk --release', 'انقل الملف للموبايل وركّبه', 'جرّب الشاشات وسجّل المشاكل'],
                solution: `flutter build apk --release\n# الملف في: build/app/outputs/flutter-apk/app-release.apk\n# انقله للموبايل بالكابل أو بأي طريقة، وفعّل تثبيت من مصادر غير معروفة`
            },
            quiz: [
                { q: 'ملف AAB بيتستخدم في إيه؟', o: ['النشر على Google Play', 'التثبيت المباشر', 'الاختبار المحلي'], a: 0, why: 'Play بيطلب AAB للنشر.' },
                { q: 'إيه أهم حاجة تتأكد منها قبل النشر؟', o: ['إن مفيش مفاتيح مكتوبة في الكود', 'حجم الخط', 'عدد الشاشات'], a: 0, why: 'المفاتيح المكشوفة خطر أمني مباشر.' }
            ],
            recap: ['APK للتجربة و AAB للنشر', 'اختبر على موبايل حقيقي', 'النشر محتاج حساب وسياسة خصوصية ومراجعة']
        }
    ]
};
