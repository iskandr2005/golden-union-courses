// مسارات «من الصفر للاحتراف»: ملف لكل مجال. الوحدات بتتضاف لما المحتوى يوصل.
import { track as dev } from './dev.js';
import { track as cyber } from './cyber.js';
import { track as net } from './net.js';
import { track as data } from './data.js';
import { track as design } from './design.js';
import { track as marketing } from './marketing.js';
import { track as ecommerce } from './ecommerce.js';
import { track as office } from './office.js';
import { track as business } from './business.js';
import { track as biz } from './biz.js';
import { track as finance } from './finance.js';
import { track as media } from './media.js';
import { track as lang } from './lang.js';
import { track as law } from './law.js';
import { track as academic } from './academic.js';

export const premiumTracks = {
    'dev': dev,
    'cyber': cyber,
    'net': net,
    'data': data,
    'design': design,
    'marketing': marketing,
    'ecommerce': ecommerce,
    'office': office,
    'business': business,
    'biz': biz,
    'finance': finance,
    'media': media,
    'lang': lang,
    'law': law,
    'academic': academic
};

export const trackOf = (field) => premiumTracks[field] || null;
