// مسارات «من الصفر للاحتراف»: تجميع المستويات وأدوات الحساب.
import { LEVELS, fieldMeta, loadTrack, loadBank, getBank, trackLevels, isLoaded } from './premium/index.js?v=20261210162512';

export { LEVELS, fieldMeta, loadTrack, loadBank, getBank, isLoaded };
export const levelName = (id) => (LEVELS.find((l) => l.id === id) || {}).name || id;

export function trackOf(field) {
    if (!fieldMeta[field]) return null;
    return { field, title: `${fieldMeta[field]}: من الصفر للاحتراف`, levels: trackLevels(field) };
}

export function trackTotals(track) {
    const units = track.levels.reduce((n, l) => n + l.units.length, 0);
    const lessons = track.levels.reduce((n, l) => n + l.units.reduce((k, u) => k + u.lessons.length, 0), 0);
    const questions = track.levels.reduce((n, l) => n + l.units.reduce((k, u) => k + ((u.exam && u.exam.questions) ? u.exam.questions.length : 0), 0), 0);
    return { units, lessons, questions, ready: units > 0 };
}

export function findUnit(track, unitId) {
    for (const level of track.levels) {
        const unit = level.units.find((u) => u.id === unitId);
        if (unit) return { level, unit };
    }
    return null;
}

export const passMarkOf = (unit) => (unit && unit.exam && unit.exam.passMark) || 70;
