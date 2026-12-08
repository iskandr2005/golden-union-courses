// مسار تطوير الويب والتطبيقات — المستوى الرابع (احتراف).
// 5 وحدات، 19 درس، 5 امتحانات وحدات، ووحدة تقييم نهائي بـ 40 سؤال ومهمة عملية 90 دقيقة.
// الشكل الكامل في docs/premium-manifest.md، والمعرّفات ثابتة لأنها مفاتيح التقدّم.
// التوقيتات في الشباتر مبنية على تقسيم زمن الدرس على فصوله في السرد، وبتتظبط على الفيديو الحقيقي أول ما يترفع.

export const level = {
  "field": "dev",
  "level": "pro",
  "units": [
    {
      "id": "dev-p-u1",
      "title": "من الواجهة للنظام: خدمة وقاعدة بيانات",
      "summary": "خدمة حقيقية على جهازك، وتحقق وأخطاء في مكان واحد، وقاعدة بيانات بعلاقات واستعلامات آمنة، وجلسة بتحمي مسار، ونشر بلينك شغال.",
      "series": "web",
      "lessons": [
        {
          "id": "dev-p-u1-l1",
          "title": "الخدمة من الأول: مسار ورد",
          "summary": "الخدمة إيه ومين بيكلم مين، وأول مسار بيرد، وقراءة المدخلات، والرد وشكله، والأخطاء كحالات.",
          "minutes": 14,
          "video": null,
          "goals": [
            "تشغّل خدمة على جهازك وترد على طلب",
            "تفرّق بين المسار والطريقة",
            "توصّل الواجهة بالخدمة وتقرا الرد"
          ],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:15",
              "title": "مين بيكلم مين"
            },
            {
              "t": "02:20",
              "title": "أول خدمة بتشتغل بأمر"
            },
            {
              "t": "03:40",
              "title": "المسار والطريقة"
            },
            {
              "t": "04:55",
              "title": "قراءة المدخلات"
            },
            {
              "t": "06:05",
              "title": "الرد وشكله"
            },
            {
              "t": "07:10",
              "title": "الأخطاء كحالات"
            },
            {
              "t": "08:30",
              "title": "تشغيل الواجهة والخدمة مع بعض"
            },
            {
              "t": "09:40",
              "title": "خدمة على جهازك مقابل خدمة منشورة"
            },
            {
              "t": "10:50",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الخدمة برنامج بيسمع لطلبات ويرد. المتصفح بيشتغل عند المستخدم، والخدمة بتشتغل في مكان تاني، واللي بيمشي بينهم طلب ورد. أول خدمة بتكتبها هي أصغر حاجة تشتغل فعلًا."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import http from \"node:http\";\n\nconst server = http.createServer((req, res) => {\n  if (req.method === \"GET\" && req.url === \"/api/items\") {\n    res.writeHead(200, { \"Content-Type\": \"application/json; charset=utf-8\" });\n    res.end(JSON.stringify({ items: [{ id: 1, title: \"أول عنصر\" }] }));\n    return;\n  }\n  res.writeHead(404, { \"Content-Type\": \"application/json; charset=utf-8\" });\n  res.end(JSON.stringify({ error: \"مش موجود\" }));\n});\n\nserver.listen(3000, () => console.log(\"الخدمة سامعة على 3000\"));"
            },
            {
              "type": "text",
              "text": "شغّل الملف، وبعدها افتح المسار في المتصفح. لو ظهر الرد، يبقى عندك خدمة. ولو قفلت النافذة، الخدمة بتقف، والمسار بيرجع خطأ اتصال."
            },
            {
              "type": "code",
              "lang": "bash",
              "code": "node server.js\n# وفي نافذة تانية\ncurl http://localhost:3000/api/items\ncurl -i http://localhost:3000/nope"
            },
            {
              "type": "text",
              "text": "الرد ليه حالة وجسم. الحالة بتقول حصل إيه، والجسم فيه البيانات. وكتابة الرد مرتين في نفس الطلب بتعمل خطأ، لأن الرد بيتبعت مرة واحدة بس."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function send(res, status, body) {\n  res.writeHead(status, { \"Content-Type\": \"application/json; charset=utf-8\" });\n  res.end(JSON.stringify(body));\n}"
            },
            {
              "type": "text",
              "text": "المدخلات بتيجي من تلات أماكن: المسار نفسه، ومعاملات في الرابط بعد علامة الاستفهام، وجسم الطلب. وكل واحد بيتقرا بطريقته."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const url = new URL(\"http://localhost:3000/api/items?id=7&sort=title\");\nconsole.log(url.pathname);                 // /api/items\nconsole.log(url.searchParams.get(\"id\"));   // 7\nconsole.log(url.searchParams.get(\"sort\")); // title"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const res = await fetch(\"http://localhost:3000/api/items\");\nif (!res.ok) throw new Error(\"الخدمة ردت بحالة \" + res.status);\nconst data = await res.json();\nconsole.log(data.items.length); // 1"
            }
          ],
          "exercise": {
            "task": "شغّل خدمة بمسار واحد بيرد ببيانات، ووصّل الواجهة بيها، وجرّب مسار مش موجود وشوف الحالة اللي رجعت.",
            "hint": "ابدأ بالخدمة لوحدها في المتصفح، وبعدها اكتب الواجهة. المسار الغلط بيرجع 404 من آخر سطر في الخدمة.",
            "solution": "// server.js\nimport http from \"node:http\";\nhttp.createServer((req, res) => {\n  if (req.method === \"GET\" && req.url === \"/api/items\") {\n    res.writeHead(200, { \"Content-Type\": \"application/json\" });\n    res.end(JSON.stringify({ items: [{ id: 1, title: \"قلم\" }] }));\n    return;\n  }\n  res.writeHead(404, { \"Content-Type\": \"application/json\" });\n  res.end(JSON.stringify({ error: \"مش موجود\" }));\n}).listen(3000);"
          }
        },
        {
          "id": "dev-p-u1-l2",
          "title": "التحقق والأخطاء في الخدمة",
          "summary": "المدخل غير موثوق، والتحقق في مكان واحد، ورسالة خطأ مفيدة، وأكواد الحالة، والأخطاء غير المتوقعة والسجلات.",
          "minutes": 14,
          "video": null,
          "goals": [
            "تحط تحقق واحد لكل المسارات",
            "ترجع رسالة خطأ بتقول المطلوب",
            "تمسك الأخطاء غير المتوقعة عند الحد"
          ],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:40",
              "title": "المدخل غير موثوق دايمًا"
            },
            {
              "t": "02:55",
              "title": "التحقق في مكان واحد"
            },
            {
              "t": "04:05",
              "title": "الحقول المطلوبة وأنواعها"
            },
            {
              "t": "05:15",
              "title": "رسالة الخطأ المفيدة"
            },
            {
              "t": "06:30",
              "title": "أكواد الحالة اللي بتفرق"
            },
            {
              "t": "08:05",
              "title": "الأخطاء غير المتوقعة وحمايتها"
            },
            {
              "t": "09:30",
              "title": "السجلات"
            },
            {
              "t": "10:35",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الخدمة اللي بتقبل أي حاجة هتقع. التحقق بوابة قبل البيانات: كل مدخل بيعدي عليها، وكل رفض بيقول أي حقل وأي سبب."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function validateItem(body) {\n  const errors = [];\n  if (typeof body.title !== \"string\" || body.title.trim().length < 3) {\n    errors.push(\"العنوان لازم 3 حروف على الأقل\");\n  }\n  if (!Number.isInteger(body.qty) || body.qty < 1) {\n    errors.push(\"الكمية لازم رقم صحيح أكبر من صفر\");\n  }\n  return errors;\n}\n\nconsole.log(validateItem({ title: \"قلم\", qty: 2 }));   // []\nconsole.log(validateItem({ title: \"ق\", qty: 0 }));     // رسالتين"
            },
            {
              "type": "text",
              "text": "التحقق في دالة واحدة، وكل المسارات بتناديها. لو كتبت القواعد في كل مسار، هتعدّل واحدة وتنسى الباقي، والقواعد هتختلف من مسار لمسار."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "async function readJson(req) {\n  let raw = \"\";\n  for await (const chunk of req) {\n    raw += chunk;\n    if (raw.length > 10000) throw new Error(\"الطلب كبير\");\n  }\n  try {\n    return JSON.parse(raw);\n  } catch {\n    throw new Error(\"الشكل مش JSON\");\n  }\n}"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "class HttpError extends Error {\n  constructor(status, message) {\n    super(message);\n    this.status = status;\n  }\n}\n\nconst bad = new HttpError(400, \"العنوان مطلوب\");\nconsole.log(bad.status, bad.message); // 400 العنوان مطلوب"
            },
            {
              "type": "note",
              "text": "رسالة الخطأ للمستخدم، مش للمطور. ممنوع فيها أسماء الجداول ولا مسارات الملفات ولا تفاصيل داخلية، لأنها معلومة بتساعد اللي بيحاول يكسر النظام."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function handle(fn) {\n  return async (req, res) => {\n    try {\n      await fn(req, res);\n    } catch (err) {\n      console.error(\"خطأ غير متوقع:\", err.message);\n      const status = err.status || 500;\n      const message = err.status ? err.message : \"حصل خطأ، جرّب تاني\";\n      send(res, status, { error: message });\n    }\n  };\n}"
            },
            {
              "type": "list",
              "items": [
                "400 الطلب فيه بيانات غلط",
                "403 انت معروف بس مش مسموح",
                "404 الحاجة مش موجودة",
                "409 تعارض مع حالة حالية",
                "500 خطأ في الخدمة نفسها"
              ]
            }
          ],
          "exercise": {
            "task": "خد المسار بتاعك، وضيف تحقق بتلات قواعد، وأربع حالات خطأ، وحد للأخطاء غير المتوقعة، وسجل من غير أي سر.",
            "hint": "التحقق بيرجع قايمة رسائل، ولو فيها حاجة، المسار بيرد 400 قبل ما يلمس البيانات.",
            "solution": "function route(req, res) {\n  const errors = validateItem(body);\n  if (errors.length) throw new HttpError(400, errors.join(\" · \"));\n  // هنا بس توصل البيانات\n}"
          }
        },
        {
          "id": "dev-p-u1-l3",
          "title": "قاعدة البيانات: الشكل والاستعلام",
          "summary": "الجدول والحقل والنوع، والمفتاح، والعلاقة، والعمليات الأربع، والاستعلام بمعاملات، والترتيب والتقسيم.",
          "minutes": 14,
          "video": null,
          "goals": [
            "تصمم جدولين بعلاقة ومفتاح",
            "تنفّذ إضافة وقراءة وتعديل وحذف",
            "تكتب استعلام بياخد مدخل بأمان"
          ],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:10",
              "title": "الجدول والحقل والنوع"
            },
            {
              "t": "02:30",
              "title": "المفتاح"
            },
            {
              "t": "03:35",
              "title": "العلاقة بين جدولين"
            },
            {
              "t": "04:45",
              "title": "إضافة وقراءة"
            },
            {
              "t": "05:55",
              "title": "تعديل وحذف"
            },
            {
              "t": "07:05",
              "title": "الاستعلام اللي بياخد مدخل من المستخدم"
            },
            {
              "t": "08:35",
              "title": "الترتيب والفلترة والتقسيم"
            },
            {
              "t": "09:40",
              "title": "قاعدة بيانات أو ملف"
            },
            {
              "t": "11:05",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "note",
              "text": "قاعدة البيانات هنا مدمجة في Node نفسه، فمش محتاج تثبّت أي حاجة. لو ظهر تحذير إنها تجريبية، ده طبيعي ومش خطأ، والشغل شغال."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import { DatabaseSync } from \"node:sqlite\";\n\nconst db = new DatabaseSync(\"app.db\");\ndb.exec(`\n  CREATE TABLE IF NOT EXISTS users (\n    id INTEGER PRIMARY KEY,\n    email TEXT NOT NULL UNIQUE\n  );\n  CREATE TABLE IF NOT EXISTS items (\n    id INTEGER PRIMARY KEY,\n    user_id INTEGER NOT NULL REFERENCES users(id),\n    title TEXT NOT NULL,\n    qty INTEGER NOT NULL,\n    deleted INTEGER NOT NULL DEFAULT 0\n  );\n`);\nconsole.log(\"الجدولين جاهزين\");"
            },
            {
              "type": "text",
              "text": "المفتاح بيميز كل صف، والعلاقة بتتكتب كعمود في العنصر بيشاور على صاحب العنصر. العلاقة دي هي اللي بتخلي سؤال «عناصر المستخدم ده» سؤال واحد."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const addUser = db.prepare(\"INSERT INTO users (email) VALUES (?)\");\nconst { lastInsertRowid: userId } = addUser.run(\"hany@example.com\");\n\nconst addItem = db.prepare(\"INSERT INTO items (user_id, title, qty) VALUES (?, ?, ?)\");\naddItem.run(userId, \"قلم\", 2);\naddItem.run(userId, \"كشكول\", 5);\n\nconsole.log(db.prepare(\"SELECT id, title, qty FROM items WHERE user_id = ?\").all(userId));"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// userId جاي من البلوك اللي فوق، في نفس الملف\ndb.prepare(\"UPDATE items SET qty = ? WHERE id = ? AND user_id = ?\").run(3, 1, userId);\ndb.prepare(\"UPDATE items SET deleted = 1 WHERE id = ? AND user_id = ?\").run(2, userId);\n\nconsole.log(db.prepare(\"SELECT id, qty, deleted FROM items WHERE user_id = ?\").all(userId));"
            },
            {
              "type": "text",
              "text": "الحذف قرار: تحذف الصف نهائي، أو تعلّمه محذوف. التعليم بيحمي البيانات المرتبطة، وبيخليك تقدر ترجع. والحذف والتعديل دايمًا محددين بالمفتاح وصاحب العنصر."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// المدخل بيتحط كقيمة، مش جوه نص الاستعلام\nconst q = db.prepare(\"SELECT id, title FROM items WHERE user_id = ? AND deleted = 0\");\nconsole.log(q.all(\"1 OR 1=1\")); // [] — المدخل اتعامل كنص، مش كشرط"
            },
            {
              "type": "note",
              "text": "الاستعلام الثابت والمدخلات كقيم هو اللي بيمنع أخطر ثغرة في قواعد البيانات. أي لزق نص في استعلام هو باب مفتوح."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// userId جاي من البلوك اللي فوق، في نفس الملف\nconst page = db.prepare(`\n  SELECT id, title, qty FROM items\n  WHERE user_id = ? AND deleted = 0\n  ORDER BY id DESC\n  LIMIT ? OFFSET ?\n`);\nconsole.log(page.all(userId, 2, 0)); // أول صفحة\nconsole.log(page.all(userId, 2, 2)); // الصفحة التانية"
            }
          ],
          "exercise": {
            "task": "صمّم جدولين بعلاقة، واكتب عليهم أربع عمليات، وقايمة مرتبة ومقسومة، واستعلام بياخد مدخل من المستخدم بشكل آمن.",
            "hint": "العمليات كلها بتتحدد بـ user_id عشان الملكية، والتقسيم بـ LIMIT وOFFSET.",
            "solution": "const q = db.prepare(\"SELECT id, title FROM items WHERE user_id = ? AND deleted = 0 ORDER BY id LIMIT ? OFFSET ?\");\nconsole.log(q.all(userId, 10, 0));"
          }
        },
        {
          "id": "dev-p-u1-l4",
          "title": "الجلسة والنشر",
          "summary": "الجلسة والكوكي، والمسار المحمي، والملكية، ومتغيرات البيئة، والنشر وفحص النسخة المنشورة.",
          "minutes": 15,
          "video": null,
          "goals": ["تعمل دخول على الخدمة وتصريح", "تحمي المسارات وتتحقق من الملكية", "تنشر وتضبط متغيرات البيئة"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:10",
              "title": "الدخول على الخدمة"
            },
            {
              "t": "02:10",
              "title": "التوكن والكوكي"
            },
            {
              "t": "03:45",
              "title": "الحماية في الخدمة مش في الشاشة"
            },
            {
              "t": "05:00",
              "title": "مين صاحب العنصر"
            },
            {
              "t": "06:20",
              "title": "النشر على استضافة مجانية"
            },
            {
              "t": "07:30",
              "title": "متغيرات البيئة"
            },
            {
              "t": "08:50",
              "title": "فحص النسخة المنشورة"
            },
            {
              "t": "10:10",
              "title": "إيه اللي بيتغير على الإنترنت"
            },
            {
              "t": "11:35",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الخدمة اللي على جهازك مش نظام. النظام بيعرف مين المستخدم، وبيمنع غير صاحبه، وبيشتغل على رابط. التلاتة دول هو اللي بيفرق بين تمرين وشغل."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import { randomUUID } from \"node:crypto\";\n\nconst sessions = new Map();\n\nfunction login(userId) {\n  const token = randomUUID();\n  sessions.set(token, { userId, until: Date.now() + 60 * 60 * 1000 });\n  return token;\n}\n\nfunction currentUser(req) {\n  const token = (req.headers.cookie || \"\").match(/token=([^;]+)/)?.[1];\n  const s = token && sessions.get(token);\n  if (!s || s.until < Date.now()) return null;\n  return s.userId;\n}"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "res.setHeader(\"Set-Cookie\", `token=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=3600`);"
            },
            {
              "type": "note",
              "text": "الكوكي المحمي مش متاح لسكربتات الصفحة، وبيتبعت تلقائي مع الطلبات. تمنه إن الخدمة لازم تتحقق من مصدر الطلب، وإلا موقع تاني يقدر يخلي متصفح المستخدم يبعته."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function requireUser(req) {\n  const userId = currentUser(req);\n  if (!userId) throw new HttpError(401, \"لازم تسجل الدخول\");\n  return userId;\n}"
            },
            {
              "type": "text",
              "text": "تسجيل الدخول لوحده مش كفاية. السؤال التاني دايمًا: هل المستخدم ده صاحب العنصر؟ من غير التحقق ده، أي مستخدم يقدر يقرا بيانات أي حد بمعرّف."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function ownsItem(userId, itemId) {\n  const row = db.prepare(\"SELECT id FROM items WHERE id = ? AND user_id = ? AND deleted = 0\").get(itemId, userId);\n  if (!row) throw new HttpError(404, \"العنصر مش موجود\");\n  return row;\n}"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const port = Number(process.env.PORT || 3000);\nconst secret = process.env.SESSION_SECRET;\nif (!secret) {\n  console.error(\"SESSION_SECRET ناقص في متغيرات البيئة\");\n  process.exit(1);\n}\nconsole.log(\"الخدمة هتشغل على\", port);"
            },
            {
              "type": "list",
              "items": [
                "المفاتيح في متغيرات البيئة مش في الكود",
                "لو متغير ناقص، الخدمة تقول وتقف",
                "الاستضافة المجانية بتنام، وأول طلب بعد النوم بطيء",
                "بعد النشر، المسار كامل بيتجرب على الرابط"
              ]
            }
          ],
          "exercise": {
            "task": "انشر خدمتك، واضبط متغيراتها، وأضف مسار محمي بيتحقق من الملكية، وامشي على أربع خطوات على الرابط: دخول، وطلب بيانات، ومسار محمي، ومحاولة وصول مش مسموح.",
            "hint": "ابدأ بتشغيل الخدمة محليًا بمتغيرات البيئة نفسها، وبعدها انشر بنفس القيم.",
            "solution": "// تشغيل محلي بنفس إعدادات النشر\n// PORT=3000 SESSION_SECRET=test node server.js\n\nfunction getItem(req, res) {\n  const userId = requireUser(req);\n  const row = ownsItem(userId, Number(req.params.id));\n  send(res, 200, { item: row });\n}"
          }
        }
      ],
      "exam": {
        "passMark": 70,
        "questions": [
          {
            "id": "dev-p-u1-q1",
            "text": "إيه الفرق بين 400 و500 في رد الخدمة؟",
            "options": [
              "400 مدخل غلط من المستخدم، و500 الخدمة نفسها فشلت",
              "400 الخدمة فشلت، و500 المدخل غلط",
              "الاتنين معناهم نفس الحاجة",
              "400 للمسارات المحمية، و500 للمسارات المفتوحة"
            ],
            "answer": 0,
            "why": "400 بتقول الطلب نفسه غلط، و500 بتقول الخدمة وقعت في حاجة مش متوقعة. الخلط بينهم بيخلي المستخدم يدور في المكان الغلط."
          },
          {
            "id": "dev-p-u1-q2",
            "text": "الجلسة بتخزن إيه على السيرفر؟",
            "options": [
              "كل بيانات المستخدم في الكوكي",
              "نسخة كاملة من قاعدة البيانات",
              "كلمة السر مشفرة",
              "معرّف الجلسة في الكوكي، والبيانات على السيرفر"
            ],
            "answer": 3,
            "why": "الكوكي بيشيل معرّف بس. البيانات بتفضل على السيرفر، لأن الكوكي مكشوف للمستخدم."
          },
          {
            "id": "dev-p-u1-q3",
            "text": "ليه الاستعلام اللي بياخد مدخل المستخدم بالنص خطر؟",
            "options": [
              "لأنه أبطأ من غيره",
              "لأنه بيمنع التخزين المؤقت",
              "لأنه بيمنع الترقيم",
              "لأن المدخل بيبقى جزء من الاستعلام نفسه، فيغيّر معناه"
            ],
            "answer": 3,
            "why": "لما المدخل يدخل جوه نص الاستعلام، بيبقى كود مش بيانات، وده باب الحقن."
          },
          {
            "id": "dev-p-u1-q4",
            "text": "مسار بيرجع 200 على عنصر مش موجود. الصح إيه؟",
            "options": ["200 مع جسم فاضي", "401", "500", "404"],
            "answer": 3,
            "why": "الصح إن الرد يقول الحقيقة: العنصر مش موجود. الرد 200 بيخلي الواجهة تتعامل مع حالة مش موجودة."
          },
          {
            "id": "dev-p-u1-q5",
            "text": "عندك جدولين عناصر ومستخدمين، ومحتاج تعرف مين صاحب كل عنصر.",
            "options": [
              "جدول تالت لكل قراءة",
              "عمود باسم المستخدم في جدول العناصر",
              "دمج الجدولين في جدول واحد",
              "عمود owner_id في جدول العناصر بمفتاح على جدول المستخدمين"
            ],
            "answer": 3,
            "why": "الربط بمفتاح في الجدول اللي بيتبع المستخدم، وبيفضل المعرّف مش الاسم."
          },
          {
            "id": "dev-p-u1-q6",
            "text": "مستخدم مسجل بيحاول يعدل عنصر مش بتاعه. ترد بإيه؟",
            "options": ["200 مع تجاهل التعديل", "403 برسالة إن العنصر مش بتاعه", "500", "404"],
            "answer": 3,
            "why": "404 بتمنع كشف وجود العنصر أصلًا، وهي نفس رد العنصر المش موجود."
          },
          {
            "id": "dev-p-u1-q7",
            "text": "قايمة فيها 40 ألف صف والواجهة بتعرض 20.",
            "options": [
              "LIMIT 20 مع OFFSET",
              "قراءة الكل والفلترة في الواجهة",
              "حذف الصفوف القديمة",
              "قراءة أول 20 صف بس من غير ترتيب"
            ],
            "answer": 0,
            "why": "الترقيم في الاستعلام نفسه، ومعاه ترتيب ثابت عشان النتيجة متتغيرش بين الصفحات."
          },
          {
            "id": "dev-p-u1-q8",
            "text": "مفتاح خدمة خارجية محتاجه الكود.",
            "options": [
              "مكتوب في الملف وبعدين بيتشال قبل الدفع",
              "متغير بيئة في إعدادات النشر",
              "في تعليق جوه الكود",
              "في ملف بيترفع مع المشروع"
            ],
            "answer": 1,
            "why": "الملف المرفوع بيفضل في تاريخ المستودع للأبد، حتى لو اتشال بعد كده."
          },
          {
            "id": "dev-p-u1-q9",
            "text": "مسار بيكتب في القاعدة وبياخد عنوان وكمية. التحقق فين؟",
            "options": [
              "في الواجهة بس",
              "في القاعدة بس",
              "في مكان واحد في الخدمة قبل ما تلمس القاعدة",
              "في كل مكان بيكتب"
            ],
            "answer": 2,
            "why": "مكان واحد للتحقق بيمنع الاختلاف، والقاعدة بتحمي نفسها بالقيود كخط تاني."
          },
          {
            "id": "dev-p-u1-q10",
            "text": "مستخدم قال إنه شاف عناصر حد تاني. أول حاجة تفحصها؟",
            "options": ["شرط الملكية جوه الاستعلام نفسه", "شكل الواجهة", "سرعة السيرفر", "نسخة الاحتياطي"],
            "answer": 0,
            "why": "لو الشرط مش في الاستعلام، الفلترة في مكان تاني بتتلف، والبيانات بتوصل."
          },
          {
            "id": "dev-p-u1-q11",
            "text": "الخدمة بقت بطيئة بعد شهر من الشغل. أول خطوة؟",
            "options": [
              "تزود موارد السيرفر",
              "تعيد كتابة الاستعلامات كلها",
              "تقيس وتسجل قبل ما تغير أي حاجة",
              "تحذف أقدم البيانات"
            ],
            "answer": 2,
            "why": "من غير قياس، التغيير بيبقى تخمين، ومش هتعرف أثر ولا سبب."
          },
          {
            "id": "dev-p-u1-q12",
            "text": "كل مرة السيرفر يعيد التشغيل، كل المستخدمين بيتطردوا.",
            "options": [
              "الكوكي غلط",
              "الجلسات متخزنة في ذاكرة السيرفر مش في مخزن دائم",
              "كلمة السر ضعيفة",
              "الرابط مش آمن"
            ],
            "answer": 1,
            "why": "الذاكرة بتتمسح مع إعادة التشغيل، فالجلسة بتضيع. الحل مخزن دائم للجلسات."
          }
        ]
      }
    },
    {
      "id": "dev-p-u2",
      "title": "الأداء على مقياس حقيقي",
      "summary": "قياس السرعة على جهاز المستخدم، والتحميل التدريجي، والصور والتخزين المؤقت، وميزانية أداء مكتوبة بتتفحص قبل كل تسليم.",
      "series": "web",
      "lessons": [
        {
          "id": "dev-p-u2-l1",
          "title": "قياس السرعة الحقيقية",
          "summary": "المؤشرات التلاتة وحدودها، والقياس على الشريحة 75، والقياس من جهاز المستخدم مش من جهازك.",
          "minutes": 14,
          "video": null,
          "goals": ["تقيس تلات مؤشرات بأرقام", "تعرف الحد المنشور لكل مؤشر", "تسجل القياس قبل أي تعديل"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:20",
              "title": "المؤشرات التلاتة"
            },
            {
              "t": "02:55",
              "title": "الحدود المنشورة"
            },
            {
              "t": "04:25",
              "title": "القياس على جهازك"
            },
            {
              "t": "05:40",
              "title": "الشبكة والجهاز المتوسط"
            },
            {
              "t": "06:55",
              "title": "القياس على النسخة المنشورة"
            },
            {
              "t": "07:50",
              "title": "قراءة التقرير"
            },
            {
              "t": "09:00",
              "title": "إيه اللي ميفيدش قياسه"
            },
            {
              "t": "10:00",
              "title": "تسجيل الأرقام قبل أي تعديل"
            },
            {
              "t": "11:05",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الأداء بيتقاس، مش بيتحس. التلات مؤشرات اللي بتفرق: سرعة ظهور أكبر عنصر، وسرعة استجابة التفاعل، وثبات الشكل. والحدود المنشورة بتقول إيه «كويس» بأرقام، مش برأي."
            },
            {
              "type": "list",
              "items": [
                "ظهور أكبر عنصر: في حدود 2.5 ثانية",
                "استجابة التفاعل: في حدود 200 مللي ثانية",
                "ثبات الشكل: في حدود 0.1",
                "القياس على الشريحة 75 من الزيارات، مش زيارة واحدة"
              ]
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const t0 = performance.now();\n// الشغل اللي بتقيسه\nlet sum = 0;\nfor (let i = 0; i < 1e6; i++) sum += i;\nconst ms = performance.now() - t0;\nconsole.log(\"الشغل خد \" + ms.toFixed(1) + \" مللي ثانية\");"
            },
            {
              "type": "text",
              "text": "القياس على جهازك لوحده مش كفاية. لازم تحدد شبكة بطيئة وجهاز متوسط، لأن ده اللي بيقيس عليه أغلب مستخدمينك. والقياس على نسخة التطوير بيطلع أرقام أسوأ من الحقيقة، فالقياس على النسخة المنشورة."
            },
            {
              "type": "code",
              "lang": "bash",
              "code": "# تقرير الجاهزية من المتصفح نفسه، من غير أي حساب\nchrome --headless=new --disable-gpu --dump-dom about:blank\n# والأسهل: افتح أدوات المتصفح > Lighthouse > جرب على الرابط المنشور"
            },
            {
              "type": "note",
              "text": "سجّل الأرقام قبل أي تعديل في جدول: المؤشر، والرقم، والحد، والتاريخ. الجدول ده هو الدليل الوحيد على إن شغلك جاب نتيجة."
            }
          ],
          "exercise": {
            "task": "قيس تلات مؤشرات على النسخة المنشورة بشبكة بطيئة، وسجّلهم في جدول مع الحد المنشور لكل واحد والتاريخ.",
            "hint": "استخدم تقرير الجاهزية في المتصفح، واختار شبكة بطيئة قبل التشغيل، وقيس على الرابط مش على جهازك.",
            "solution": "// جدول القياس (يتملى من تقرير المتصفح)\nconst before = [\n  { metric: \"LCP\", value: 4.1, limit: 2.5 },\n  { metric: \"INP\", value: 310, limit: 200 },\n  { metric: \"CLS\", value: 0.24, limit: 0.1 }\n];\nconsole.log(before.map(r => r.metric + \": \" + r.value + \" (الحد \" + r.limit + \")\"));"
          }
        },
        {
          "id": "dev-p-u2-l2",
          "title": "التحميل التدريجي وتقسيم الكود",
          "summary": "التحميل التدريجي، وتقسيم الحزمة، وتأجيل غير المستخدم، وترتيب اللي بيظهر الأول.",
          "minutes": 14,
          "video": null,
          "goals": ["تحدد اللي يتحمّل أول واللي يتأجل", "تقسّم حسب المسار", "تقيس الفرق بعد التقسيم"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:25",
              "title": "اللي لازم يتحمّل أول"
            },
            {
              "t": "02:40",
              "title": "اللي ممكن يتأجل"
            },
            {
              "t": "03:50",
              "title": "التقسيم حسب المسار"
            },
            {
              "t": "05:10",
              "title": "التحميل عند الحاجة"
            },
            {
              "t": "06:35",
              "title": "اللي بيتحمّل ومش مستخدم"
            },
            {
              "t": "07:55",
              "title": "قياس الفرق"
            },
            {
              "t": "09:10",
              "title": "إمتى التقسيم بيبوّظ التجربة"
            },
            {
              "t": "10:25",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "أول زيارة بتحمّل كل حاجة مرة واحدة، وده اللي بيخليها بطيئة. التقسيم بيخلي الأساسيات تيجي الأول، والباقي وقت الحاجة. والفرق بيبان في أول شاشة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// الأساسيات بس: اللي بيرسم أول شاشة\nimport { render } from \"./ui.js\";\nrender();\nconsole.log(\"الشاشة الأولى ظهرت\");"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// الثقيل بيتحمّل وقت الحاجة، مش مع الصفحة\nasync function openReport() {\n  const { buildReport } = await import(\"./report.js\");\n  return buildReport();\n}\nconsole.log(\"دالة التقرير جاهزة، وملفها لسه ما اتحمّلش\");"
            },
            {
              "type": "note",
              "text": "التحميل عند الحاجة لازم يبقى مع أول استخدام، مش مع تحميل الصفحة. والمستخدم لازم يشوف إن فيه حاجة بتحصل، وإلا هيدوس تاني."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// التقسيم حسب المسار: كل مسار بملفه\nconst routes = {\n  \"/\": () => import(\"./home.js\"),\n  \"/settings\": () => import(\"./settings.js\")\n};\nconst mod = await routes[\"/\"]();\nconsole.log(\"اتحمّل ملف المسار الحالي بس:\", Object.keys(mod));"
            },
            {
              "type": "list",
              "items": [
                "الأساسيات في الطلب الأول",
                "الثقيل وقت الحاجة",
                "التقسيم حسب المسار أسهل طريق",
                "مكتبة بتتحمّل عشان دالة واحدة = حجم ضايع"
              ]
            }
          ],
          "exercise": {
            "task": "قسّم مشروعك حسب المسار، وأجّل جزء واحد ثقيل لوقت الحاجة، وشيل مكتبة مش مستخدمة، وقيس قبل وبعد.",
            "hint": "قيس حجم أول تحميل قبل التقسيم وبعده، والفرق هو الدليل.",
            "solution": "const before = { firstLoadKb: 480 };\nconst after = { firstLoadKb: 210 };\nconsole.log(\"قبل\", before.firstLoadKb, \"بعد\", after.firstLoadKb, \"الفرق\", before.firstLoadKb - after.firstLoadKb);"
          }
        },
        {
          "id": "dev-p-u2-l3",
          "title": "الصور والتخزين المؤقت",
          "summary": "مقاسات الصور، والصيغ، والتحميل المتأخر، ورؤوس التخزين المؤقت، والبصمة في اسم الملف.",
          "minutes": 14,
          "video": null,
          "goals": ["تقلل حجم الصور للمقاس الحقيقي", "تضبط التخزين المؤقت صح", "تقيس بعد كل خطوة"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:15",
              "title": "المقاس الصح"
            },
            {
              "t": "02:40",
              "title": "الصيغ الأحدث"
            },
            {
              "t": "03:40",
              "title": "التحميل المتأخر"
            },
            {
              "t": "04:50",
              "title": "التخزين المؤقت في المتصفح"
            },
            {
              "t": "05:55",
              "title": "النسخ على شبكة توصيل"
            },
            {
              "t": "07:00",
              "title": "إمتى التخزين بيسبب مشكلة"
            },
            {
              "t": "08:15",
              "title": "الأرقام بعد كل خطوة"
            },
            {
              "t": "09:35",
              "title": "ملاحظة عن الأدوات المجانية"
            },
            {
              "t": "10:45",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الصور والتخزين المؤقت أسرع مكسب في الأداء. صورة بمقاس أكبر من اللي بتتعرض بيه بتضيع تسعة أضعاف الحجم، والتخزين بيخلي الزيارة التانية مش بتبدأ من الصفر."
            },
            {
              "type": "code",
              "lang": "html",
              "code": "<img src=\"photo-800.avif\" width=\"400\" height=\"300\" loading=\"lazy\" alt=\"صورة المنتج\">"
            },
            {
              "type": "text",
              "text": "المقاس الحقيقي بيتحدد من العرض في الشاشة. والتحميل المتأخر بيأجل الصور اللي تحت الشاشة، فأول شاشة بتحمّل أسرع."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// رؤوس التخزين المؤقت: الثابت مدة طويلة، والمتغير مدة قصيرة\nfunction cacheHeaders(isHashedName) {\n  return isHashedName\n    ? { \"Cache-Control\": \"public, max-age=31536000, immutable\" }\n    : { \"Cache-Control\": \"no-cache\" };\n}\nconsole.log(cacheHeaders(true));\nconsole.log(cacheHeaders(false));"
            },
            {
              "type": "note",
              "text": "لو الملف بيتغير واسمه ثابت، المستخدم هيفضل شايف النسخة القديمة. الحل تسمية الملف باسم بيتغير مع كل نسخة، مش إلغاء التخزين."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const steps = [\n  { step: \"صور بالمقاس الحقيقي\", kb: 640 },\n  { step: \"صيغة حديثة\", kb: 280 },\n  { step: \"تحميل متأخر\", kb: 140 },\n  { step: \"تخزين مؤقت\", kb: 140 }\n];\nsteps.forEach(s => console.log(s.step + \": \" + s.kb + \" كيلو\"));"
            }
          ],
          "exercise": {
            "task": "صغّر صورك للمقاس الحقيقي، وحوّل للصيغة الأحدث، وأجّل التحميل، واضبط التخزين، وقيس بعد كل خطوة.",
            "hint": "سجّل الحجم بعد كل خطوة، مش في الآخر بس، عشان تعرف أنهي خطوة جابت أكبر فرق.",
            "solution": "const before = 640, afterSize = 140;\nconsole.log(\"الحجم نزل من \" + before + \" لـ \" + afterSize + \" كيلو، يعني \" + Math.round((1 - afterSize / before) * 100) + \"%\");"
          }
        },
        {
          "id": "dev-p-u2-l4",
          "title": "ميزانية الأداء والقياس بعد",
          "summary": "ميزانية مكتوبة، وفحصها في الخط، والقياس بعد التحسين على نفس الحالة، وجدول قبل وبعد.",
          "minutes": 14,
          "video": null,
          "goals": ["تكتب ميزانية أداء بثلاث حدود", "تعمل جدول قبل وبعد بدليل", "تكتب حالة بأربع فقرات وأرقام"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:00",
              "title": "ميزانية الأداء إيه"
            },
            {
              "t": "02:20",
              "title": "حد للحجم"
            },
            {
              "t": "03:30",
              "title": "حد للزمن"
            },
            {
              "t": "04:30",
              "title": "القياس بعد"
            },
            {
              "t": "05:45",
              "title": "جدول قبل وبعد"
            },
            {
              "t": "06:50",
              "title": "إمتى تقف"
            },
            {
              "t": "08:05",
              "title": "الأداء مقابل الميزات"
            },
            {
              "t": "09:25",
              "title": "كتابة الحالة بأرقام"
            },
            {
              "t": "10:45",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الميزانية حد مكتوب قبل الشغل، وبيتحاكم عليه بعده. من غيرها كل زيادة بتبقى مقبولة، والصفحة بتتخن شبر شبر."
            },
            {
              "type": "code",
              "lang": "json",
              "code": "{\n  \"budget\": {\n    \"firstLoadKb\": 300,\n    \"lcpSeconds\": 2.5,\n    \"inpMs\": 200,\n    \"cls\": 0.1\n  }\n}"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const budget = { firstLoadKb: 300, lcpSeconds: 2.5, inpMs: 200, cls: 0.1 };\nconst actual = { firstLoadKb: 340, lcpSeconds: 2.1, inpMs: 180, cls: 0.08 };\n\nconst failed = Object.keys(budget).filter(k => actual[k] > budget[k]);\nconsole.log(\"خارج الميزانية:\", failed);"
            },
            {
              "type": "text",
              "text": "الجدول ليه أربع خانات: المؤشر، وقبل، وبعد، والفرق. وكل صف ليه دليل. القياس بعد لازم بنفس الجهاز والشبكة والصفحة، وإلا المقارنة بلا معنى."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const rows = [\n  { metric: \"LCP\", before: 4.1, after: 2.2 },\n  { metric: \"INP\", before: 310, after: 180 },\n  { metric: \"CLS\", before: 0.24, after: 0.08 }\n];\nrows.forEach(r => console.log(r.metric + \" | قبل \" + r.before + \" | بعد \" + r.after + \" | الفرق \" + (r.before - r.after).toFixed(2)));"
            },
            {
              "type": "note",
              "text": "بتقف لما الحد يتحقق، أو لما تكلفة التحسين تبقى أكبر من فايدته. الصفحة اللي في الحدود مش محتاجة شغل زيادة، ووقتك في مكان تاني."
            }
          ],
          "exercise": {
            "task": "اكتب ميزانية بثلاث حدود، وجدول قبل وبعد بأربع خانات، وحالة بأربع فقرات على قطعة الأداء.",
            "hint": "الحالة: المشكلة، والقيود، واللي عملته، والنتيجة بالأرقام. الفقرة الأخيرة هي اللي بتفرق.",
            "solution": "// الحالة بأربع فقرات\n// المشكلة: الصفحة كانت بتفتح في 4.1 ثانية على شبكة بطيئة\n// القيود: مفيش تغيير في الشكل، وأسبوع واحد\n// اللي عملته: تقسيم حسب المسار، صور بالمقاس الحقيقي، تحميل متأخر\n// النتيجة: LCP من 4.1 لـ 2.2 ثانية، والحجم من 480 لـ 210 كيلو\nconsole.log(\"الحالة جاهزة\");"
          }
        }
      ],
      "exam": {
        "passMark": 70,
        "questions": [
          {
            "id": "dev-p-u2-q1",
            "text": "مؤشر LCP بيقيس إيه؟",
            "options": [
              "وقت استجابة التفاعل",
              "وقت ظهور أكبر عنصر مرئي في الشاشة",
              "اهتزاز العناصر",
              "حجم الملفات المنزلة"
            ],
            "answer": 1,
            "why": "LCP بيقيس اللحظة اللي المستخدم بيشوف فيها أهم محتوى، مش وقت التحميل الكامل."
          },
          {
            "id": "dev-p-u2-q2",
            "text": "مؤشر INP بيقيس إيه؟",
            "options": ["اهتزاز التصميم", "زمن أول بايت", "استجابة الصفحة لتفاعل المستخدم", "عدد الطلبات"],
            "answer": 2,
            "why": "INP بيقيس الإحساس بالبطء لما المستخدم يدوس أو يكتب."
          },
          {
            "id": "dev-p-u2-q3",
            "text": "مؤشر CLS بيقيس إيه؟",
            "options": ["اهتزاز العناصر أثناء التحميل", "سرعة الصور", "عدد مرات إعادة الرسم", "حجم الخط"],
            "answer": 0,
            "why": "CLS بيقيس القفزات اللي بتخلي المستخدم يدوس على حاجة غلط."
          },
          {
            "id": "dev-p-u2-q4",
            "text": "LCP عندك 3.2 ثانية على الشريحة 75.",
            "options": ["بيعدي، الحد 4 ثواني", "مش بيعدي، الحد 2.5 ثانية", "بيعدي لو الشبكة سريعة", "مفيش حد ليه"],
            "answer": 1,
            "why": "الحد 2.5 ثانية على الشريحة 75، فأي رقم فوقه محتاج شغل."
          },
          {
            "id": "dev-p-u2-q5",
            "text": "صورة الهيرو هي أكبر عنصر وبتتحمل متأخرة.",
            "options": [
              "تحويلها لخلفية في ملف التنسيق",
              "تأجيل تحميلها بعد التفاعل",
              "تحميلها بأولوية عالية بمقاس مناسب للشاشة",
              "تحميلها كاملة وبعدين تصغيرها"
            ],
            "answer": 2,
            "why": "أكبر عنصر مرئي هو اللي بيحدد LCP، فبيتحمل بأولوية ومقاس مناسب."
          },
          {
            "id": "dev-p-u2-q6",
            "text": "القياس بيتاخد على أي شريحة من الزوار؟",
            "options": ["الشريحة 75", "المتوسط", "أفضل 10%", "أجهزة الفريق"],
            "answer": 0,
            "why": "الشريحة 75 هي اللي بتعكس أغلب الزوار، والمتوسط بيخفي الحالات البطيئة."
          },
          {
            "id": "dev-p-u2-q7",
            "text": "INP عالي بسبب معالج طويل عند الضغط.",
            "options": ["تزويد حجم الحزمة", "تحويل الشغل لصورة", "إضافة تحميل مسبق", "تقسيم الشغل أو تأجيله بعد الرسم"],
            "answer": 3,
            "why": "الخيط الرئيسي اللي بيشتغل طويل بيأخر الاستجابة، والحل تقليل الشغل أو تأجيله."
          },
          {
            "id": "dev-p-u2-q8",
            "text": "CLS بسبب صورة من غير أبعاد محددة.",
            "options": [
              "تحميل الصورة أصغر",
              "تحديد العرض والارتفاع قبل التحميل",
              "إخفاء الصورة على الموبايل",
              "تكرار الصورة"
            ],
            "answer": 1,
            "why": "لما المكان محجوز من الأول، الصورة مش بتزق اللي تحتها."
          },
          {
            "id": "dev-p-u2-q9",
            "text": "ملفات ثابتة بتتحمل كل مرة من السيرفر.",
            "options": [
              "حذفها",
              "دمجها في ملف واحد",
              "رؤوس تخزين مؤقت طويلة مع بصمة في اسم الملف",
              "تحميلها من خدمة تانية"
            ],
            "answer": 2,
            "why": "البصمة في الاسم بتخلي النسخة الجديدة لينك جديد، فالتخزين المؤقت الطويل بيبقى آمن."
          },
          {
            "id": "dev-p-u2-q10",
            "text": "الرقم اتحسن على جهازك ومش عند المستخدمين.",
            "options": [
              "جهازك وشبكتك مش زي المستخدم",
              "المؤشر مش مهم",
              "القياس غلط دايمًا",
              "المستخدمين مش حاسين بالفرق"
            ],
            "answer": 0,
            "why": "القياس من جهاز واحد بيقيس جهاز واحد. القرار محتاج بيانات من الشريحة اللي بتستخدم فعلًا."
          },
          {
            "id": "dev-p-u2-q11",
            "text": "تحسين قلل الحجم وزود عدد الطلبات، والرقم مااتغيرش.",
            "options": [
              "ترجع التحسين",
              "تقيس الأثر الكلي على المؤشر مش حجم الملف لوحده",
              "تلغي القياس",
              "تزود الطلبات أكتر"
            ],
            "answer": 3,
            "why": "الحجم وسيط مش نتيجة. القرار من المؤشر اللي المستخدم بيحسه."
          },
          {
            "id": "dev-p-u2-q12",
            "text": "إزاي تحدد ميزانية أداء للمشروع؟",
            "options": [
              "من رأي الفريق",
              "من سلوك المستخدم الحقيقي وحدود الأجهزة، وبتتفحص في التكامل المستمر",
              "من أرقام منافس مش معروف",
              "بتتحدد بعد الإطلاق"
            ],
            "answer": 1,
            "why": "الميزانية حد مكتوب بيقيسه الخط، مش رقم في نقاش."
          }
        ]
      }
    },
    {
      "id": "dev-p-u3",
      "title": "الاختبار والتكامل المستمر",
      "summary": "اختبار وحدة وتكامل، وطرف لطرف بمتصفح حقيقي، وتكامل مستمر على السيرفر، وفشل متقطع بيتصلح مش بيتجاهل.",
      "series": "web",
      "lessons": [
        {
          "id": "dev-p-u3-l1",
          "title": "مستويات الاختبار: وحدة وتكامل",
          "summary": "الوحدة والتكامل والفرق في التكلفة، والقاعدة المؤقتة، والبديل للتبعية، وسرعة الاختبار.",
          "minutes": 14,
          "video": null,
          "goals": ["تكتب اختبار وحدة معزول", "تكتب اختبار تكامل بمسار كامل", "تستخدم قاعدة مؤقتة وبديل للتبعية"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:20",
              "title": "الوحدة والتكامل"
            },
            {
              "t": "02:30",
              "title": "إيه اللي يستاهل اختبار"
            },
            {
              "t": "03:40",
              "title": "التبعيات البديلة"
            },
            {
              "t": "04:50",
              "title": "اختبار الخدمة من غير قاعدة حقيقية"
            },
            {
              "t": "06:00",
              "title": "سرعة الاختبار"
            },
            {
              "t": "07:10",
              "title": "الاختبار اللي بيحتاج شبكة"
            },
            {
              "t": "08:30",
              "title": "إيه اللي بيتغطيه كل نوع"
            },
            {
              "t": "09:35",
              "title": "الكتابة بالترتيب الصح"
            },
            {
              "t": "10:50",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "اختبار الوحدة بيعزل قطعة واحدة، واختبار التكامل بيوصل قطعتين. الأول أسرع وأرخص، والتاني أقرب للواقع. الاتنين مع بعض بيمسكوا المنطق الغلط والتوصيل الغلط."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import { test } from \"node:test\";\nimport assert from \"node:assert/strict\";\n\nfunction validateItem(body) {\n  const errors = [];\n  if (typeof body.title !== \"string\" || body.title.trim().length < 3) errors.push(\"العنوان قصير\");\n  if (!Number.isInteger(body.qty) || body.qty < 1) errors.push(\"الكمية غلط\");\n  return errors;\n}\n\ntest(\"عنصر سليم مفيش أخطاء\", () => {\n  assert.deepEqual(validateItem({ title: \"قلم\", qty: 2 }), []);\n});\n\ntest(\"عنوان قصير وكمية صفر\", () => {\n  assert.equal(validateItem({ title: \"ق\", qty: 0 }).length, 2);\n});"
            },
            {
              "type": "text",
              "text": "الاختبار بيتشغل بأمر، وبيطلع نجاح أو فشل. والاختبار الفاشل بيقول القيمة المتوقعة والقيمة اللي طلعت، والفرق بينهم هو المشكلة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import { DatabaseSync } from \"node:sqlite\";\nimport { test } from \"node:test\";\nimport assert from \"node:assert/strict\";\n\ntest(\"إضافة عنصر وبعدها قراءته\", () => {\n  const db = new DatabaseSync(\":memory:\");\n  db.exec(\"CREATE TABLE items (id INTEGER PRIMARY KEY, title TEXT NOT NULL)\");\n  const { lastInsertRowid } = db.prepare(\"INSERT INTO items (title) VALUES (?)\").run(\"قلم\");\n  const row = db.prepare(\"SELECT title FROM items WHERE id = ?\").get(lastInsertRowid);\n  assert.equal(row.title, \"قلم\");\n  db.close();\n});"
            },
            {
              "type": "note",
              "text": "قاعدة في الذاكرة بتتبني من الأول في كل تشغيل وبتتمسح في الآخر. كده كل اختبار بيبدأ من حالة معروفة، ومفيش بيانات بتتراكم."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// بديل للتبعية: بنستبدل الطلب بحاجة ثابتة\nasync function loadUser(fetchJson) {\n  const data = await fetchJson(\"/api/user\");\n  return data.name;\n}\n\nconst fakeFetch = async () => ({ name: \"هاني\" });\nconsole.log(await loadUser(fakeFetch)); // هاني"
            },
            {
              "type": "list",
              "items": [
                "الوحدة بالثانية، والتكامل بالثواني",
                "مفيش اعتماد على شبكة في الاختبار",
                "كل اختبار بيجهّز حالته بنفسه",
                "القاعدة المؤقتة بتتمسح بعد التشغيل"
              ]
            }
          ],
          "exercise": {
            "task": "اكتب اختبار وحدة لدالة تحقق، واختبار تكامل لمسار بيستخدمها مع قاعدة في الذاكرة، وشغّل الاتنين وسجّل وقت كل واحد.",
            "hint": "الوحدة مش بتلمس قاعدة، والتكامل بيبني قاعدة في الذاكرة ويقرا منها.",
            "solution": "import { test } from \"node:test\";\nimport assert from \"node:assert/strict\";\n\ntest(\"تحقق\", () => {\n  assert.equal(validateItem({ title: \"قلم\", qty: 1 }).length, 0);\n});\n\ntest(\"تكامل\", () => {\n  const db = new DatabaseSync(\":memory:\");\n  db.exec(\"CREATE TABLE items (id INTEGER PRIMARY KEY, title TEXT)\");\n  db.prepare(\"INSERT INTO items (title) VALUES (?)\").run(\"قلم\");\n  assert.equal(db.prepare(\"SELECT count(*) c FROM items\").get().c, 1);\n});"
          }
        },
        {
          "id": "dev-p-u3-l2",
          "title": "اختبار من الطرف للطرف",
          "summary": "الطرف للطرف إمتى يستاهل، والخطوات من حالة معروفة، وانتظار الحالة مش الوقت، والمعرّف الثابت.",
          "minutes": 14,
          "video": null,
          "goals": ["تعرف إمتى يستاهل اختبار طرف لطرف", "تكتب خطوات بانتظار حالة", "تثبّت العناصر بمعرّف"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:20",
              "title": "الفرق عن التكامل"
            },
            {
              "t": "02:35",
              "title": "إمتى يستاهل"
            },
            {
              "t": "04:00",
              "title": "كتابة الخطوات"
            },
            {
              "t": "05:15",
              "title": "الانتظار والاستقرار"
            },
            {
              "t": "06:45",
              "title": "البيانات اللي بيتجهز بيها"
            },
            {
              "t": "07:45",
              "title": "الفشل بسبب الشكل"
            },
            {
              "t": "09:15",
              "title": "ليه قليل ومحدد"
            },
            {
              "t": "10:30",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الطرف للطرف بيمشي على المسار زي مستخدم: يفتح، ويدوس، ويكتب، ويتأكد. بيمسك مشاكل الشكل والوصل، وتمنه إنه أبطأ وأهش، فبيتكتب قليل ومحدد."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import { test, expect } from \"@playwright/test\";\n\ntest(\"دخول وفتح المسار المحمي\", async ({ page }) => {\n  await page.goto(\"/#/login\");\n  await page.fill(\"[data-testid=email]\", \"test@example.com\");\n  await page.fill(\"[data-testid=password]\", \"12345678\");\n  await page.click(\"[data-testid=submit]\");\n  await expect(page.locator(\"[data-testid=welcome]\")).toBeVisible();\n});"
            },
            {
              "type": "text",
              "text": "الخطوات بتبدأ من حالة معروفة، والعناصر بتتنادي بمعرّف ثابت مش بالنص الظاهر. النص بيتغير مع الترجمة والتنسيق، والمعرّف لأ."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// انتظار حالة، مش وقت\nawait page.waitForSelector(\"[data-testid=list] [data-testid=row]\", { state: \"visible\" });\n// ممنوع: await page.waitForTimeout(2000);"
            },
            {
              "type": "note",
              "text": "الانتظار الثابت بيفشل على جهاز بطيء وبينجح على جهاز سريع. انتظار الحالة بيفضل ثابت على أي جهاز، وده الفرق بين اختبار بيتشغّل واختبار بيتجاهله الفريق."
            },
            {
              "type": "note",
              "text": "الاختبار ده بيشتغل على جهازك مش في محرر على الويب. التثبيت مرة واحدة: npm i -D @playwright/test@1.65.2 وبعده npx playwright install chromium. الملف بيحدد عنوان التطبيق في إعداد واحد، والخطوات بتمشي على المتصفح الحقيقي."
            },
            {
              "type": "code",
              "lang": "bash",
              "code": "npm i -D @playwright/test@1.65.2\nnpx playwright install chromium\nnpx playwright test"
            },
            {
              "type": "list",
              "items": [
                "المسارات الحرجة بس: دخول، دفع، حفظ",
                "كل خطوة من حالة معروفة",
                "انتظار حالة مش مدة",
                "بيانات تجريبية بتتعمل وبتتمسح"
              ]
            }
          ],
          "exercise": {
            "task": "اكتب اختبار طرف لطرف لمسار واحد حرج، بانتظار حالة مش وقت، وبحساب تجريبي، وبمعرّف ثابت للعنصر.",
            "hint": "ابدأ بمسح بيانات الحساب التجريبي، وبعدها امشي على الخطوات، وبعدها امسح تاني.",
            "solution": "test(\"حفظ عنصر\", async ({ page }) => {\n  await page.goto(\"/#/login\");\n  await page.fill(\"[data-testid=email]\", \"t@example.com\");\n  await page.fill(\"[data-testid=password]\", \"12345678\");\n  await page.click(\"[data-testid=submit]\");\n  await page.click(\"[data-testid=add]\");\n  await expect(page.locator(\"[data-testid=row]\")).toHaveCount(1);\n});"
          }
        },
        {
          "id": "dev-p-u3-l3",
          "title": "التكامل المستمر",
          "summary": "ملف التكامل المستمر، وترتيب الخطوات، والأسرار في الإعدادات، ووقت التشغيل وحدوده.",
          "minutes": 15,
          "video": null,
          "goals": [
            "تكتب ملف تكامل مستمر بأربع خطوات",
            "تحط الأسرار في الإعدادات مش في الملف",
            "تفهم وقت التشغيل وحدوده"
          ],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:20",
              "title": "التكامل المستمر إيه"
            },
            {
              "t": "02:35",
              "title": "ملف الإعداد"
            },
            {
              "t": "03:40",
              "title": "الخطوات بالترتيب"
            },
            {
              "t": "04:55",
              "title": "المتغيرات والأسرار"
            },
            {
              "t": "06:10",
              "title": "وقت التشغيل"
            },
            {
              "t": "07:35",
              "title": "الفشل واللي بيتوقف"
            },
            {
              "t": "08:55",
              "title": "الفرق بين الجهاز والسيرفر"
            },
            {
              "t": "10:30",
              "title": "إمتى تفشل الدفعة تلقائيًا"
            },
            {
              "t": "11:35",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "التكامل المستمر معناه إن كل دفعة بتتفحص على السيرفر لوحدها. الترتيب الذكي بيخلي أرخص فشل يظهر الأول، فالوقت اللي بتستناه بيقل."
            },
            {
              "type": "code",
              "lang": "yaml",
              "code": "name: ci\non: [push, pull_request]\njobs:\n  check:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 22\n      - run: npm ci\n      - run: npm run typecheck\n      - run: npm run build\n      - run: npm test"
            },
            {
              "type": "text",
              "text": "الخطوات بالترتيب: تثبيت من القفل، وفحص الأنواع، والبناء، والاختبارات. أي خطوة تفشل، اللي بعدها بتتوقف، والدفعة بتتعلّم إنها فاشلة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// نفس الخطوات محليًا، عشان تعرف الفشل قبل ما تدفع\nimport { execSync } from \"node:child_process\";\n\nconst steps = [\"npm run typecheck\", \"npm run build\", \"npm test\"];\nfor (const step of steps) {\n  const t0 = Date.now();\n  try {\n    execSync(step, { stdio: \"inherit\" });\n    console.log(\"نجح:\", step, (Date.now() - t0) + \"ms\");\n  } catch {\n    console.log(\"فشل:\", step);\n    process.exit(1);\n  }\n}"
            },
            {
              "type": "note",
              "text": "الأسرار بتتحط في إعدادات المستودع، والملف بيشاور عليها بأسماء. أي سر مكتوب في الملف بيفضل في تاريخ المستودع للأبد، حتى لو مسحته بعدين."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const token = process.env.DEPLOY_TOKEN;\nif (!token) {\n  console.error(\"DEPLOY_TOKEN ناقص في إعدادات المستودع\");\n  process.exit(1);\n}\nconsole.log(\"التوكن موجود، طوله\", token.length);"
            },
            {
              "type": "list",
              "items": [
                "الخط كله في دقايق قليلة",
                "الفشل بيمنع الدمج",
                "الاستثناء بيتكتب بسببه ومدة",
                "الدقايق المجانية بتتحسب، فخليك واعي بيها"
              ]
            }
          ],
          "exercise": {
            "task": "اكتب ملف إعداد بأربع خطوات، وضيف سر من إعدادات المستودع، وشغّل نفس الخطوات محليًا، وشوف الفشل بيمنع إيه.",
            "hint": "شغّل الخطوات محليًا بنفس الترتيب، وبعدها ارفع الملف وشوف الخط على السيرفر.",
            "solution": "// محليًا\n// npm ci && npm run typecheck && npm run build && npm test\nconsole.log(\"الخط محليًا بيشتغل بنفس ترتيب السيرفر\");"
          }
        },
        {
          "id": "dev-p-u3-l4",
          "title": "الفشل المتقطع والجودة",
          "summary": "الفشل المتقطع أسبابه، والوقت والترتيب والحالة المشتركة، وإعادة المحاولة وإمتى تغطي مشكلة، وقايمة الجودة.",
          "minutes": 14,
          "video": null,
          "goals": ["تلاقي سبب الفشل المتقطع", "تفرّق بين إعادة المحاولة والإصلاح", "تحط قايمة جودة قبل الدمج"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:20",
              "title": "الفشل المتقطع أسبابه"
            },
            {
              "t": "02:25",
              "title": "الوقت والترتيب والحالة"
            },
            {
              "t": "03:35",
              "title": "إعادة المحاولة ومتى تغطي مشكلة"
            },
            {
              "t": "05:00",
              "title": "الاختبار اللي بيتبطّأ"
            },
            {
              "t": "06:10",
              "title": "تغطية مفيدة"
            },
            {
              "t": "07:25",
              "title": "قايمة الجودة قبل الدمج"
            },
            {
              "t": "08:30",
              "title": "إمتى توقف وتصلّح"
            },
            {
              "t": "09:35",
              "title": "اللي بيتكتب في التوثيق"
            },
            {
              "t": "10:50",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الاختبار اللي بيفشل أحيانًا أخطر من اللي بيفشل دايمًا، لأنه بيعلم الفريق يتجاهل الفشل. تلات أسباب: الوقت، والترتيب، والحالة المشتركة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import { test } from \"node:test\";\nimport assert from \"node:assert/strict\";\n\nlet counter = 0;\n\ntest(\"بيعتمد على الحالة اللي قبله\", () => {\n  counter++;\n  assert.equal(counter, 1); // بينجح لوحده، وبيفشل في التشغيل الكامل\n});"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "import { test } from \"node:test\";\nimport assert from \"node:assert/strict\";\n\ntest(\"بيجهّز حالته بنفسه\", () => {\n  let counter = 0;\n  counter++;\n  assert.equal(counter, 1);\n});"
            },
            {
              "type": "text",
              "text": "الفرق بين البلوكين هو الإصلاح كله: الحالة بقت جوه الاختبار، فمفيش ترتيب بيأثر عليه. والقاعدة إن كل اختبار يجهّز حالته بنفسه، وميعتمدش على اللي قبله."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// انتظار حالة، مش وقت: بيشتغل على أي جهاز\nasync function waitFor(check, timeoutMs = 2000) {\n  const start = Date.now();\n  while (Date.now() - start < timeoutMs) {\n    if (await check()) return true;\n    await new Promise(r => setTimeout(r, 25));\n  }\n  throw new Error(\"الحالة مظهرتش في الوقت\");\n}\n\nlet ready = false;\nsetTimeout(() => { ready = true; }, 60);\nconsole.log(\"وصلت الحالة:\", await waitFor(() => ready));"
            },
            {
              "type": "note",
              "text": "إعادة المحاولة التلقائية بتخفي الفشل. مفيدة لو السبب شبكة، وضارة لو السبب كودك. القاعدة إن الإعادة مسجلة بسبب ومحدودة بمدة."
            },
            {
              "type": "list",
              "items": [
                "الخط أخضر",
                "الاختبارات ثابتة مش متقطعة",
                "المسارات الحرجة متغطية",
                "الأنواع والبناء بيعدوا",
                "الفشل المتقطع ليه سطر توثيق"
              ]
            }
          ],
          "exercise": {
            "task": "خد اختبار بيفشل أحيانًا، ولاقي سببه من التلاتة، وصلّحه، واكتب سطر توثيق، وامشي على قايمة الجودة الخمسة.",
            "hint": "شغّل الاختبار لوحده، وبعدها شغّل المجموعة كلها. لو النتيجة مختلفة، السبب ترتيب أو حالة مشتركة.",
            "solution": "// السبب: حالة مشتركة بين اختبارين\n// الإصلاح: كل اختبار يجهّز حالته جوه نفسه\n// المنع: مراجعة أي اختبار بيستخدم متغير برّه\nconsole.log(\"اتصلح\");"
          }
        }
      ],
      "exam": {
        "passMark": 70,
        "questions": [
          {
            "id": "dev-p-u3-q1",
            "text": "اختبار الوحدة بيعزل إيه؟",
            "options": ["المسار كامل", "قاعدة البيانات", "قطعة واحدة من المنطق", "المتصفح"],
            "answer": 2,
            "why": "الوحدة بتختبر قرار واحد معزول، عشان الفشل يبقى واضح المكان."
          },
          {
            "id": "dev-p-u3-q2",
            "text": "اختبار التكامل بيثبت إيه؟",
            "options": [
              "إن قطعتين بيوصلوا لبعض صح",
              "إن الواجهة شكلها حلو",
              "إن السيرفر سريع",
              "إن الكود مكتوب بأسلوب واحد"
            ],
            "answer": 0,
            "why": "التكامل بيمسك التوصيل، وده اللي الوحدة مش شايفاه."
          },
          {
            "id": "dev-p-u3-q3",
            "text": "الانتظار الثابت في اختبار طرف لطرف بيعمل إيه؟",
            "options": ["بيسرّع الاختبار", "بيمنع الفشل", "بيقلل عدد الخطوات", "بيفشل على جهاز بطيء وبينجح على سريع"],
            "answer": 3,
            "why": "المدة الثابتة بتحل مشكلة الوقت بمدة، والوقت مش ثابت على كل جهاز."
          },
          {
            "id": "dev-p-u3-q4",
            "text": "اختبار بيعتمد على متغير بره نفسه وبيفشل في التشغيل الكامل.",
            "options": ["يزود مهلة الانتظار", "يجهّز حالته جوه نفسه", "يتشال", "يتشغل لوحده بس"],
            "answer": 1,
            "why": "الاعتماد على ترتيب أو حالة مشتركة هو سبب الفشل، والحل إن كل اختبار يبدأ من حالة معروفة."
          },
          {
            "id": "dev-p-u3-q5",
            "text": "اختبار طرف لطرف بيفشل مرة كل عشر مرات.",
            "options": [
              "نزوّد إعادة المحاولة لخمسة",
              "نمسح الاختبار",
              "نلاقي السبب: وقت أو ترتيب أو حالة مشتركة",
              "نشغله على السيرفر بس"
            ],
            "answer": 2,
            "why": "إعادة المحاولة بتخفي السبب. الفشل المتقطع بيتصلح لما سببه يتلاقى."
          },
          {
            "id": "dev-p-u3-q6",
            "text": "الأسرار في ملف التكامل المستمر.",
            "options": [
              "إعدادات المستودع، والملف بيشاور بالاسم",
              "مكتوبة في الملف وبعدين تتشال",
              "في تعليق",
              "في رسالة على الشات"
            ],
            "answer": 0,
            "why": "أي سر في الملف بيفضل في التاريخ، والحل إعدادات المستودع."
          },
          {
            "id": "dev-p-u3-q7",
            "text": "خط التكامل بيرتّب الخطوات إزاي؟",
            "options": [
              "الأبطأ الأول",
              "الاختبارات الأول",
              "البناء الأول",
              "الأرخص والأسرع الأول: تثبيت، فحص أنواع، بناء، اختبار"
            ],
            "answer": 3,
            "why": "ترتيب الخطوات بيقلل وقت الانتظار، لأن أرخص فشل بيظهر الأول."
          },
          {
            "id": "dev-p-u3-q8",
            "text": "اختبار وحدة بيستخدم قاعدة بيانات حقيقية.",
            "options": ["مفيش مشكلة", "الأفضل قاعدة في الذاكرة أو بديل", "لازم قاعدة إنتاج", "ينقل لاختبار طرف لطرف"],
            "answer": 1,
            "why": "الوحدة محتاجة سرعة وعزلة، والقاعدة الحقيقية بتزود الوقت والاعتماد."
          },
          {
            "id": "dev-p-u3-q9",
            "text": "الاختبار بيمسك شبكة.",
            "options": ["يفضل زي ما هو", "يتشال", "يتحول لبديل بيرجع رد ثابت", "يتشغل بالليل"],
            "answer": 2,
            "why": "الاعتماد على الشبكة بيخلي الاختبار يتفشل لأسباب مش من الكود."
          },
          {
            "id": "dev-p-u3-q10",
            "text": "الفريق بقى بيتجاهل الفشل في الخط.",
            "options": [
              "الفشل المتقطع بيعلم التجاهل، فلازم يتصلح أو يتشال",
              "يزودوا عدد التشغيلات",
              "يقللوا الاختبارات",
              "يلغوا المراجعة"
            ],
            "answer": 0,
            "why": "الخط اللي بيفشل من غير سبب واضح بيفقد قيمته كلها."
          },
          {
            "id": "dev-p-u3-q11",
            "text": "تغطية 90% والكود فيه أخطاء.",
            "options": [
              "التغطية عالية يبقى الكود سليم",
              "الاختبارات غلط",
              "الكود مش محتاج اختبار",
              "التغطية بتقيس سطور اتنفذت مش سلوك اتحقق"
            ],
            "answer": 3,
            "why": "التغطية مؤشر على المسارات المارّة، مش على صحة النتيجة."
          },
          {
            "id": "dev-p-u3-q12",
            "text": "إمتى توقف الدفعة تلقائيًا؟",
            "options": ["في كل مرة", "لما فحص يفشل، والاستثناء مكتوب بسببه ومدة", "لما الفريق يطلب", "آخر الشهر"],
            "answer": 1,
            "why": "الفشل بيوقف الدمج، والاستثناء بيبقى مكتوب ومحدود."
          }
        ]
      }
    },
    {
      "id": "dev-p-u4",
      "title": "الشغل مع فريق: مراجعة وتوثيق وإتاحة",
      "summary": "مراجعة كود بملاحظة وسؤال وطلب، وسجلات قرار ببديل مرفوض، ونظام تصميم عربي بالاتجاهين، وإتاحة كشرط تسليم.",
      "series": "web",
      "lessons": [
        {
          "id": "dev-p-u4-l1",
          "title": "مراجعة الكود",
          "summary": "المراجعة بتدور على إيه، وحجم التغيير، والملاحظة والسؤال والطلب، والرد على الملاحظة، وإمتى ترفض.",
          "minutes": 14,
          "video": null,
          "goals": ["تراجع تغيير في حجم بيتقري", "تفرّق بين ملاحظة وسؤال وطلب", "ترد على ملاحظة بجواب واحد واضح"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:15",
              "title": "المراجعة بتدور على إيه"
            },
            {
              "t": "02:30",
              "title": "حجم التغيير اللي بيتقري"
            },
            {
              "t": "03:35",
              "title": "ملاحظة وسؤال وطلب"
            },
            {
              "t": "04:40",
              "title": "الكود مقابل الأسلوب الشخصي"
            },
            {
              "t": "06:00",
              "title": "إزاي ترد على ملاحظة"
            },
            {
              "t": "07:10",
              "title": "إمتى ترفض وإمتى تقبل"
            },
            {
              "t": "08:15",
              "title": "التغيير الصغير اللي بيتقري"
            },
            {
              "t": "09:20",
              "title": "القطعة التالتة من هنا"
            },
            {
              "t": "11:05",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "المراجعة بتدور على حاجات محددة: صح، وأمان، واختبار، وحجم، وأسماء. مش على الأسلوب الشخصي. والمراجع اللي بيكتب رأيه في كل سطر بيخلي الكاتب يدافع بدل ما يصلح."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const diff = `--- a/api/items.js\n+++ b/api/items.js\n@@ -10,7 +10,12 @@\n+function softDelete(id, userId) {\n+  const row = db.prepare(\"SELECT owner_id FROM items WHERE id = ?\").get(id);\n+  if (!row || row.owner_id !== userId) return 404;\n+  db.prepare(\"UPDATE items SET deleted_at = ? WHERE id = ?\").run(new Date().toISOString(), id);\n+  return 204;\n+}\n-  db.prepare(\"DELETE FROM items WHERE id = ?\").run(id);`;\n\nconst changed = diff.split(\"\\n\").filter(l => /^[+-]/.test(l) && !/^(\\+\\+\\+|---)/.test(l));\nconst added = changed.filter(l => l[0] === \"+\").length;\nconst removed = changed.filter(l => l[0] === \"-\").length;\nconsole.log(\"مضاف\", added, \"محذوف\", removed);\nconsole.log(added + removed <= 200 ? \"الحجم بيتقري في جلسة واحدة\" : \"الحجم كبير، قسّمه\");"
            },
            {
              "type": "text",
              "text": "أول حاجة بتتعمل في المراجعة هي قياس الحجم. تغيير كبير في مرة واحدة بيخلي العين تعدّي على السطور بدل ما تقراها."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const comments = [\n  { text: \"الشرط ده بيقفل الباب على مستخدم تاني\", kind: \"ملاحظة\" },\n  { text: \"ليه فضّلت الحذف الناعم هنا؟\", kind: \"سؤال\" },\n  { text: \"محتاج اختبار للملكية قبل الحذف\", kind: \"طلب\" },\n];\nfor (const c of comments) console.log(c.kind + \": \" + c.text);"
            },
            {
              "type": "note",
              "text": "الملاحظة بتقول حاجة حصلت. السؤال بيسأل عن سبب. الطلب بيحدد تغيير مطلوب. لما التلاتة يتكتبوا بنفس الشكل، الكاتب مش بيعرف هو مطلوب منه يغيّر إيه بالظبط."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "// قبل: بارامتر بولياني بيغيّر السلوك جوه الدالة\nfunction save(item, soft) {\n  return soft ? \"تحديث\" : \"حذف\";\n}\n\n// بعد: دالتين باسم بيقول اللي بيحصل\nfunction softDelete(item) { return \"تحديث\"; }\nfunction hardDelete(item) { return \"حذف\"; }\n\nconsole.log(softDelete({}), hardDelete({}));"
            },
            {
              "type": "list",
              "items": [
                "الصح قبل التنسيق",
                "الأمان: ملكية ومدخلات",
                "فيه اختبار للسلوك الجديد",
                "الحجم في حدود جلسة",
                "الأسماء بتقول اللي بيحصل"
              ]
            }
          ],
          "exercise": {
            "task": "راجع التغيير اللي فوق واكتب تلات تعليقات: ملاحظة وسؤال وطلب، كل واحد بشكل مختلف.",
            "hint": "الملاحظة تبدأ باللي بيحصل، والسؤال بـ\"ليه\"، والطلب بفعل واضح.",
            "solution": "const review = [\n  \"ملاحظة: الحذف بقى ناعم، والسجل بيفضل في الجدول.\",\n  \"سؤال: ليه الشرط بيرجع 404 بدل 403؟\",\n  \"طلب: ضيف اختبار لمستخدم مش مالك.\",\n];\nreview.forEach(r => console.log(r));"
          }
        },
        {
          "id": "dev-p-u4-l2",
          "title": "توثيق القرارات والحدود",
          "summary": "القرار إمتى يتكتب، والمشكلة والخيارات والاختيار، والبديل المرفوض، والحدود، والتغيير بسجل جديد.",
          "minutes": 14,
          "video": null,
          "goals": [
            "تكتب سجل قرار بخمسة حقول",
            "تحط البديل المرفوض وسببه",
            "تغيّر قرار بسجل جديد مش بتعديل القديم"
          ],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:25",
              "title": "القرار إمتى يتكتب"
            },
            {
              "t": "02:40",
              "title": "المشكلة والخيارات والاختيار"
            },
            {
              "t": "03:50",
              "title": "البديل المرفوض وسببه"
            },
            {
              "t": "05:00",
              "title": "الحدود والافتراضات"
            },
            {
              "t": "06:15",
              "title": "القرار اللي بيتغير إزاي"
            },
            {
              "t": "07:35",
              "title": "التوثيق اللي بيمنع سؤال متكرر"
            },
            {
              "t": "09:00",
              "title": "الفرق بين التوثيق والتعليق"
            },
            {
              "t": "10:20",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "القرار بيتكتب لما يكون فيه بديل حقيقي اترفض. لو مفيش بديل، مفيش قرار، ومفيش داعي لسجل. والسجل بيجاوب السؤال اللي هيتكرر بعد شهور."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const record = {\n  problem: \"الحذف النهائي بيضيع سجل العمليات\",\n  options: [\"حذف نهائي\", \"حذف ناعم\", \"أرشيف منفصل\"],\n  choice: \"حذف ناعم\",\n  rejected: \"أرشيف منفصل: تكلفة صيانة أعلى من الحاجة\",\n  limits: \"المحذوف بيتحفظ 90 يوم، وبعدها بيتشال بمهمة مجدولة\",\n};\nconst required = [\"problem\", \"options\", \"choice\", \"rejected\", \"limits\"];\nconst missing = required.filter(k => !record[k]);\nconsole.log(missing.length === 0 ? \"السجل كامل\" : \"ناقص: \" + missing.join(\", \"));"
            },
            {
              "type": "text",
              "text": "البديل المرفوض هو أهم سطر في السجل، لأنه بيمنع النقاش من أوله المرة الجاية. من غير سببه، السجل بيبقى سيرة ذاتية للقرار."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const records = [\n  { id: 1, choice: \"تخزين في ملفات\", status: \"superseded\", supersededBy: 2 },\n  { id: 2, choice: \"تخزين في قاعدة\", status: \"current\" },\n];\nconst current = records.filter(r => r.status === \"current\");\nconsole.log(\"الساري:\", current.map(r => r.choice).join(\", \"));\nconsole.log(\"المستبدل:\", records.filter(r => r.status === \"superseded\").length);"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const places = [\n  { kind: \"تعليق\", where: \"جوه الكود، جنب السطر\" },\n  { kind: \"سجل قرار\", where: \"مجلد القرارات في المستودع\" },\n  { kind: \"دليل تشغيل\", where: \"ملف في جذر المستودع\" },\n];\nfor (const p of places) console.log(p.kind + \" -> \" + p.where);"
            },
            {
              "type": "note",
              "text": "التعليق بيشرح السطر اللي جنبه. السجل بيشرح ليه المشروع كله ماشي بالشكل ده. لما تحط قرار في تعليق، حد بيمسحه في تنضيف بعد شهر."
            },
            {
              "type": "list",
              "items": [
                "المشكلة مكتوبة قبل الحل",
                "الخيارات كلها موجودة",
                "المرفوض بسببه",
                "الحدود والافتراضات",
                "التغيير بسجل جديد"
              ]
            }
          ],
          "exercise": {
            "task": "اكتب سجل قرار لقرار واحد خدته في مشروعك، بخمسة حقول، وضيف سجل تاني بيستبدله.",
            "hint": "ابدأ بالمشكلة، وبعدها الخيارات التلاتة، وبعدها الاختيار، وبعدها سبب رفض البديل.",
            "solution": "const first = { id: 1, problem: \"رفع الصور بطيء\", choice: \"رفع مباشر\", rejected: \"خدمة خارجية: تكلفة\", limits: \"حتى 2 ميجا\", status: \"superseded\", supersededBy: 2 };\nconst second = { id: 2, problem: \"الرفع المباشر بيقفل الصفحة\", choice: \"رفع على أجزاء\", rejected: \"رفع مباشر: بيقفل الواجهة\", limits: \"حتى 20 ميجا\", status: \"current\" };\nconsole.log(second.choice, \"بيستبدل\", first.choice);"
          }
        },
        {
          "id": "dev-p-u4-l3",
          "title": "نظام تصميم وعربي RTL",
          "summary": "المتغيرات والمسافات والمقاسات، والمكونات، واتجاه الصفحة، والخصائص المنطقية، والأرقام والتواريخ، والخطوط العربية.",
          "minutes": 14,
          "video": null,
          "goals": [
            "تبني متغيرات مسافات وألوان ومقاسات",
            "تستخدم الخصائص المنطقية للاتجاهين",
            "تنسّق الأرقام والتواريخ بالعربي"
          ],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:15",
              "title": "المتغيرات والمسافات والمقاسات"
            },
            {
              "t": "02:25",
              "title": "المكونات كأساس"
            },
            {
              "t": "03:35",
              "title": "اتجاه الصفحة"
            },
            {
              "t": "05:00",
              "title": "الخصائص اللي بتتقلب واللي لأ"
            },
            {
              "t": "06:05",
              "title": "الأرقام والتواريخ والعملات"
            },
            {
              "t": "07:20",
              "title": "الخطوط العربية"
            },
            {
              "t": "08:40",
              "title": "النصوص اللي بتطول وبتقصر"
            },
            {
              "t": "09:55",
              "title": "اختبار الاتجاهين"
            },
            {
              "t": "11:05",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "نظام التصميم مش مكتبة كبيرة. هو قرار واحد لكل حاجة بتتكرر: المسافة، واللون، والمقاس، والخط. ولما القرار يبقى في متغير، تغييره في مكان واحد بيغيّر المشروع كله."
            },
            {
              "type": "code",
              "lang": "css",
              "code": ":root {\n  --space-1: 4px;\n  --space-2: 8px;\n  --space-3: 16px;\n  --radius: 10px;\n  --color-ink: #14181f;\n  --color-surface: #ffffff;\n  --font-ar: \"IBM Plex Sans Arabic\", system-ui, sans-serif;\n}\n.card {\n  padding: var(--space-3);\n  border-radius: var(--radius);\n  color: var(--color-ink);\n  background: var(--color-surface);\n  font-family: var(--font-ar);\n  line-height: 1.7;\n}"
            },
            {
              "type": "text",
              "text": "المتغيرات بتخلي الصفحة تتقري كقرارات مش كأرقام. ولما العميل يقول الخط صغير، بتغيّر سطر واحد."
            },
            {
              "type": "code",
              "lang": "css",
              "code": "/* في ملف عربي: الخصائص المنطقية بدل الفيزيائية */\n/* المتغيرات --space-1 و --space-2 و --space-3 من البلوك اللي فوق */\n.card {\n  margin-inline-start: var(--space-3);\n  padding-inline: var(--space-2);\n  text-align: start;\n}\n.badge {\n  inset-inline-end: var(--space-1);\n}"
            },
            {
              "type": "note",
              "text": "الخاصية المنطقية بتتقلب مع الاتجاه لوحدها. margin-left بتفضل شمال في الاتجاهين، فبتكسر الشكل في العربي."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const price = 1234.5;\nconst day = new Date(\"2026-03-09T10:00:00Z\");\nconsole.log(new Intl.NumberFormat(\"ar-EG\", { style: \"currency\", currency: \"EGP\" }).format(price));\nconsole.log(new Intl.DateTimeFormat(\"ar-EG\", { dateStyle: \"long\" }).format(day));\nconsole.log(new Intl.NumberFormat(\"ar-EG\").format(1234567));"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function clamp(text, max) {\n  return text.length <= max ? text : text.slice(0, max - 1) + \"…\";\n}\nconsole.log(clamp(\"قلم\", 12));\nconsole.log(clamp(\"لوحة مفاتيح ميكانيكية بإضاءة خلفية\", 12));"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const css = \".card { margin-left: 16px; text-align: right; }\";\nconst physical = [\"margin-left\", \"margin-right\", \"padding-left\", \"padding-right\", \"left:\", \"right:\", \"text-align: right\", \"text-align: left\"];\nconst found = physical.filter(p => css.includes(p));\nconsole.log(found.length ? \"خصائص فيزيائية: \" + found.join(\", \") : \"كله منطقي\");"
            },
            {
              "type": "list",
              "items": [
                "متغيرات لكل قرار متكرر",
                "مكونات صغيرة بعدد قليل",
                "منطقي بدل فيزيائي",
                "أرقام وتواريخ بالعربي",
                "اختبار الاتجاهين قبل التسليم"
              ]
            }
          ],
          "exercise": {
            "task": "اعمل ملف متغيرات لصفحة واحدة، وحوّل خصائصها لخصائص منطقية، واختبر الاتجاهين.",
            "hint": "ابدأ بالمسافات والألوان، وبعدها استبدل كل margin-left و right بالمنطقي، وبعدها افتح الصفحة بالاتجاهين.",
            "solution": ":root { --space-2: 8px; --space-3: 16px; }\n.card { padding: var(--space-3); margin-inline-start: var(--space-2); text-align: start; }"
          }
        },
        {
          "id": "dev-p-u4-l4",
          "title": "الإتاحة كفحص قبل التسليم",
          "summary": "الفحص بالكيبورد، وقارئ الشاشة، والتباين، والنماذج والأخطاء، والحركة، وترتيب العناوين، وتقرير الفحص.",
          "minutes": 14,
          "video": null,
          "goals": ["تحسب التباين وتقرر بيعدي ولا لأ", "تفحص ترتيب العناوين", "تكتب تقرير فحص فيه مهمة لكل مشكلة"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "00:55",
              "title": "الفحص السريع بالكيبورد"
            },
            {
              "t": "02:00",
              "title": "قارئ الشاشة"
            },
            {
              "t": "03:40",
              "title": "التباين والمقاسات"
            },
            {
              "t": "04:45",
              "title": "النماذج والأخطاء"
            },
            {
              "t": "06:10",
              "title": "الحركة"
            },
            {
              "t": "07:30",
              "title": "ترتيب العناوين"
            },
            {
              "t": "08:30",
              "title": "شكل التقرير"
            },
            {
              "t": "09:30",
              "title": "الإتاحة كشرط تسليم"
            },
            {
              "t": "11:00",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الإتاحة مش ميزة بتتضاف في الآخر. هي شرط تسليم زي الاختبار. والفحص بيمشي على خمس حاجات: الكيبورد، وقارئ الشاشة، والتباين، والنماذج، والحركة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function luminance(hex) {\n  const parts = hex.replace(\"#\", \"\").match(/../g).map(h => {\n    const c = parseInt(h, 16) / 255;\n    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);\n  });\n  return 0.2126 * parts[0] + 0.7152 * parts[1] + 0.0722 * parts[2];\n}\nfunction ratio(a, b) {\n  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);\n  return (hi + 0.05) / (lo + 0.05);\n}\nfor (const [fg, bg] of [[\"#14181f\", \"#ffffff\"], [\"#9aa3af\", \"#ffffff\"]]) {\n  const r = ratio(fg, bg);\n  console.log(fg, \"على\", bg, r.toFixed(2), r >= 4.5 ? \"بيعدي\" : \"مش بيعدي\");\n}"
            },
            {
              "type": "note",
              "text": "النص العادي محتاج 4.5، والنص الكبير 3. والنسبة بتتحسب من اللونين مش من الإحساس. الرمادي الفاتح على الأبيض أكتر لون بيسقط في الفحص."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "function headingIssues(levels) {\n  const issues = [];\n  levels.forEach((lvl, i) => {\n    if (i === 0 && lvl !== 1) issues.push(\"أول عنوان لازم يكون h1\");\n    if (i > 0 && lvl - levels[i - 1] > 1) issues.push(\"قفزة من h\" + levels[i - 1] + \" لـ h\" + lvl);\n  });\n  return issues.length ? issues : [\"الترتيب سليم\"];\n}\nconsole.log(headingIssues([1, 2, 4, 3]));\nconsole.log(headingIssues([1, 2, 3]));"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const fields = [\n  { name: \"email\", error: \"صيغة البريد غلط\", describedBy: \"email-error\" },\n  { name: \"qty\", error: \"الكمية لازم رقم\", describedBy: null },\n];\nconst unlinked = fields.filter(f => f.error && !f.describedBy);\nconsole.log(unlinked.length ? \"حقول من غير ربط: \" + unlinked.map(f => f.name).join(\", \") : \"كل الأخطاء مربوطة\");"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const report = [\n  { area: \"الكيبورد\", result: \"بيعدي\", task: \"لا شيء\" },\n  { area: \"التباين\", result: \"الرمادي 3.9\", task: \"تغميق اللون الثانوي\" },\n  { area: \"العناوين\", result: \"قفزة من h2 لـ h4\", task: \"تعديل المستوى\" },\n];\nfor (const r of report) console.log(r.area + \" | \" + r.result + \" | \" + r.task);"
            },
            {
              "type": "list",
              "items": [
                "الكيبورد بيوصل لكل حاجة",
                "قارئ الشاشة بيقرا بالترتيب",
                "التباين بيعدي",
                "أخطاء النماذج مربوطة",
                "الحركة بتتوقف لو المستخدم طلب"
              ]
            }
          ],
          "exercise": {
            "task": "افحص صفحة واحدة بالخمس حاجات، واكتب تقرير بخمس سطور، وحوّل كل مشكلة لمهمة.",
            "hint": "امشي بالكيبورد الأول، وبعدها التباين بالكود، وبعدها العناوين.",
            "solution": "const report = [\"الكيبورد: بيعدي\", \"التباين: زر ثانوي 3.1 -> تغميق\", \"العناوين: سليم\", \"النماذج: خطأ بدون ربط -> aria-describedby\", \"الحركة: سليمة\"];\nreport.forEach(line => console.log(line));"
          }
        }
      ],
      "exam": {
        "passMark": 70,
        "questions": [
          {
            "id": "dev-p-u4-q1",
            "text": "الملاحظة والسؤال والطلب بيفرقوا إزاي؟",
            "options": [
              "كلهم طلبات",
              "الملاحظة معلومة، والسؤال عن سبب، والطلب تغيير مطلوب",
              "السؤال أهم من التانيين",
              "الملاحظة رأي شخصي"
            ],
            "answer": 1,
            "why": "الخلط بينهم بيخلي كل حاجة تبان طلب، والكاتب بيبقى على دفاع."
          },
          {
            "id": "dev-p-u4-q2",
            "text": "ليه البديل المرفوض بيتكتب في سجل القرار؟",
            "options": [
              "لأنه بيثبت إنك درست",
              "لأنه بيطول السجل",
              "لأنه بيمنع إعادة نفس النقاش بعد شهور",
              "لأنه مطلوب شكليًا"
            ],
            "answer": 2,
            "why": "السجل اللي فيه سبب الرفض بيجاوب السؤال المتكرر من أوله."
          },
          {
            "id": "dev-p-u4-q3",
            "text": "الخاصية المنطقية بتعمل إيه؟",
            "options": ["بتتقلب مع اتجاه الصفحة", "بتشتغل في العربي بس", "بتلغى في الإنجليزي", "بتغيّر حجم العنصر"],
            "answer": 0,
            "why": "المنطقي بيتبع الاتجاه، والفيزيائي بيفضل شمال أو يمين على طول."
          },
          {
            "id": "dev-p-u4-q4",
            "text": "التباين بيتحسب من إيه؟",
            "options": ["من عدد الألوان", "من إحساس المصمم", "من حجم الخط بس", "من اللونين بالنسبة"],
            "answer": 3,
            "why": "النسبة بتتحسب من سطوع اللونين، والحد 4.5 للنص العادي و3 للكبير."
          },
          {
            "id": "dev-p-u4-q5",
            "text": "تغيير 900 سطر في مرة واحدة.",
            "options": [
              "يتراجع زي ما هو",
              "يتقسم لتغييرات صغيرة كل واحدة بسبب واحد",
              "يتشال",
              "يتراجع على مرحلتين متساويتين"
            ],
            "answer": 1,
            "why": "التغيير الكبير بيتمرق مش بيتراجع، والتقسيم بيرجع العين تقرا."
          },
          {
            "id": "dev-p-u4-q6",
            "text": "قرار اتغير بعد قياس.",
            "options": ["تعدل السجل القديم", "تمسح السجل القديم", "سجل جديد بيستبدل القديم", "تكتب القرار في تعليق"],
            "answer": 2,
            "why": "التاريخ بيفضل مقروء، والساري بيبان من غير لبس."
          },
          {
            "id": "dev-p-u4-q7",
            "text": "عنصر مثبت في نهاية السطر في صفحة عربية.",
            "options": ["inset-inline-end", "right: 0", "left: 0", "float: right"],
            "answer": 0,
            "why": "المنطقي بيمشي مع الاتجاه، فبيشتغل في العربي والإنجليزي بنفس القاعدة."
          },
          {
            "id": "dev-p-u4-q8",
            "text": "نص رمادي على أبيض بنسبة 3.9.",
            "options": ["بيعدي للنص الكبير بس", "بيعدي دايمًا", "مش محتاج فحص", "مش بيعدي، ومحتاج 4.5"],
            "answer": 3,
            "why": "النسبة أقل من الحد للنص العادي، فبتتغمق أو يتغير الخلفية."
          },
          {
            "id": "dev-p-u4-q9",
            "text": "حقل فيه رسالة خطأ من غير ربط.",
            "options": [
              "يتشال الخطأ",
              "aria-describedby بيربط الرسالة بالحقل",
              "يتحول لتنبيه منبثق",
              "يكفي اللون الأحمر"
            ],
            "answer": 1,
            "why": "قارئ الشاشة بيعرف الخطأ من الربط، واللون لوحده مش كفاية."
          },
          {
            "id": "dev-p-u4-q10",
            "text": "عناوين بتقفز من h2 لـ h4.",
            "options": ["مفيش مشكلة", "يتحولوا كلهم لـ h2", "ترتيب المستويات من غير قفز", "يتشالوا"],
            "answer": 2,
            "why": "الترتيب بيمشي بخطوة واحدة، والقفز بيكسر التنقل بقارئ الشاشة."
          },
          {
            "id": "dev-p-u4-q11",
            "text": "مراجع بيعلق على الأسلوب الشخصي في كل سطر.",
            "options": [
              "بيحوّل المراجعة لدفاع، فلازم يتكلم في الصح والأمان والحجم",
              "ده المطلوب",
              "الكاتب لازم ينفذ كل تعليق",
              "المراجعة تتلغى"
            ],
            "answer": 0,
            "why": "المراجعة بتدور على الصح والأمان والاختبار والحجم، مش على الأسلوب."
          },
          {
            "id": "dev-p-u4-q12",
            "text": "ملف عربي بيكسر على الموبايل بس.",
            "options": [
              "الخط كبير",
              "الشاشة صغيرة",
              "نصوص طويلة وخصائص فيزيائية، فمحتاج اختبار الاتجاهين",
              "المتصفح قديم"
            ],
            "answer": 2,
            "why": "الفيزيائي بيكسر مع الاتجاه، والنص الطويل بيطلع بره الإطار."
          },
          {
            "id": "dev-p-u4-q13",
            "text": "العميل قال الإتاحة رفاهية تتظبط بعد التسليم.",
            "options": [
              "نمشي بالتسليم وبعدها نظبط",
              "الإتاحة شرط تسليم، ومشاكلها بتتحول مهام قبل التسليم",
              "نأجل لنسخة تانية",
              "نعمل صفحة منفصلة"
            ],
            "answer": 1,
            "why": "الفحص قبل التسليم بيمنع إعادة العمل، والتقرير بيحوّل كل مشكلة لمهمة."
          },
          {
            "id": "dev-p-u4-q14",
            "text": "قرار مكتوب في تعليق جوه الكود.",
            "options": [
              "ده مكانه الصح",
              "يتكتب في الشات",
              "بيتشال في تنضيف، فمكانه مجلد القرارات",
              "يتكتب في آخر الملف"
            ],
            "answer": 2,
            "why": "التعليق بيشرح السطر، والقرار بيفضل في مكان بيدور عليه الفريق."
          }
        ]
      }
    },
    {
      "id": "dev-p-u5",
      "title": "الملف: تلات قطع وإزاي تتكلم عنهم",
      "summary": "تلات قطع كل واحدة بتجاوب سؤال، وترتيب مبرر، وحالة بأرقام قبل وبعد، وعرض دقيقتين بجواب صادق.",
      "series": "web",
      "lessons": [
        {
          "id": "dev-p-u5-l1",
          "title": "التلات قطع: اختيار وترتيب",
          "summary": "القطعة بتثبت إيه، والترتيب، ومين اللي بيقرا، واللي ميتحطش، ولينك الكود واللينك الشغال.",
          "minutes": 15,
          "video": null,
          "goals": [
            "تختار تلات قطع كل واحدة بتجاوب سؤال مختلف",
            "ترتب القطع بسبب مكتوب",
            "تفحص لينك الكود واللينك الشغال"
          ],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:35",
              "title": "القطعة بتثبت إيه"
            },
            {
              "t": "03:25",
              "title": "الترتيب: الأقوى الأول ولا الأقرب"
            },
            {
              "t": "05:10",
              "title": "مين اللي بيقرا الملف"
            },
            {
              "t": "06:45",
              "title": "القطعة اللي بتوضح الشغل مش الشكل"
            },
            {
              "t": "08:00",
              "title": "اللي ميتحطش أصلًا"
            },
            {
              "t": "09:20",
              "title": "صفحة الملف نفسها"
            },
            {
              "t": "10:55",
              "title": "لينك الكود ولينك الشغال"
            },
            {
              "t": "12:25",
              "title": "قطعة واحدة بتتكلم بدل التلاتة"
            },
            {
              "t": "13:55",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الملف مش عدد قطع، هو تلات أسئلة وثلاث إجابات. كل قطعة بتجاوب سؤال واحد، ولو قطعتين بيجاوبوا نفس السؤال، واحدة منهم بتشيل."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const pieces = [\n  { name: \"تطبيق كامل\", proves: \"بناء من الأول للآخر\", weight: 3 },\n  { name: \"دراسة أداء\", proves: \"قياس وتحسين برقم\", weight: 2 },\n  { name: \"تغيير في مستودع تاني\", proves: \"شغل مع فريق\", weight: 2 },\n];\nconst order = [...pieces].sort((a, b) => b.weight - a.weight);\norder.forEach((p, i) => console.log((i + 1) + \". \" + p.name + \" — \" + p.proves));\nconst duplicated = pieces.length - new Set(pieces.map(p => p.proves)).size;\nconsole.log(duplicated ? \"في قطعة زيادة\" : \"كل قطعة بتجاوب سؤال مختلف\");"
            },
            {
              "type": "text",
              "text": "الترتيب بيتبع اللي بيقرا. مسؤول التوظيف بيقف بعد أول قطعة، فالأقوى بتتقدم. وقائد الفريق التقني بيروح للروابط، فعشانه اللينكات لازم تكون مظبوطة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const readers = [\n  { who: \"مسؤول توظيف\", time: \"30 ثانية\", looks: \"أول قطعة والنتيجة\" },\n  { who: \"قائد فريق تقني\", time: \"5 دقايق\", looks: \"الروابط والتفاصيل\" },\n  { who: \"عميل\", time: \"دقيقة\", looks: \"الرقم والنتيجة\" },\n];\nfor (const r of readers) console.log(r.who + \" | \" + r.time + \" | \" + r.looks);"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const pieces = [\n  { name: \"تطبيق كامل\", code: \"https://example.com/repo/app\", live: \"https://app.example.com\" },\n  { name: \"دراسة أداء\", code: \"https://example.com/repo/perf\", live: \"\" },\n];\nfor (const p of pieces) {\n  const missing = [\"code\", \"live\"].filter(k => !p[k]);\n  console.log(p.name + \": \" + (missing.length ? \"ناقص \" + missing.join(\" و \") : \"اللينكين موجودين\"));\n}"
            },
            {
              "type": "note",
              "text": "اللينك الشغال بيفتح من غير تسجيل ومن غير تعليمات. لو محتاج حساب أو خطوة زيادة، القارئ مش هيوصله، والقطعة بتبقى صورة في الملف."
            },
            {
              "type": "list",
              "items": [
                "تلات قطع بس",
                "كل قطعة سؤال مختلف",
                "الأقوى الأول وسبب مكتوب",
                "لينك كود ولينك شغال",
                "مفيش تمرين كورس ولا نسخة من درس"
              ]
            }
          ],
          "exercise": {
            "task": "اكتب ملف بتلات قطع، ولكل قطعة السؤال اللي بتجاوبه، ورتبهم، واكتب سبب الترتيب في سطر، وافحص اللينكين.",
            "hint": "ابدأ بالأسئلة قبل القطع: بناء، قياس، فريق. بعدها حط كل قطعة جنب سؤالها.",
            "solution": "const file = [\n  { name: \"تطبيق كامل\", proves: \"بناء من الأول للآخر\", code: \"https://example.com/a\", live: \"https://a.example.com\" },\n  { name: \"دراسة أداء\", proves: \"قياس وتحسين\", code: \"https://example.com/b\", live: \"https://b.example.com\" },\n  { name: \"تغيير في مستودع تاني\", proves: \"شغل مع فريق\", code: \"https://example.com/c\", live: \"\" },\n];\nfile.forEach(p => console.log(p.name, \"|\", p.proves, \"|\", p.live ? \"شغال\" : \"ناقص لينك شغال\"));"
          }
        },
        {
          "id": "dev-p-u5-l2",
          "title": "كتابة الحالة: المشكلة والأرقام والدروس",
          "summary": "المشكلة والسياق، والقيود، ودورك مش دور الفريق، والرقم قبل وبعد، والقرار اللي اتغير، والدرس.",
          "minutes": 14,
          "video": null,
          "goals": ["تكتب حالة بخمسة حقول أساسية", "تحسب الفرق قبل وبعد كنسبة", "تفصل دورك عن دور الفريق"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:35",
              "title": "المشكلة والسياق"
            },
            {
              "t": "03:05",
              "title": "القيود"
            },
            {
              "t": "04:40",
              "title": "اللي عملته أنا مش الفريق"
            },
            {
              "t": "06:15",
              "title": "الأرقام قبل وبعد"
            },
            {
              "t": "07:45",
              "title": "القرار اللي كنت هتاخده غير كده"
            },
            {
              "t": "09:00",
              "title": "اللي اتعلمته"
            },
            {
              "t": "10:20",
              "title": "الطول والصور"
            },
            {
              "t": "11:40",
              "title": "الأخطاء اللي متتكتبش كأنها نجاح"
            },
            {
              "t": "12:55",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الحالة صفحة واحدة: مشكلة، وسياق، وقيود، ودورك، ورقمين، وقرار اتغير، ودرس. الحقول دي بتتفحص زي أي حاجة تانية، والحقل الناقص بيبان في القراءة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const story = {\n  problem: \"صفحة الطلبات بتاخد 6 ثواني تفتح\",\n  context: \"العميل بيفتحها 40 مرة في اليوم\",\n  constraints: [\"مفيش تغيير في قاعدة البيانات\", \"الإطلاق بعد أسبوعين\"],\n  mine: \"كتبت الاستعلام والواجهة، والتصميم كان موجود\",\n  numbers: { before: 6, after: 1.8, metric: \"زمن الفتح بالثواني\" },\n  changed: \"كنت هعمل تخزين مؤقت، وبعد القياس لقيت المشكلة في الاستعلام\",\n  learned: \"القياس قبل الحل\",\n};\nconst required = [\"problem\", \"context\", \"constraints\", \"mine\", \"numbers\", \"changed\", \"learned\"];\nconst missing = required.filter(k => !story[k]);\nconsole.log(missing.length ? \"ناقص: \" + missing.join(\", \") : \"الحالة كاملة\");"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const before = 6, after = 1.8;\nconst percent = ((before - after) / before) * 100;\nconsole.log(\"قبل\", before, \"بعد\", after);\nconsole.log(\"التحسن\", percent.toFixed(0) + \"%\");\nconsole.log(percent >= 50 ? \"الفرق يستاهل يتكتب\" : \"الفرق صغير، اكتبه بصدق\");"
            },
            {
              "type": "text",
              "text": "الرقم من غير طريقة قياس بيبقى رأي. اكتب في سطر: اتحسب إزاي، وعلى أي جهاز، وكام مرة. السطر ده بيمنع أول سؤال في المقابلة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const items = [\n  { work: \"الاستعلام\", actor: \"أنا\" },\n  { work: \"التصميم\", actor: \"زميل\" },\n  { work: \"الواجهة\", actor: \"أنا\" },\n  { work: \"النشر\", actor: \"الفريق\" },\n];\nconst mine = items.filter(i => i.actor === \"أنا\").map(i => i.work);\nconsole.log(\"اللي عملته:\", mine.join(\"، \"));\nconsole.log(\"اللي مش بتاعي:\", items.filter(i => i.actor !== \"أنا\").length, \"بند\");"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const text = \"صفحة الطلبات كانت بتاخد ست ثواني، وبعد تعديل الاستعلام بقت ثانية وتمانين.\".repeat(8);\nconst words = text.split(/\\s+/).length;\nconsole.log(\"الكلمات\", words, words <= 500 ? \"في حدود صفحة\" : \"طويلة، اختصر\");"
            },
            {
              "type": "list",
              "items": [
                "المشكلة قبل الحل",
                "تلات قيود على الأقل",
                "دورك مكتوب بالظبط",
                "رقم قبل ورقم بعد وطريقة القياس",
                "قرار اتغير ودرسه"
              ]
            }
          ],
          "exercise": {
            "task": "اكتب حالة لقطعة واحدة بالحقول السبعة، واحسب نسبة التحسن، واختصرها لصفحة واحدة.",
            "hint": "ابدأ بالمشكلة، وبعدها القيود، وبعدها الأرقام، وسيب الدرس لآخر سطر.",
            "solution": "const story = { problem: \"رفع الصور كان بيقفل الصفحة\", context: \"12 صورة في الطلب\", constraints: [\"مفيش مكتبة مدفوعة\"], mine: \"الرفع على أجزاء\", numbers: { before: 9, after: 2.5, metric: \"ثواني\" }, changed: \"كنت هضغط الصور أكتر، والقياس قال الشبكة\", learned: \"أقيس قبل ما أظبط\" };\nconst p = ((story.numbers.before - story.numbers.after) / story.numbers.before) * 100;\nconsole.log(story.problem, \"| تحسن\", p.toFixed(0) + \"%\", \"|\", story.learned);"
          }
        },
        {
          "id": "dev-p-u5-l3",
          "title": "العرض والتكلم عن الشغل",
          "summary": "الدقيقتين وتقسيمها، والترتيب حسب المستمع، والأسئلة المتوقعة، واللي متعرفوش، والعرض الحي وبديله.",
          "minutes": 15,
          "video": null,
          "goals": ["تعرض شغلك في دقيقتين", "تجاوب على ليه عملت كده", "تحضّر بديل للعرض الحي"],
          "chapters": [
            {
              "t": "00:00",
              "title": "النتيجة اللي هنبنيها"
            },
            {
              "t": "01:30",
              "title": "الدقيقتين: المشكلة والحل والنتيجة"
            },
            {
              "t": "02:50",
              "title": "الترتيب اللي بيمشي"
            },
            {
              "t": "04:10",
              "title": "الأسئلة المتوقعة والجواب الصادق"
            },
            {
              "t": "05:40",
              "title": "اللي متعرفوش تقوله إيه"
            },
            {
              "t": "06:50",
              "title": "الكلام عن قرار اتغير"
            },
            {
              "t": "08:20",
              "title": "العرض الحي وإمتى تسيب الجهاز"
            },
            {
              "t": "09:50",
              "title": "اللي بعد العرض"
            },
            {
              "t": "11:05",
              "title": "تمرين وملخص"
            }
          ],
          "blocks": [
            {
              "type": "text",
              "text": "الدقيقتين تلات أجزاء: المشكلة، والحل، والنتيجة برقم. الوقت بيتقسم قبل ما تبدأ، والنتيجة بتاخد الجزء الأخير عشان متضيعش."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const plan = [\n  { part: \"المشكلة\", seconds: 30 },\n  { part: \"الحل\", seconds: 30 },\n  { part: \"النتيجة\", seconds: 40 },\n  { part: \"سؤال\", seconds: 20 },\n];\nconst total = plan.reduce((s, p) => s + p.seconds, 0);\nplan.forEach(p => console.log(p.part.padEnd(8), p.seconds + \"ث\"));\nconsole.log(\"المجموع\", total, total === 120 ? \"دقيقتين بالظبط\" : \"محتاج تعديل\");"
            },
            {
              "type": "text",
              "text": "الترتيب بيتغير حسب المستمع. اللي بيقرر بسرعة بيبدأ بالنتيجة، واللي بيقيّم الحل بيبدأ بالمشكلة. اللي مبيتغيرش إن أول جملة بتقول اللي جاي."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const questions = [\n  { q: \"ليه اخترت الحل ده؟\", a: \"لأن القياس قال المشكلة في الاستعلام، والبديل كان بيحتاج تغيير في القاعدة\" },\n  { q: \"لو البيانات كبرت عشرة أضعاف؟\", a: \"الاستعلام فيه فهرس، والحد الحالي 100 ألف صف\" },\n  { q: \"إيه اللي مش هيشتغل؟\", a: \"التخزين المؤقت مش موجود، وكل طلب بيروح للقاعدة\" },\n];\nquestions.forEach(x => console.log(x.q + \"\\n  -> \" + x.a));"
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const answers = [\n  { q: \"إيه اللي بيحصل لو النت قطع؟\", a: \"مش عارف بالظبط، هجربها وأرجعلك\" },\n  { q: \"مين عمل التصميم؟\", a: \"زميل، وأنا كتبت الواجهة\" },\n];\nfor (const x of answers) {\n  const honest = x.a.startsWith(\"مش عارف\") || x.a.startsWith(\"زميل\");\n  console.log(honest ? \"جواب صادق\" : \"جواب محتاج مراجعة\", \"|\", x.q);\n}"
            },
            {
              "type": "note",
              "text": "\"مش عارف\" جواب كامل لو بعده \"وهشوفها وأرجعلك\". الاختراع بيكسر الثقة في أول سؤال، والصدق بيبنيها في نفس اللحظة."
            },
            {
              "type": "code",
              "lang": "js",
              "code": "const demo = { live: true, recording: \"/downloads/demo-2min.mp4\", offline: true };\nconst risks = [];\nif (!demo.recording) risks.push(\"مفيش بديل مسجل\");\nif (!demo.offline) risks.push(\"العرض محتاج نت\");\nconsole.log(risks.length ? \"مخاطر: \" + risks.join(\"، \") : \"العرض عنده بديل وبيشتغل من غير نت\");"
            },
            {
              "type": "list",
              "items": [
                "تلاتين للمشكلة وتلاتين للحل",
                "النتيجة برقم وطريقة القياس",
                "تلات أسئلة متوقعة بجوابها",
                "\"مش عارف\" وبعدها خطوة",
                "بديل مسجل للعرض الحي"
              ]
            }
          ],
          "exercise": {
            "task": "حضّر عرض دقيقتين لقطعة واحدة: قسم الوقت، واكتب تلات أسئلة بجوابها، وسجّل العرض واسمع التسجيل.",
            "hint": "النتيجة بتاخد آخر جزء، والبديل المسجل بيتحضر قبل العرض مش بعده.",
            "solution": "const plan = [{ part: \"المشكلة\", seconds: 30 }, { part: \"الحل\", seconds: 30 }, { part: \"النتيجة\", seconds: 45 }, { part: \"سؤال\", seconds: 15 }];\nconst total = plan.reduce((s, p) => s + p.seconds, 0);\nconsole.log(\"المجموع\", total, \"| الأجزاء\", plan.length, \"| النتيجة قبل الأخير:\", plan.at(-2).part);"
          }
        }
      ],
      "exam": {
        "passMark": 70,
        "questions": [
          {
            "id": "dev-p-u5-q1",
            "text": "الملف بيقيس إيه؟",
            "options": ["عدد القطع", "عدد المشاريع", "وضوح أقوى قطعة", "طول الصفحة"],
            "answer": 2,
            "why": "الملف مش بيقيس عدد، بيقيس وضوح أقوى شغل فيه."
          },
          {
            "id": "dev-p-u5-q2",
            "text": "القطعة التالتة في المستوى بتثبت إيه؟",
            "options": ["شغل مع فريق في كود مش بتاعك", "سرعة الكتابة", "معرفة مكتبات", "التصميم"],
            "answer": 0,
            "why": "تغيير عدّى مراجعة بيثبت إنك بتشتغل جوه فريق، وده اللي القطعتين التانيين مش بيقولوه."
          },
          {
            "id": "dev-p-u5-q3",
            "text": "الرقم من غير طريقة قياس؟",
            "options": ["بيبقى رأي", "بيبقى أقوى", "مش مهم", "بيتقاس بعدين"],
            "answer": 1,
            "why": "الرقم اللي مش معروف مصدره مش دليل، وأول سؤال في المقابلة بيوقع عليه."
          },
          {
            "id": "dev-p-u5-q4",
            "text": "قطعتين بيجاوبوا نفس السؤال.",
            "options": ["يتحطوا الاتنين", "يتدمجوا في صفحة واحدة", "يتسابوا للقارئ يختار", "واحدة تتشال"],
            "answer": 3,
            "why": "القطعة الزيادة بتضعف الملف، لأنها بتاخد مساحة من غير ما تضيف سؤال جديد."
          },
          {
            "id": "dev-p-u5-q5",
            "text": "المستهدف بيدور على شغل قريب من قطعة معينة.",
            "options": ["الأقوى الأول دايمًا", "القريبة من شغل المستهدف تتقدم", "الترتيب الزمني", "الترتيب الأبجدي"],
            "answer": 1,
            "why": "الترتيب بيتبع اللي بيقرا، والسبب بيتكتب في سطر."
          },
          {
            "id": "dev-p-u5-q6",
            "text": "لينك الشغال بيطلب تسجيل.",
            "options": ["مش مقبول، لازم يفتح من غير حساب", "عادي", "يكفي لينك الكود", "يتشال من الملف"],
            "answer": 0,
            "why": "القارئ مش هيعمل حساب عشان يشوف شغلك، فالقطعة بتبقى صورة."
          },
          {
            "id": "dev-p-u5-q7",
            "text": "الحالة طولها 1200 كلمة.",
            "options": ["تتسيب", "تتقسم لصفحتين", "تتقصر لصفحة، والتفاصيل في ملف تاني", "تتحول لعرض"],
            "answer": 2,
            "why": "الصفحة الواحدة بتتقري، والتفاصيل بتتلاقى في مكان تاني."
          },
          {
            "id": "dev-p-u5-q8",
            "text": "عرض دقيقتين والمشكلة خدت دقيقة.",
            "options": ["عادي", "نلغي النتيجة", "نزود الوقت", "الوقت بيتقسم قبل، والنتيجة بتاخد آخر جزء"],
            "answer": 3,
            "why": "التقسيم المسبق بيمنع ضياع النتيجة، وهي أهم جزء."
          },
          {
            "id": "dev-p-u5-q9",
            "text": "سؤال مش عارف جوابه.",
            "options": ["نخترع جواب مقنع", "\"مش عارف، وهشوفها وأرجعلك\" وبعدها خطوة", "نسكت", "نحوّل السؤال"],
            "answer": 1,
            "why": "الصدق بيبني ثقة، والاختراع بيتكشف في أول متابعة."
          },
          {
            "id": "dev-p-u5-q10",
            "text": "كل حاجة في الحالة نجحت.",
            "options": ["بتبان غير حقيقية، والفشل بيتكتب كفشل", "ده المطلوب", "يدل على خبرة", "بيتقوي الملف"],
            "answer": 0,
            "why": "الحالة اللي مفيش فيها فشل بتفقد المصداقية عند القارئ الخبير."
          },
          {
            "id": "dev-p-u5-q11",
            "text": "قرار اتغير ومسؤول بيسأل ليه.",
            "options": [
              "تبرر القرار القديم",
              "تلوم حد",
              "تحكي المعلومة اللي ظهرت والقرار الجديد والنتيجة",
              "تغير الموضوع"
            ],
            "answer": 2,
            "why": "الحكاية بالدليل بتبين إنك بتشتغل بالمعلومة مش بالرأي."
          },
          {
            "id": "dev-p-u5-q12",
            "text": "العرض الحي وقع بسبب النت.",
            "options": ["تكمل من غير شاشة", "تعيد الجدولة", "تلغي العرض", "كان لازم بديل مسجل يشتغل من غير نت"],
            "answer": 3,
            "why": "البديل المسجل بيتحضر قبل العرض، مش بعده."
          }
        ]
      }
    },
    {
      "id": "dev-p-u6",
      "title": "التقييم النهائي للمستوى الرابع: نظامك الكامل اللي بيشتغل ويستحمل",
      "summary": "ده الامتحان اللي بيقفل المستوى: 40 سؤال، والنجاح من 75% مع 60% حد أدنى في كل محور. اللي هيكون معاك لحد هنا: تطبيق كامل بخدمة وقاعدة بيانات منشور، وحالة أداء بأرقام قبل وبعد، وتغيير في كود مش بتاعك عدّى مراجعة، وملف بيعرض التلاتة. المهمة العملية بعده: مسار محمي في خدمة، واختبار واحد، ودفعة عدّت التكامل المستمر، 90 دقيقة. عدّي التقييم ده وبيكون معاك شهادة المستوى الرابع، والفريق بيصدرها بسكربت وبيضيفها للسجل الرسمي.",
      "series": "web",
      "lessons": [],
      "exam": {
        "passMark": 75,
        "questions": [
          {
            "id": "dev-p-u6-q1",
            "text": "واجهة بتبعت الكمية كنص \"3\" لمسار بيحفظها في عمود رقمي.",
            "options": [
              "التحويل والتحقق في الخدمة قبل الكتابة",
              "الاعتماد على القاعدة ترفض لوحدها",
              "تخزين العمود كنص",
              "رفض الطلب برسالة تقنية"
            ],
            "answer": 0,
            "why": "المدخل بيوصل كنص دايمًا. الخدمة بتحوّل وتتحقق، والقاعدة قيد أخير مش الحل الوحيد."
          },
          {
            "id": "dev-p-u6-q2",
            "text": "عمود بيخزن تاريخ الصف كنص حر.",
            "options": ["المقارنة والترتيب بيبقوا غلط", "مفيش مشكلة", "بيوفر مساحة", "بيمنع النسخ الاحتياطي"],
            "answer": 0,
            "why": "النص مش بيتقارن كتاريخ، فالفلترة والترتيب بيفشلوا في حالات مش متوقعة."
          },
          {
            "id": "dev-p-u6-q3",
            "text": "حذف ناعم اتضاف، واستعلام قراءة نسي شرط المحذوف.",
            "options": [
              "الصفوف المحذوفة بترجع للمستخدم",
              "مفيش تأثير",
              "الاستعلام هيبقى أسرع",
              "القاعدة هترفض الاستعلام"
            ],
            "answer": 0,
            "why": "الحذف الناعم بيشتغل لو كل قراءة بتفلتر. نسيان الشرط في مكان واحد بيرجع البيانات."
          },
          {
            "id": "dev-p-u6-q4",
            "text": "في علاقة واحد لكثير، المفتاح بيتحط فين؟",
            "options": ["في الجدول اللي بيتبع التاني", "في جدولين", "في جدول وسيط دايمًا", "مفيش مفتاح"],
            "answer": 0,
            "why": "الجدول اللي بيتبع هو اللي بيشيل المفتاح، والوسيط للحالات اللي فيها تشارك."
          },
          {
            "id": "dev-p-u6-q5",
            "text": "خطأ غير متوقع حصل في مسار.",
            "options": [
              "نرجع 500 ونسجل التفاصيل على السيرفر",
              "نرجع تفاصيل الخطأ للمستخدم",
              "نرجع 200 ونسكت",
              "نرجع صفحة HTML للخطأ"
            ],
            "answer": 0,
            "why": "المستخدم بياخد رد عام، والفريق بيلاقي التفاصيل في السجل."
          },
          {
            "id": "dev-p-u6-q6",
            "text": "مسار تحديث جزئي بياخد بعض الحقول.",
            "options": [
              "نتحقق من الحقول اللي وصلت بس، ونرفض لو مفيش ولا واحد",
              "نطلب كل الحقول دايمًا",
              "نحط قيم فاضية للمفقود",
              "نستخدم القيمة القديمة من غير تحقق"
            ],
            "answer": 0,
            "why": "التحديث الجزئي بيتحقق من اللي اتبعت، ولو مفيش حقل يبقى الطلب مش مفهوم."
          },
          {
            "id": "dev-p-u6-q7",
            "text": "ترقيم بدون ترتيب ثابت بيرجع نفس الصف في صفحتين.",
            "options": ["محتاج ترتيب ثابت على عمود فريد مع الترقيم", "الترقيم غلط", "نشيل الترقيم", "نقرا الكل"],
            "answer": 0,
            "why": "بدون ترتيب ثابت، ترتيب الصفوف مش مضمون بين الاستعلامين."
          },
          {
            "id": "dev-p-u6-q8",
            "text": "الفرق بين قيد NOT NULL وقيد UNIQUE.",
            "options": [
              "الأول بيمنع الفراغ والتاني بيمنع التكرار",
              "الاتنين بيمنعوا التكرار",
              "الاتنين بيمنعوا الفراغ",
              "مفيش فرق"
            ],
            "answer": 0,
            "why": "الأول على القيمة الفاضية، والتاني على التكرار."
          },
          {
            "id": "dev-p-u6-q9",
            "text": "نسخة احتياطية بتتعمل كل يوم ومحدش جرب يرجعها.",
            "options": [
              "لازم تجربة استرجاع دورية",
              "كفاية كده",
              "النسخ اليومي بيغني عن التجربة",
              "التجربة بتاخد وقت مش مستاهل"
            ],
            "answer": 0,
            "why": "النسخة اللي متجربتش مش معروفة، والتجربة هي اللي بتثبت إنها بتنفع."
          },
          {
            "id": "dev-p-u6-q10",
            "text": "إمتى ملف بيانات محلي يكفي بدل قاعدة بيانات؟",
            "options": [
              "لما البيانات صغيرة وقراءة بس على جهاز واحد",
              "لما البيانات مشتركة بين مستخدمين",
              "لما فيه كتابة متزامنة",
              "لما فيه علاقات كتير"
            ],
            "answer": 0,
            "why": "الملف بيكفي في حالة بسيطة، والقاعدة بتبدأ لما يبقى فيه مشاركة أو كتابة متزامنة."
          },
          {
            "id": "dev-p-u6-q11",
            "text": "LCP عندك 2.6 ثانية.",
            "options": ["بيعدي", "الحد 3 ثواني", "مش بيعدي، الحد 2.5", "بيعدي للنص الكبير"],
            "answer": 2,
            "why": "الحد 2.5 على الشريحة 75، فأي رقم فوقه محتاج تحسين."
          },
          {
            "id": "dev-p-u6-q12",
            "text": "INP عندك 350 مللي ثانية.",
            "options": ["بيعدي", "الحد 500", "مش بيعدي، الحد 200", "مش مؤشر مهم"],
            "answer": 2,
            "why": "الحد 200 مللي، والتأخير بيرجع لشغل طويل على الخيط الرئيسي."
          },
          {
            "id": "dev-p-u6-q13",
            "text": "CLS عندك 0.15.",
            "options": ["بيعدي، الحد 0.25", "الحد 0.5", "مش بيعدي، الحد 0.1", "بيتحسب بالثواني"],
            "answer": 2,
            "why": "الحد 0.1، والقفزات بتيجي من صور وإعلانات بدون أبعاد محجوزة."
          },
          {
            "id": "dev-p-u6-q14",
            "text": "صورة كبيرة على الموبايل بنفس مقاس الديسكتوب.",
            "options": ["نفس الصورة كفاية", "تحويلها لخلفية", "مقاسات مختلفة للشاشات مع srcset", "تأجيلها لآخر الصفحة"],
            "answer": 2,
            "why": "تحميل مقاس أكبر من الحاجة بيأخر الظهور وبيستهلك بيانات المستخدم."
          },
          {
            "id": "dev-p-u6-q15",
            "text": "خط ويب بيأخر ظهور النص.",
            "options": [
              "نحوله لصورة",
              "نلغيه على الموبايل",
              "نحمل الخط بتبديل واضح ونحجز مكانه",
              "نستخدم خطين متزامنين"
            ],
            "answer": 2,
            "why": "التبديل الواضح بيمنع الشاشة الفاضية والقفزة، والمكان المحجوز بيمنع الاهتزاز."
          },
          {
            "id": "dev-p-u6-q16",
            "text": "كل سكربتات الصفحة بتتحمل قبل المحتوى.",
            "options": ["ده الصح", "نشيل المحتوى", "نخلي المحتوى يظهر الأول والسكربتات تتأجل", "نضيف سكربتات أكتر"],
            "answer": 2,
            "why": "السكربتات اللي بتوقف الرسم بتأخر أهم مؤشر، والتأجيل بيحل المشكلة."
          },
          {
            "id": "dev-p-u6-q17",
            "text": "ميزانية السكربت 170 كيلو، والحزمة 240.",
            "options": ["نكمل والفرق بسيط", "نزود الحد", "نفصل ونشيل غير المستخدم ونفحص في الخط", "نلغي الميزانية"],
            "answer": 2,
            "why": "الميزانية حد مكتوب، والفحص في الخط بيمنع الرجوع التلقائي."
          },
          {
            "id": "dev-p-u6-q18",
            "text": "قياس قبل وبعد اتعمل على جهازين مختلفين.",
            "options": ["الفرق معتبر", "الفرق بيتضاعف", "القياس مش قابل للمقارنة", "الفرق بيتشال من التقرير"],
            "answer": 2,
            "why": "المقارنة محتاجة نفس الجهاز والشبكة والحالة، وإلا الفرق مش دليل."
          },
          {
            "id": "dev-p-u6-q19",
            "text": "اختبار بيعدي لوحده وبيفشل في التشغيل الكامل.",
            "options": ["يزود مهلة", "يتشال", "يجهّز حالته بنفسه وميعتمدش على ترتيب", "يتشغل لوحده في الخط"],
            "answer": 2,
            "why": "الحالة المشتركة أو الترتيب هو السبب، والعلاج عزل الحالة."
          },
          {
            "id": "dev-p-u6-q20",
            "text": "اختبار بيعتمد على الساعة الحقيقية.",
            "options": ["مفيش مشكلة", "نشغله في أول الشهر", "نمرر الوقت من بره عشان الاختبار ثابت", "نزوّد مهلة"],
            "answer": 2,
            "why": "الوقت الحقيقي بيخلي النتيجة متغيرة، فبيتمرر كمدخل."
          },
          {
            "id": "dev-p-u6-q21",
            "text": "قاعدة اختبار بترجع بيانات من التشغيل اللي فات.",
            "options": ["ده مطلوب", "نستخدم بيانات الإنتاج", "نشغل مرة في اليوم", "مسح أو إعادة بناء قبل كل اختبار"],
            "answer": 3,
            "why": "كل اختبار بيبدأ من حالة معروفة، وإلا النتيجة بتعتمد على التاريخ."
          },
          {
            "id": "dev-p-u6-q22",
            "text": "الخط بيستخدم تثبيت بيفتح التبعيات للتحديث.",
            "options": ["ده الأسرع", "الأفضل من غير قفل", "مفيش فرق", "التثبيت من ملف القفل أدق وأسرع"],
            "answer": 3,
            "why": "ملف القفل بيضمن نفس الشجرة على السيرفر وبيقلل المفاجآت."
          },
          {
            "id": "dev-p-u6-q23",
            "text": "الخط بيفشل ومحدش بيلاحظ.",
            "options": ["الفشل مش مهم", "نشغله أسبوعيًا", "نلغي الخط", "لازم إشعار للفريق، والفشل يمنع الدمج"],
            "answer": 3,
            "why": "خط محدش بيشوف فشله بيفقد قيمته كلها."
          },
          {
            "id": "dev-p-u6-q24",
            "text": "اختبار طرف لطرف لكل زر في التطبيق.",
            "options": ["ده الصح", "يقلل الوقت", "يزود الثقة دايمًا", "التكلفة عالية والمسارات الحرجة بس تستاهل"],
            "answer": 3,
            "why": "الطرف لطرف بطيء وهش، فبيتكتب للمسارات الحرجة."
          },
          {
            "id": "dev-p-u6-q25",
            "text": "اختبار بيمسك ملف على القرص من تشغيل سابق.",
            "options": [
              "مفيش مشكلة",
              "نشغل بصلاحيات أعلى",
              "نمسح الملف يدويًا",
              "نستخدم مسار مؤقت بيتعمل وبيتمسح في الاختبار"
            ],
            "answer": 3,
            "why": "الملف المشترك حالة خارجية بتكسر العزل."
          },
          {
            "id": "dev-p-u6-q26",
            "text": "الاستثناء لفشل الخط بيتكتب إزاي؟",
            "options": ["بالكلام الشفهي", "بالاتفاق الضمني", "مرة واحدة وخلاص", "بسبب ومدة"],
            "answer": 3,
            "why": "الاستثناء المكتوب بسببه ومحدود بوقت هو الوحيد اللي بيقبل."
          },
          {
            "id": "dev-p-u6-q27",
            "text": "مراجع طلب إعادة كتابة الملف كله بأسلوبه.",
            "options": ["تنفذ فورًا", "تشتكي للفريق", "ترفض المراجعة", "تسأل عن المشكلة المحددة وتتكلم في الصح والأمان"],
            "answer": 3,
            "why": "المراجعة بتدور على الصح والأمان، والأسلوب مش موضوعها."
          },
          {
            "id": "dev-p-u6-q28",
            "text": "قرار جديد بيتعارض مع قرار قديم مكتوب.",
            "options": ["تعدل القديم", "تكتب في تعليق", "تمسح القديم", "سجل جديد بيستبدل القديم وبيشاور عليه"],
            "answer": 3,
            "why": "التاريخ بيفضل، والساري بيبان من غير لبس."
          },
          {
            "id": "dev-p-u6-q29",
            "text": "جملة إنجليزية جوه نص عربي.",
            "options": ["نحطها بلا اتجاه محدد", "نحذفها", "نترجمها دايمًا", "نحدد اتجاهها صريح عشان تترتب صح"],
            "answer": 3,
            "why": "النص المختلط محتاج اتجاه محدد، وإلا علامات الترقيم بتقفز."
          },
          {
            "id": "dev-p-u6-q30",
            "text": "أرقام لاتينية وأرقام عربية في نفس الصفحة.",
            "options": ["عادي", "تحويل كل حاجة لصور", "استخدام الاتنين بالتبادل", "توحيد الشكل في الصفحة كلها"],
            "answer": 3,
            "why": "اختلاف شكل الأرقام في نفس الشاشة بيشتت وبيبان غير مقصود."
          },
          {
            "id": "dev-p-u6-q31",
            "text": "بعد فتح نافذة، التركيز رجع لأول الصفحة.",
            "options": ["ده طبيعي", "نرجع التركيز لمكانه أو لأول عنصر في النافذة", "نلغي النوافذ", "نستخدم صورة بدالها"],
            "answer": 1,
            "why": "فقدان التركيز بيمنع مستخدم الكيبورد من متابعة المسار."
          },
          {
            "id": "dev-p-u6-q32",
            "text": "صورة زخرفية جنب عنوان.",
            "options": [
              "وصف بديل طويل",
              "وصف بديل فاضي عشان تتجاهلها قارئات الشاشة",
              "نفس العنوان في الوصف",
              "بدون أي سمة"
            ],
            "answer": 1,
            "why": "الزخرفة بتاخد وصف فاضي، والعنوان مبيتكررش."
          },
          {
            "id": "dev-p-u6-q33",
            "text": "التوكن متخزن في التخزين المحلي للمتصفح.",
            "options": ["آمن دايمًا", "أي ثغرة سكربت بتقدر تقرا التوكن", "مش بيتقري", "بيزيد السرعة"],
            "answer": 1,
            "why": "التخزين المحلي مقروء من أي سكربت في الصفحة، فالثغرة بتبقى خطيرة."
          },
          {
            "id": "dev-p-u6-q34",
            "text": "السجل بيطبع كلمة السر في نص الطلب.",
            "options": ["ده مفيد للتشخيص", "يتشال ويتمسح من السجلات القديمة", "نشفره", "نخزنه في ملف"],
            "answer": 1,
            "why": "السجل بيتقرا من ناس أكتر من اللي محتاجين، والأسرار مبتتكتبش."
          },
          {
            "id": "dev-p-u6-q35",
            "text": "مسار بيبني استعلام بمدخل المستخدم.",
            "options": ["نعمل تنضيف نصي", "نستخدم استعلام بمعاملات", "نقصر المدخل", "نمنع الأرقام"],
            "answer": 1,
            "why": "الاستعلام بمعاملات بيفصل الكود عن البيانات من الأصل."
          },
          {
            "id": "dev-p-u6-q36",
            "text": "متغير بيئة مطلوب ناقص في الإنتاج.",
            "options": [
              "نكمل بقيمة افتراضية سرية",
              "نفشل بسرعة وبرسالة واضحة عند التشغيل",
              "نشتغل ونحاول بعدين",
              "نطلب من المستخدم"
            ],
            "answer": 1,
            "why": "الفشل السريع بيمنع تشغيل بنص إعداد غلط من غير ما حد يعرف."
          },
          {
            "id": "dev-p-u6-q37",
            "text": "ملف فيه قطعتين قويتين بس.",
            "options": ["مرفوض", "مقبول لو كل واحدة بتجاوب سؤال مختلف", "لازم تلاتة", "نضيف تمرين كورس"],
            "answer": 1,
            "why": "العدد مش الهدف، ووضوح الأسئلة هو الهدف."
          },
          {
            "id": "dev-p-u6-q38",
            "text": "القطعة الأضعف في أول الملف.",
            "options": ["ده صح", "الأقوى الأول في الغالب", "الترتيب الزمني دايمًا", "الأقصر الأول"],
            "answer": 1,
            "why": "اللي بيقرا بيقف بعد أول قطعة، فالأقوى بتتقدم."
          },
          {
            "id": "dev-p-u6-q39",
            "text": "سؤال عن تفصيلة في قطعة مش متذكرها.",
            "options": ["نخترع رقم", "نقول مش متذكر وهشوف وأرجع", "نتحول لقطعة تانية", "نطوّل الكلام"],
            "answer": 1,
            "why": "الصدق مع خطوة واضحة بيبني ثقة أكتر من جواب مخترع."
          },
          {
            "id": "dev-p-u6-q40",
            "text": "لينك الشغال واقع قبل المقابلة بيوم.",
            "options": ["نبلغ وقت المقابلة", "نفحص اللينكات قبل العرض ونصلحها", "نشيل اللينك", "نقول إنه شغال"],
            "answer": 1,
            "why": "الفحص قبل العرض جزء من التحضير، واللينك الواقع بيضيع القطعة."
          }
        ]
      }
    }
  ]
};
