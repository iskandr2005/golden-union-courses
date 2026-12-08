import { python } from './python.js';
import { web } from './web.js';
import { mobile } from './mobile.js';
import { systems } from './systems.js';
import { games } from './games.js';
import { databases } from './databases.js';

// محتوى الدروس: كورس id ← مصفوفة دروس كاملة.
export const lessonContent = { 'w-python': python, 'w-web': web, 'w-mobile': mobile, 'w-systems': systems, 'w-games': games, 'w-databases': databases };

// المجالات اللي فيها محتوى كامل جاهز للتدريس.
export const contentReady = Object.keys(lessonContent);
