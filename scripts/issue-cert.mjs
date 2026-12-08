#!/usr/bin/env node
// إصدار شهادة: بيضيف سطر للسجل بسلسلة hash سليمة.
// الاستخدام:
//   node scripts/issue-cert.mjs --name "اسم صاحب الشهادة" --field cyber --level advanced --date 2026-12-08
//   node scripts/issue-cert.mjs --revoke GU-CERT-XXXX-XXXX-XXXX --date 2026-12-09
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash, randomInt } from 'node:crypto';

const args = process.argv.slice(2);
const get = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const path = new URL('../certs/registry.json', import.meta.url);
const reg = JSON.parse(readFileSync(path, 'utf8'));
const entries = reg.entries || [];
const ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const sha = (t) => createHash('sha256').update(t).digest('hex');
const payload = (e) => [e.code, e.name, e.field, e.level, e.issued].join('|');
const lastHash = entries.length ? entries[entries.length - 1].hash : '0'.repeat(64);

const revoke = get('revoke', null);
if (revoke) {
    const code = String(revoke).toUpperCase().replace(/[^A-Z0-9]/g, '');
    const e = entries.find((x) => x.code === code);
    if (!e) { console.error('مفيش شهادة بالكود ده'); process.exit(1); }
    e.status = 'revoked';
    e.revoked = get('date', new Date().toISOString().slice(0, 10));
    writeFileSync(path, JSON.stringify(reg, null, 2) + '\n');
    console.log('revoked', e.code);
    process.exit(0);
}

const name = get('name');
const field = get('field');
const level = get('level');
const issued = get('date', new Date().toISOString().slice(0, 10));
if (!name || !field || !level) { console.error('محتاج --name و --field و --level'); process.exit(1); }

let code = '';
do { code = Array.from({ length: 12 }, () => ALPHA[randomInt(ALPHA.length)]).join(''); }
while (entries.some((e) => e.code === code));

const entry = { code, name, field, level, issued, status: 'valid', prev: lastHash };
entry.hash = sha(`${lastHash}|${payload(entry)}`);
entries.push(entry);
reg.entries = entries;
writeFileSync(path, JSON.stringify(reg, null, 2) + '\n');
console.log(`issued ${code}  (${entries.length} total)`);
console.log(`verify: ${reg.canonical}#/verify`);
