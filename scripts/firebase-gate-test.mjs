// اختبار بوابة الدرس المدفوع: بيجهّز حسابين تجريبيين، وبيجرب الخمس حالات على الدالة المنشورة.
// بيتشغل من Cloud Shell (بيستخدم Application Default Credentials بتاعة صاحب المشروع).
import { initializeApp, applicationDefault, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import fs from 'node:fs';
import { firebaseConfig } from '../firebase-config.js';

const FN = 'https://hczivoldoudojeybnnxr.supabase.co/functions/v1/lesson-url';
const LESSON = 'WEB-PREM-L1-U2-01';

// SA_KEY: مسار مفتاح حساب الخدمة. من غيره بنستخدم Application Default Credentials.
const keyPath = process.env.SA_KEY || '';
const credential = keyPath
    ? cert(JSON.parse(fs.readFileSync(keyPath, 'utf8')))
    : applicationDefault();
initializeApp({ projectId: firebaseConfig.projectId, credential });
const auth = getAuth();
const now = Math.floor(Date.now() / 1000);

async function userWith(email, claims) {
    let u;
    try { u = await auth.getUserByEmail(email); } catch (e) { u = await auth.createUser({ email }); }
    await auth.setCustomUserClaims(u.uid, claims || {});
    const ct = await auth.createCustomToken(u.uid);
    const r = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithCustomToken?key=${firebaseConfig.apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: ct, returnSecureToken: true })
    });
    const j = await r.json();
    if (!j.idToken) throw new Error('sign-in failed: ' + JSON.stringify(j).slice(0, 300));
    return { uid: u.uid, idToken: j.idToken };
}

async function call(label, token) {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    const res = await fetch(FN, { method: 'POST', headers, body: JSON.stringify({ lesson: LESSON }) });
    const body = await res.text();
    return { label, status: res.status, body: body.slice(0, 400) };
}

const results = [];
results.push(await call('1_no_token', null));
results.push(await call('2_junk_token', 'not.a.token'));

const plain = await userWith('gate-test-noclaim@golden-union-courses.test', null);
results.push(await call('3_valid_token_no_claim', plain.idToken));

const expired = await userWith('gate-test-paid@golden-union-courses.test', { premium_until: now - 86400 });
results.push(await call('4_valid_token_expired_claim', expired.idToken));

const paid = await userWith('gate-test-paid@golden-union-courses.test', { premium_until: now + 30 * 86400 });
results.push(await call('5_valid_token_paid_claim', paid.idToken));

fs.writeFileSync('/tmp/gate-results.json', JSON.stringify(results, null, 2));
console.log(JSON.stringify(results, null, 2));

const demo = await auth.createCustomToken(paid.uid);
fs.writeFileSync('/tmp/gate-demo-token.txt', demo);
console.log('DEMO_CUSTOM_TOKEN ' + demo);
