import { python } from './python.js?v=20261211144525';
import { web } from './web.js?v=20261211144525';
import { mobile } from './mobile.js?v=20261211144525';
import { systems } from './systems.js?v=20261211144525';
import { games } from './games.js?v=20261211144525';
import { databases } from './databases.js?v=20261211144525';

// محتوى الدروس: كورس id ← مصفوفة دروس كاملة.
export const lessonContent = { 'w-python': python, 'w-web': web, 'w-mobile': mobile, 'w-systems': systems, 'w-games': games, 'w-databases': databases };

// المجالات اللي فيها محتوى كامل جاهز للتدريس.
export const contentReady = Object.keys(lessonContent);
