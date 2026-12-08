// مسارات «من الصفر للاحتراف»: تعريف المستويات وأدوات الحساب.
import { premiumTracks, trackOf } from './premium/index.js';

export const LEVEL_ORDER = ['beginner', 'intermediate', 'advanced', 'pro'];
export const levelName = (id) => ({ beginner: 'مبتدئ', intermediate: 'متوسط', advanced: 'متقدم', pro: 'احتراف' }[id] || id);

export { premiumTracks, trackOf };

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
