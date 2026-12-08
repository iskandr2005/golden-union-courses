// التحقق من الشهادات.
// السجل بيتم في ملف واحد في الريبو (certs/registry.json) وبيتضاف له سطر واحد لكل شهادة.
// كل سطر فيه hash مربوط بالسطر اللي قبله، فأي تعديل أو حذف أو إدخال بيكسر السلسلة وبيبان على صفحة التحقق.
// السجل نفسه محفوظ في تاريخ git على GitHub، فالتعديل عليه بيتسجل ومش بيختفي.

const REGISTRY = './certs/registry.json';

export const normCode = (raw) => String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^GUCERT/, '');

export function codeLabel(code) {
    const c = normCode(code);
    return c.length === 12 ? `GU-CERT-${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8, 12)}` : String(code || '');
}

async function sha256hex(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const entryPayload = (e) => [e.code, e.name, e.field, e.level, e.issued].join('|');

export async function chainHash(prev, e) {
    return sha256hex(`${prev}|${entryPayload(e)}`);
}

export async function loadRegistry() {
    const res = await fetch(`${REGISTRY}?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('registry ' + res.status);
    return res.json();
}

// بيرجّع { ok, reason, entry, index, tampered }
export async function verifyCode(rawCode) {
    const code = normCode(rawCode);
    let reg;
    try {
        reg = await loadRegistry();
    } catch (e) {
        return { ok: false, reason: 'net' };
    }
    const entries = reg.entries || [];
    let prev = '0'.repeat(64);
    let tampered = false;
    for (let i = 0; i < entries.length; i += 1) {
        const e = entries[i];
        const expect = await chainHash(prev, e);
        if (expect !== e.hash || (i > 0 && e.prev !== prev)) { tampered = true; break; }
        prev = e.hash;
    }
    if (tampered) return { ok: false, reason: 'tampered' };
    const index = entries.findIndex((e) => normCode(e.code) === code);
    if (index < 0) return { ok: false, reason: 'missing' };
    const entry = entries[index];
    if (entry.status === 'revoked') return { ok: false, reason: 'revoked', entry };
    return { ok: true, entry, index, registry: reg };
}
