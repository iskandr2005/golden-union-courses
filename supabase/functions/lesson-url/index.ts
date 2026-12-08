// درس مدفوع: بيتأكد من توكن Firebase، وبيتطلب claim اسمه premium_until لسه ما انتهاش،
// وبعدين بيرجّع رابط موقّع قصير العمر لملف واحد في البكت الخاص. مفيش مفتاح بيوصل للمتصفح.
const FIREBASE_PROJECT = 'golden-union-courses';
const JWKS_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const BUCKET = 'course-media';
const SIGNED_SECONDS = 600;
const ORIGIN = 'https://iskandr2005.github.io';
// مفتاح الويب العام للتطبيق: بيتستخدم لقراءة ملف المستخدم بقواعد Firestore نفسها،
// بتوكن المستخدم نفسه. مفيش مفتاح سيرفر هنا.
const FIREBASE_API_KEY = 'AIzaSyAVuoEjaMTH_IwyTqVIMPW3h-JlB4saQp4';

// مفتاح الدرس في التطبيق -> مسار الملف في البكت. اللي مش هنا بيترفض.
const LESSONS: Record<string, string> = {
  'WEB-PREM-L1-U2-01': 'WEB-PREM-L1-U2-01.mp4'
};

const cors: Record<string, string> = {
  'Access-Control-Allow-Origin': ORIGIN,
  'Access-Control-Allow-Headers': 'authorization, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Vary': 'Origin'
};

const reply = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } });

const b64url = (s: string) => {
  const pad = s.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(pad + '='.repeat((4 - (pad.length % 4)) % 4));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};

let jwksCache: { at: number; keys: any[] } = { at: 0, keys: [] };

async function publicKeys() {
  if (Date.now() - jwksCache.at < 3_600_000 && jwksCache.keys.length) return jwksCache.keys;
  const res = await fetch(JWKS_URL);
  if (!res.ok) throw new Error('jwks_unavailable');
  const body = await res.json();
  jwksCache = { at: Date.now(), keys: body.keys || [] };
  return jwksCache.keys;
}

type Checked = { ok: true; claims: Record<string, any> } | { ok: false; status: number; error: string };

async function verifyFirebaseToken(token: string): Promise<Checked> {
  const parts = token.split('.');
  if (parts.length !== 3) return { ok: false, status: 401, error: 'malformed_token' };
  const [rawHeader, rawPayload, rawSig] = parts;
  let header: any, payload: any;
  try {
    header = JSON.parse(new TextDecoder().decode(b64url(rawHeader)));
    payload = JSON.parse(new TextDecoder().decode(b64url(rawPayload)));
  } catch {
    return { ok: false, status: 401, error: 'malformed_token' };
  }
  if (header.alg !== 'RS256') return { ok: false, status: 401, error: 'bad_alg' };
  const keys = await publicKeys();
  const jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) return { ok: false, status: 401, error: 'unknown_key' };
  const key = await crypto.subtle.importKey(
    'jwk',
    { kty: jwk.kty, n: jwk.n, e: jwk.e, alg: 'RS256', ext: true },
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
  );
  const valid = await crypto.subtle.verify(
    'RSASSA-PKCS1-v1_5',
    key,
    b64url(rawSig),
    new TextEncoder().encode(`${rawHeader}.${rawPayload}`)
  );
  if (!valid) return { ok: false, status: 401, error: 'bad_signature' };

  const now = Math.floor(Date.now() / 1000);
  if (payload.aud !== FIREBASE_PROJECT) return { ok: false, status: 401, error: 'wrong_audience' };
  if (payload.iss !== `https://securetoken.google.com/${FIREBASE_PROJECT}`) return { ok: false, status: 401, error: 'wrong_issuer' };
  if (!payload.sub) return { ok: false, status: 401, error: 'no_subject' };
  if (typeof payload.exp !== 'number' || payload.exp <= now) return { ok: false, status: 401, error: 'token_expired' };
  if (typeof payload.iat !== 'number' || payload.iat > now + 60) return { ok: false, status: 401, error: 'bad_iat' };
  return { ok: true, claims: payload };
}

// البلد على الحساب: نفس شرط البوابة. القراءة بتتم بتوكن المستخدم، فقواعد Firestore
// هي اللي بتحميها، ومفيش صلاحية زيادة هنا.
async function accountCountry(uid: string, idToken: string): Promise<string | null> {
  const url = `https://firestore.googleapis.com/v1/projects/${FIREBASE_PROJECT}/databases/(default)/documents/users/${encodeURIComponent(uid)}?key=${FIREBASE_API_KEY}`;
  const res = await fetch(url, { headers: { Authorization: `Bearer ${idToken}` } });
  if (!res.ok) return null;
  const body = await res.json();
  const field = body?.fields?.country;
  const value = typeof field?.stringValue === 'string' ? field.stringValue : '';
  return value || null;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return reply(405, { error: 'method_not_allowed' });

  const auth = req.headers.get('authorization') || '';
  const token = auth.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : '';
  if (!token) return reply(401, { error: 'no_token', message: 'Sign in first.' });

  let checked: Checked;
  try {
    checked = await verifyFirebaseToken(token);
  } catch (e) {
    return reply(503, { error: 'verifier_unavailable' });
  }
  if (!checked.ok) return reply(checked.status, { error: checked.error });

  const now = Math.floor(Date.now() / 1000);
  const until = checked.claims.premium_until;
  if (typeof until !== 'number') return reply(403, { error: 'no_premium', message: 'This account has no active subscription.' });
  if (until <= now) {
    return reply(403, { error: 'premium_expired', message: 'The subscription on this account has ended.', premium_until: until });
  }

  const country = await accountCountry(String(checked.claims.sub), token).catch(() => null);
  if (!country) {
    return reply(403, { error: 'no_country', message: 'Choose your country in the app first.' });
  }

  let lessonKey = '';
  try {
    const body = await req.json();
    lessonKey = String(body?.lesson || '');
  } catch {
    return reply(400, { error: 'bad_request' });
  }
  const objectPath = LESSONS[lessonKey];
  if (!objectPath) return reply(404, { error: 'unknown_lesson' });

  const base = Deno.env.get('SUPABASE_URL') || '';
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
  const signRes = await fetch(`${base}/storage/v1/object/sign/${BUCKET}/${objectPath}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ expiresIn: SIGNED_SECONDS })
  });
  if (!signRes.ok) return reply(502, { error: 'sign_failed' });
  const signed = await signRes.json();
  return reply(200, {
    lesson: lessonKey,
    url: `${base}/storage/v1${signed.signedURL}`,
    expires_in: SIGNED_SECONDS,
    premium_until: until
  });
});
