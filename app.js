import { courses, sections, stagesOf } from './catalog.js';
import { labs, labById, renderLab, initLab } from './labs.js';

// روابط وجهات الاتصال: عدّل هنا بس.
const siteLinks = {
    youtube: 'https://www.youtube.com/@GoldenUnionGroup',
    facebook: 'https://www.facebook.com/Hany.iskandr.official',
    phone: '01133149420',
    phoneHref: 'tel:+201133149420',
    whatsapp: [
        { label: '01133149420', href: 'https://wa.me/201133149420' },
        { label: '01110556800', href: 'https://wa.me/20110556800' }
    ]
};

const app = document.getElementById('app');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bySection = (id) => courses.filter((c) => c.section === id);
const sectionTitle = (id) => (sections.find((s) => s.id === id) || {}).title || '';
const freeOf = (course) => course.lessons.filter((l) => l.free);
const courseById = (id) => courses.find((c) => c.id === id);

// كتب المجال: بيتضاف كتاب لما يبقى موجود فعلاً، وبيظهر لوحده في صفحة المجال.
const books = {
    // dev: [{ title: 'اسم الكتاب', file: 'https://.../book.pdf' }],
};

// صيغة العدد بالعربي: 3-10 جمع، و11 وفوق مفرد.
function count(n, forms) {
    if (n === 1) return forms.one;
    if (n === 2) return forms.two;
    const mod = n % 100;
    if (mod >= 3 && mod <= 10) return `${n} ${forms.few}`;
    return `${n} ${forms.many}`;
}
const COURSE_WORD = { one: 'كورس واحد', two: 'كورسين', few: 'كورسات', many: 'كورس' };
const FIELD_WORD = { one: 'مجال واحد', two: 'مجالين', few: 'مجالات', many: 'مجال' };
const LESSON_WORD = { one: 'درس واحد', two: 'درسين', few: 'دروس', many: 'درس' };

function home() {
  return `
  <section class="head">
    <h1>كورسات Golden Union</h1>
    <p class="fact">${count(courses.length, COURSE_WORD)} في ${count(sections.length, FIELD_WORD)}</p>
    <p class="intro">كل كورسات الشركة في مكان واحد: من البرمجة والأمن السيبراني للغات والمواد الدراسية، ومن الصفر للاحتراف. أول درس في كل كورس مجاني.</p>
  </section>
  <section class="block">
    <h2>المجالات</h2>
    <div class="grid">
      ${sections.map((s) => {
        const list = bySection(s.id);
        return `<a class="card" href="#/s/${s.id}">
          <span class="card-head"><span class="card-title">${esc(s.title)}</span><span class="card-count">${count(list.length, COURSE_WORD)}</span></span>
          <span class="card-blurb">${esc(s.blurb)}</span>
          <span class="card-names">${list.map((c) => esc(c.title)).join(' · ')}</span>
        </a>`;
      }).join('')}
    </div>
  </section>
  <section class="block">
    <h2>المعامل</h2>
    <ul class="bullets">${labs.map((l) => `<li><a class="inline" href="#/lab/${l.id}">${esc(l.title)}</a> · ${esc(l.summary)}</li>`).join('')}</ul>

    <h2>إزاي بيشتغل</h2>
    <ol class="steps">
      <li>تختار المجال، وبعده الكورس اللي يناسبك.</li>
      <li>تفتح الدرس المجاني وتشوف الأسلوب والمحتوى قبل أي دفع.</li>
      <li>لو عايز تكمل، تبعت طلب اشتراك وبنفتحلك باقي دروس الكورس.</li>
    </ol>
    <p class="note">أول درس في كل كورس مفتوح بالكامل من غير اشتراك، عشان تجرّب قبل ما تقرر.</p>
  </section>
  <section class="block">
    <h2>المطوّر</h2>
    <p class="para">التطبيق ده من تطوير <a class="inline" href="#/developer">هاني إسكندر</a>، مؤسس الشركة.</p>
  </section>
  <p class="closing">النسخة الأولى، والكورسات والدروس بتتضاف أول بأول.</p>`;
}

function sectionPage(id) {
  const section = sections.find((s) => s.id === id);
  if (!section) return notFound();
  const list = bySection(id);
  return `
  <section class="head">
    <h1>${esc(section.title)}</h1>
    <p class="fact">${count(list.length, COURSE_WORD)}</p>
    <p class="intro">${esc(section.blurb)}</p>
  </section>
  <section class="block">
    <h2>الكورسات</h2>
    <div class="list">
      ${list.map((c) => `<a class="course" href="#/c/${c.id}">
        <span class="course-title">${esc(c.title)}</span>
        <span class="course-meta"><span class="tag">${esc(c.level)}</span><span>${count(c.lessons.length, LESSON_WORD)}</span><span class="tag free">درس مجاني</span></span>
        <span class="course-summary">${esc(c.summary)}</span>
      </a>`).join('')}
    </div>
  </section>
  ${labs.filter((l) => l.section === id).map((l) => `<a class="lab-entry" href="#/lab/${l.id}"><strong>${esc(l.title)}</strong><span>${esc(l.summary)}</span></a>`).join('')}
  ${(books[id] || []).length ? `<h2>كتب المجال</h2><ul class="bullets">${books[id].map((b) => `<li><a class="inline" href="${b.file}" target="_blank" rel="noopener">${esc(b.title)}</a> · PDF</li>`).join('')}</ul>` : ''}
  <a class="back" href="#/">كل المجالات</a>`;
}

function coursePage(id) {
  const course = courseById(id);
  if (!course) return notFound();
  const free = freeOf(course);
  return `
  <section class="head">
    <h1>${esc(course.title)}</h1>
    <p class="fact">${count(course.lessons.length, LESSON_WORD)}</p>
    <p class="intro">${esc(course.summary)}</p>
  </section>
  <section class="block">
    <h2>التفاصيل</h2>
    <dl class="facts">
      <div><dt>المجال</dt><dd>${esc(sectionTitle(course.section))}</dd></div>
      <div><dt>المستوى</dt><dd>${esc(course.level)}</dd></div>
      <div><dt>الدروس المجانية</dt><dd>${free.length} من ${course.lessons.length}</dd></div>
      <div><dt>اللغة</dt><dd>عربي</dd></div>
    </dl>
  </section>
  <section class="block">
    <h2>هتتعلم إيه</h2>
    <ul class="bullets">${course.learn.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
  </section>
  <section class="block">
    <h2>خطة الكورس</h2>
    ${stagesOf(course).map((stage) => `
      <div class="stage">
        <p class="stage-label">${esc(stage)}</p>
        <ul class="lessons">
          ${course.lessons.map((l, i) => l.stage !== stage ? '' : (l.free
            ? `<li><a class="lesson" href="#/c/${course.id}/l/${i}"><span class="num">${i + 1}</span><span class="ltitle">${esc(l.title)}</span><span class="tag free">مجاني</span></a></li>`
            : `<li><div class="lesson locked"><span class="num">${i + 1}</span><span class="ltitle">${esc(l.title)}</span><span class="tag">بالاشتراك</span></div></li>`)).join('')}
        </ul>
      </div>`).join('')}
    ${free.length ? `<p class="note">الدرس الأول مفتوح بالكامل. باقي الدروس بتفتح بعد الاشتراك في الكورس.</p>` : ''}
  </section>
  <section class="block">
    <h2>الخطوة الجاية</h2>
    <div class="actions">
      ${free.length ? `<a class="btn primary" href="#/c/${course.id}/l/${course.lessons.indexOf(free[0])}">افتح الدرس المجاني</a>` : ''}
      <a class="btn" href="#/subscribe">الاشتراك في الكورس</a>
    </div>
  </section>
  <a class="back" href="#/s/${course.section}">كل كورسات ${esc(sectionTitle(course.section))}</a>`;
}

function lessonPage(courseId, index) {
  const course = courseById(courseId);
  if (!course) return notFound();
  const lesson = course.lessons[index];
  if (!lesson || !lesson.free) return notFound();
  const t = lesson.teaser || { intro: '', points: [], note: '' };
  return `
  <section class="head">
    <h1>${esc(lesson.title)}</h1>
    <p class="fact">درس ${index + 1} من ${course.lessons.length} · مجاني</p>
    ${t.intro ? `<p class="intro">${esc(t.intro)}</p>` : ''}
  </section>
  <section class="block">
    <h2>هتتعلم في الدرس ده</h2>
    <ul class="bullets">${t.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
  </section>
  <section class="block">
    <h2>قبل ما تكمل</h2>
    <p class="note">${t.note ? esc(t.note) + ' ' : ''}باقي دروس كورس ${esc(course.title)} بتفتح بعد الاشتراك، وبيوصلك المحتوى الكامل بعد تأكيد الدفع.</p>
  </section>
  <section class="block">
    <h2>الخطوة الجاية</h2>
    <div class="actions">
      <a class="btn primary" href="#/subscribe">اشترك وافتح الكورس كله</a>
      <a class="btn" href="#/c/${course.id}">ارجع للكورس</a>
    </div>
  </section>
  <a class="back" href="#/c/${course.id}">${esc(course.title)}</a>`;
}

function developerPage() {
  const whatsapp = siteLinks.whatsapp.length
    ? `<p class="para">واتساب: ${siteLinks.whatsapp.map((w) => `<a class="inline" href="${w.href}"><bdi>${esc(w.label)}</bdi></a>`).join(' · ')}</p>`
    : '';
  const phone = siteLinks.phone
    ? `<p class="para">تليفون: <a class="inline" href="${siteLinks.phoneHref}"><bdi>${esc(siteLinks.phone)}</bdi></a></p>`
    : '';
  return `
  <section class="head">
    <h1>المهندس هاني وليد اسكندر</h1>
    <p class="fact">مطوّر التطبيق</p>
    <p class="intro">مؤسس Golden Union Group، ومدرّب الكورسات اللي في التطبيق.</p>
  </section>
  <section class="block">
    <h2>البيانات</h2>
    <dl class="facts">
      <div><dt>الاسم</dt><dd>هاني وليد اسكندر</dd></div>
      <div><dt>الدور</dt><dd>مؤسس Golden Union Group</dd></div>
      <div><dt>المجال</dt><dd>البرمجة والأمن السيبراني</dd></div>
      <div><dt>الإشراف</dt><dd>إنتاج كورسات الشركة</dd></div>
    </dl>
    <p class="para">الاسم بالإنجليزي: <bdi>Hany Walid Eskandar</bdi></p>
  </section>
  <section class="block">
    <h2>عن المطوّر</h2>
    <p class="para">هاني وليد اسكندر هو مؤسس Golden Union Group، شركة برمجيات وأمن سيبراني. اسمه موجود على الكورسات كمدرّب، وهو اللي بيشرف على إنتاج المحتوى اللي بيتنشر في التطبيق.</p>
    <p class="para">التطبيق ده اتطوّر عشان كل كورسات الشركة تبقى في مكان واحد يفتح من الموبايل، وكل كورس فيه درس مجاني يتجرّب قبل الاشتراك.</p>
  </section>
  <section class="block">
    <h2>المجالات اللي بيشرف عليها</h2>
    <ul class="bullets">${sections.map((s) => `<li>${esc(s.title)}: ${count(bySection(s.id).length, COURSE_WORD)}</li>`).join('')}</ul>
  </section>
  <section class="block">
    <h2>التواصل</h2>
    ${phone}
    ${whatsapp}
    <div class="actions">
      <a class="btn primary" href="${siteLinks.youtube}" target="_blank" rel="noopener">قناة اليوتيوب</a>
      ${siteLinks.facebook ? `<a class="btn" href="${siteLinks.facebook}" target="_blank" rel="noopener">صفحة الفيسبوك</a>` : ''}
      <a class="btn" href="#/subscribe">الاشتراك والتواصل</a>
    </div>
  </section>`;
}

function subscribePage() {
  return `
  <section class="head">
    <h1>الاشتراك في الكورسات</h1>
    <p class="intro">الاشتراك بيتم بطلب من فريق الشركة، وبنفتحلك الكورس بعد تأكيد الدفع.</p>
  </section>
  <section class="block">
    <h2>الخطوات</h2>
    <ol class="steps">
      <li>اختار الكورس من الكتالوج، وافتح الدرس المجاني الأول.</li>
      <li>ابعت طلب الاشتراك لفريق الشركة واكتب اسم الكورس اللي عايزه.</li>
      <li>هتعرف سعر الكورس وطريقة الدفع من الفريق قبل ما تدفع أي حاجة.</li>
      <li>بعد تأكيد الدفع بنفتحلك باقي دروس الكورس كاملة.</li>
    </ol>
  </section>
  <section class="block">
    <h2>التواصل</h2>
    <p class="note">طرق التواصل الرسمية للشركة هتتضاف في المكان ده.</p>
    <div class="actions"><a class="btn" href="#/">ارجع للكتالوج</a></div>
  </section>
  <section class="block">
    <h2>ملاحظة</h2>
    <p class="note">الدروس الكاملة والمواد مش بتتسلّم غير بعد تأكيد التحويل.</p>
  </section>`;
}

function notFound() {
  return `<section class="head"><h1>الصفحة مش موجودة</h1><p class="intro">الرابط ده مش موجود في التطبيق.</p></section>
  <a class="back" href="#/">ارجع للكتالوج</a>`;
}

function render() {
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  let html;
  let tab = 'home';
  if (parts.length === 0) {
    html = home();
  } else if (parts[0] === 'developer') {
    html = developerPage(); tab = 'developer';
  } else if (parts[0] === 'subscribe') {
    html = subscribePage(); tab = 'subscribe';
  } else if (parts[0] === 'lab' && parts[1]) {
    const lab = labById(parts[1]);
    html = lab ? renderLab(lab.id) : notFound();
  } else if (parts[0] === 's' && parts[1]) {
    html = sectionPage(parts[1]);
  } else if (parts[0] === 'c' && parts[1] && parts[2] === 'l' && parts[3] !== undefined) {
    html = lessonPage(parts[1], Number(parts[3]));
  } else if (parts[0] === 'c' && parts[1]) {
    html = coursePage(parts[1]);
  } else {
    html = notFound();
  }
  app.innerHTML = html;
  document.querySelectorAll('.tabbar a').forEach((a) => {
    const on = a.dataset.tab === tab;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  if (parts[0] === 'lab' && parts[1] && labById(parts[1])) initLab(parts[1]);
  document.title = (app.querySelector('h1') || {}).textContent || 'كورسات Golden Union';
}

window.addEventListener('hashchange', render);
render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
