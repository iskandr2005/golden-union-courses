// لوحة المستخدمين: صفحة منفصلة عن التطبيق.
// الدخول بحساب Firebase بتاع المالك، والقراءة مسموحة في القواعد للتوكن اللي عليه claim الأدمن بس.
import { firebaseConfig } from '../firebase-config.js?v=20261210161254';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.5/';
const msg = document.getElementById('msg');
const loginCard = document.getElementById('loginCard');
const dash = document.getElementById('dash');
const who = document.getElementById('who');
const tbody = document.querySelector('#tbl tbody');
let rows = [];

function say(text, bad) {
    if (!text) { msg.classList.add('hide'); return; }
    msg.textContent = text;
    msg.classList.toggle('bad', !!bad);
    msg.classList.remove('hide');
}

function fmtDate(v) {
    if (!v) return '—';
    const d = v && v.toDate ? v.toDate() : new Date(v);
    if (!d || isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('ar-EG', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

function countProgress(progress) {
    let lessons = 0;
    let passed = 0;
    Object.keys(progress || {}).forEach((field) => {
        const p = progress[field] || {};
        lessons += Object.keys(p.lessons || {}).length;
        passed += Object.keys(p.exams || {}).filter((u) => ((p.exams[u] || {}).best || 0) >= 60).length;
    });
    return { lessons, passed };
}

function render() {
    const now = Date.now();
    let active = 0;
    let lessons = 0;
    let passed = 0;
    tbody.innerHTML = rows.map((r) => {
        const c = countProgress(r.progress);
        lessons += c.lessons;
        passed += c.passed;
        const last = r.lastSeenAt && r.lastSeenAt.toDate ? r.lastSeenAt.toDate() : null;
        if (last && now - last.getTime() < 7 * 864e5) active += 1;
        return `<tr>
          <td class="mono">${r.email || '—'}</td>
          <td>${r.name || '—'}</td>
          <td>${r.field || '—'}</td>
          <td class="mono">${c.lessons}</td>
          <td class="mono">${c.passed}</td>
          <td class="mono">${fmtDate(r.createdAt)}</td>
          <td class="mono">${fmtDate(r.lastSeenAt)}</td>
        </tr>`;
    }).join('') || '<tr><td colspan="7" style="color:#5b6b6a">مفيش حسابات لسه.</td></tr>';
    document.getElementById('nUsers').textContent = String(rows.length);
    document.getElementById('nActive').textContent = String(active);
    document.getElementById('nLessons').textContent = String(lessons);
    document.getElementById('nExams').textContent = String(passed);
}

async function main() {
    const [appMod, authMod, dbMod] = await Promise.all([
        import(`${SDK}firebase-app.js`),
        import(`${SDK}firebase-auth.js`),
        import(`${SDK}firebase-firestore.js`)
    ]);
    const app = appMod.initializeApp(firebaseConfig);
    const auth = authMod.getAuth(app);
    const db = dbMod.getFirestore(app);

    async function loadUsers() {
        say('بنقرا الحسابات…');
        try {
            const snap = await dbMod.getDocs(dbMod.collection(db, 'users'));
            rows = snap.docs.map((d) => Object.assign({ uid: d.id }, d.data()));
            rows.sort((a, b) => String(b.lastSeenAt && b.lastSeenAt.seconds || 0) - String(a.lastSeenAt && a.lastSeenAt.seconds || 0));
            render();
            say(rows.length ? '' : 'مفيش حسابات لسه.');
        } catch (e) {
            say(`مقدرناش نقرا الحسابات: ${(e && e.code) || e}`, true);
        }
    }

    authMod.onAuthStateChanged(auth, async (u) => {
        if (!u) {
            loginCard.classList.remove('hide');
            dash.classList.add('hide');
            who.textContent = '';
            return;
        }
        const token = await authMod.getIdTokenResult(u, true);
        if (!token.claims || token.claims.admin !== true) {
            say('الحساب ده مش حساب مالك. الحسابات العادية متقدرش تفتح اللوحة.', true);
            await authMod.signOut(auth);
            return;
        }
        loginCard.classList.add('hide');
        dash.classList.remove('hide');
        who.textContent = u.email || '';
        await loadUsers();
    });

    document.getElementById('loginForm').addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const f = new FormData(ev.target);
        const btn = document.getElementById('loginBtn');
        btn.disabled = true;
        say('بندخل…');
        try {
            await authMod.signInWithEmailAndPassword(auth, String(f.get('email') || '').trim(), String(f.get('password') || ''));
            say('');
        } catch (e) {
            const code = String((e && e.code) || e);
            say(code.indexOf('invalid-credential') >= 0 || code.indexOf('wrong-password') >= 0 ? 'البريد أو كلمة السر غلط.' : `مشكلة في الدخول: ${code}`, true);
        } finally {
            btn.disabled = false;
        }
    });

    document.getElementById('reloadBtn').addEventListener('click', loadUsers);
    document.getElementById('outBtn').addEventListener('click', () => authMod.signOut(auth));
    document.getElementById('csvBtn').addEventListener('click', () => {
        const head = ['email', 'name', 'field', 'lessons', 'exams', 'createdAt', 'lastSeenAt'];
        const lines = [head.join(',')].concat(rows.map((r) => {
            const c = countProgress(r.progress);
            return [r.email || '', r.name || '', r.field || '', c.lessons, c.passed, fmtDate(r.createdAt), fmtDate(r.lastSeenAt)]
                .map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',');
        }));
        const blob = new Blob([`\ufeff${lines.join('\n')}`], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `golden-union-users-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(a.href);
    });
}

main().catch((e) => say(`الصفحة محتاجة نت عشان تحمّل مكتبة Firebase: ${(e && e.message) || e}`, true));
