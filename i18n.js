// ---------- اللغات ----------
// الواجهة بأربع لغات: عربي (RTL)، إنجليزي، فرنسي، إيطالي (LTR).
// نصوص الدروس نفسها عربي في ملفات المحتوى، وبتتحوّل لوحدها لما الترجمة توصل.
// أي مفتاح ناقص في لغة بيرجع للعربي، فمفيش شاشة فاضية أبدًا.

export const LANGS = [
    { code: 'ar', name: 'العربية', dir: 'rtl' },
    { code: 'en', name: 'English', dir: 'ltr' },
    { code: 'fr', name: 'Français', dir: 'ltr' },
    { code: 'it', name: 'Italiano', dir: 'ltr' }
];

const LANG_KEY = 'gu.lang';
const CODES = LANGS.map((l) => l.code);

export function lang() {
    let code = 'ar';
    try { code = localStorage.getItem(LANG_KEY) || 'ar'; } catch (e) { code = 'ar'; }
    return CODES.indexOf(code) >= 0 ? code : 'ar';
}

export const dirOf = (code) => (code === 'ar' ? 'rtl' : 'ltr');

// القاموس: المفتاح واحد، والقيمة في كل لغة.
const DICT = {
    ar: {
        'app.title': 'كورسات Golden Union',
        'app.brandSub': 'أكاديمية الكورسات',
        'nav.aria': 'صفحات التطبيق',
        'tab.home': 'الكورسات',
        'tab.tracks': 'المسارات',
        'tab.store': 'الكتب',
        'tab.subscribe': 'الاشتراك',
        'tab.developer': 'المطوّر',
        'header.countryAria': 'البلد والعملة',
        'lang.label': 'اللغة',
        'common.back': 'رجوع',
        'common.cancel': 'إلغاء',
        'common.retry': 'حاول تاني',
        'common.loading': 'ثانية واحدة…',
        'account.aria': 'الحساب',
        'account.title': 'الحساب',
        'account.lead': 'تقدمك محفوظ على الجهاز ده. الحساب بيخلي نفس التقدم يتبعك على أي جهاز تاني، ومن غير حساب التطبيق شغال زي ما هو.',
        'account.signup': 'إنشاء حساب',
        'account.signin': 'تسجيل الدخول',
        'account.name': 'الاسم (اختياري)',
        'account.email': 'البريد الإلكتروني',
        'account.password': 'كلمة السر',
        'account.forgot': 'نسيت كلمة السر؟',
        'account.doSignup': 'إنشاء الحساب',
        'account.doSignin': 'دخول',
        'account.signedInAs': 'مسجّل باسم',
        'account.verified': 'الإيميل متأكد',
        'account.notVerified': 'الإيميل لسه متأكدش',
        'account.resend': 'ابعت التأكيد تاني',
        'account.sync': 'زامن التقدم الآن',
        'account.signout': 'خروج',
        'account.progress': 'التقدم',
        'account.lessons': 'درس خلصته',
        'account.exams': 'امتحان',
        'account.synced': 'التقدم متزامن على حسابك.',
        'account.pending': 'فيه تقدم مستني المزامنة أول ما النت يرجع.',
        'account.pendingShort': 'فيه تقدم لسه متزامنش',
        'account.sentReset': 'بعتنا رابط استعادة كلمة السر على إيميلك.',
        'account.sentVerify': 'بعتنا إيميل التأكيد.',
        'account.offline': 'مش قادرين نوصل للسيرفر دلوقتي. تقدمك محفوظ هنا وهنزامنه بعدين.',
        'account.welcome': 'تم إنشاء الحساب. تقدمك اللي على الجهاز اتنقل معاك.',
        'auth.emailInUse': 'الإيميل ده عليه حساب بالفعل. جرّب تسجيل الدخول.',
        'auth.invalidEmail': 'الإيميل مش صحيح.',
        'auth.weakPassword': 'كلمة السر ضعيفة: 6 حروف على الأقل.',
        'auth.wrongPassword': 'الإيميل أو كلمة السر غلط.',
        'auth.noUser': 'مفيش حساب بالإيميل ده.',
        'auth.tooMany': 'محاولات كتير. استنى شوية وجرّب تاني.',
        'auth.offline': 'النت واقف. جرّب تاني لما يرجع.',
        'auth.missing': 'اكتب الإيميل وكلمة السر.',
        'auth.generic': 'حصلت مشكلة. جرّب تاني.',
        'home.inLibrary': 'في المكتبة',
        'home.intro': 'كل كورسات الشركة في مكان واحد: حلقات فيديو مرتبة بالشابتر والتوقيت، من البرمجة والأمن السيبراني للتصميم والتسويق. أول حلقة في كل كورس مجانية، والباقي بيفتح بالاشتراك.',
        'home.startH': 'ابدأ من هنا',
        'home.startP': '{courses} جاهزة بالكامل: {episodes} و{chapters}، كل حلقة بموضوعها وشابتراتها وتوقيتاتها. أول حلقة في كل كورس مفتوحة من غير اشتراك.',
        'home.startDev': 'ابدأ مجال البرمجة',
        'home.startBooks': 'مكتبة الكتب',
        'home.tracksH': 'المسارين',
        'home.fullTrack': 'المسار الكامل',
        'home.paid': 'مدفوع',
        'home.fullTrackBlurb': 'من الصفر للاحتراف: مستويات ووحدات ودروس وامتحان في آخر كل وحدة، وشهادة بكود تحقق.',
        'home.freeTrack': 'المسار المجاني',
        'home.freeBlurb': 'الحلقات الأساسية، مفتوحة للكل، نفس اللي بينزل على يوتيوب.',
        'home.fieldsH': 'المجالات',
        'home.readyCount': '{episodes} جاهزة',
        'home.writtenTag': 'كورسات مكتوبة كاملة',
        'home.fieldsNote': 'مجالات {fields} بتتضاف بعد ما حلقاتها تخلص.',
        'home.subH': 'الاشتراك',
        'home.labsH': 'المعامل',
        'home.labsNote': 'المعامل مفتوحة للجميع دلوقتي: تمارين بتتحل في المتصفح من غير أي تنفيذ على جهازك.',
        'home.howH': 'إزاي بيشتغل',
        'home.how1': 'تختار المجال، وبعده الكورس اللي يناسبك.',
        'home.how2': 'تفتح الحلقة المجانية وتشوف الأسلوب والمحتوى قبل أي دفع.',
        'home.how3': 'تشترك في باقة، وتفعّل الاشتراك بكود بيوصلك من الفريق.',
        'home.how4': 'كل حلقات المجال بتفتح عندك على الجهاز.',
        'home.devH': 'المطوّر',
        'home.devBefore': 'التطبيق ده من تطوير',
        'home.devAfter': '، مؤسس الشركة.',
    },
    en: {
        'app.title': 'Golden Union Courses',
        'app.brandSub': 'Courses Academy',
        'nav.aria': 'App pages',
        'tab.home': 'Courses',
        'tab.tracks': 'Tracks',
        'tab.store': 'Books',
        'tab.subscribe': 'Subscription',
        'tab.developer': 'Developer',
        'header.countryAria': 'Country and currency',
        'lang.label': 'Language',
        'common.back': 'Back',
        'common.cancel': 'Cancel',
        'common.retry': 'Try again',
        'common.loading': 'One moment…',
        'account.aria': 'Account',
        'account.title': 'Account',
        'account.lead': 'Your progress is saved on this device. An account makes the same progress follow you to any other device; without one the app works exactly as it does now.',
        'account.signup': 'Create account',
        'account.signin': 'Sign in',
        'account.name': 'Name (optional)',
        'account.email': 'Email',
        'account.password': 'Password',
        'account.forgot': 'Forgot your password?',
        'account.doSignup': 'Create the account',
        'account.doSignin': 'Sign in',
        'account.signedInAs': 'Signed in as',
        'account.verified': 'Email confirmed',
        'account.notVerified': 'Email not confirmed yet',
        'account.resend': 'Resend the confirmation',
        'account.sync': 'Sync progress now',
        'account.signout': 'Sign out',
        'account.progress': 'Progress',
        'account.lessons': 'lessons done',
        'account.exams': 'exams',
        'account.synced': 'Progress is synced to your account.',
        'account.pending': 'Some progress is waiting to sync as soon as you are online.',
        'account.pendingShort': 'Progress not synced yet',
        'account.sentReset': 'We sent a password reset link to your email.',
        'account.sentVerify': 'We sent the confirmation email.',
        'account.offline': 'We cannot reach the server right now. Your progress is saved here and will sync later.',
        'account.welcome': 'Account created. The progress on this device came with you.',
        'auth.emailInUse': 'That email already has an account. Try signing in.',
        'auth.invalidEmail': 'That email is not valid.',
        'auth.weakPassword': 'Password too weak: 6 characters minimum.',
        'auth.wrongPassword': 'Wrong email or password.',
        'auth.noUser': 'No account with that email.',
        'auth.tooMany': 'Too many attempts. Wait a moment and try again.',
        'auth.offline': 'You are offline. Try again when the connection is back.',
        'auth.missing': 'Enter your email and password.',
        'auth.generic': 'Something went wrong. Try again.',
        'home.inLibrary': 'in the library',
        'home.intro': 'Every Golden Union course in one place: video episodes ordered by chapter and timestamp, from programming and cybersecurity to design and marketing. The first episode of every course is free, and the rest opens with a subscription.',
        'home.startH': 'Start here',
        'home.startP': '{courses} are complete: {episodes} and {chapters}, each with its topic, chapters and timestamps. The first episode of every course is open without a subscription.',
        'home.startDev': 'Start with programming',
        'home.startBooks': 'The book library',
        'home.tracksH': 'The two tracks',
        'home.fullTrack': 'The full track',
        'home.paid': 'Paid',
        'home.fullTrackBlurb': 'From zero to professional: levels, units and lessons, an exam at the end of every unit, and a certificate with a verification code.',
        'home.freeTrack': 'The free track',
        'home.freeBlurb': 'The core episodes, open to everyone, the same ones published on YouTube.',
        'home.fieldsH': 'Fields',
        'home.readyCount': '{episodes} ready',
        'home.writtenTag': 'Full written courses',
        'home.fieldsNote': 'The {fields} fields are added once their episodes are finished.',
        'home.subH': 'Subscription',
        'home.labsH': 'Labs',
        'home.labsNote': 'The labs are open to everyone for now: exercises solved in the browser, with nothing run on your machine.',
        'home.howH': 'How it works',
        'home.how1': 'Pick the field, then the course that fits you.',
        'home.how2': 'Open the free episode and see the teaching style and the content before paying anything.',
        'home.how3': 'Subscribe to a plan and activate it with the code the team sends you.',
        'home.how4': 'Every episode in that field unlocks on your device.',
        'home.devH': 'Developer',
        'home.devBefore': 'This app is built by',
        'home.devAfter': ', the founder of the company.',
    },
    fr: {
        'app.title': 'Cours Golden Union',
        'app.brandSub': 'Académie des cours',
        'nav.aria': 'Pages de l’application',
        'tab.home': 'Cours',
        'tab.tracks': 'Parcours',
        'tab.store': 'Livres',
        'tab.subscribe': 'Abonnement',
        'tab.developer': 'Développeur',
        'header.countryAria': 'Pays et devise',
        'lang.label': 'Langue',
        'common.back': 'Retour',
        'common.cancel': 'Annuler',
        'common.retry': 'Réessayer',
        'common.loading': 'Un instant…',
        'account.aria': 'Compte',
        'account.title': 'Compte',
        'account.lead': 'Votre progression est enregistrée sur cet appareil. Un compte la fait suivre sur n’importe quel autre appareil ; sans compte l’application fonctionne exactement comme maintenant.',
        'account.signup': 'Créer un compte',
        'account.signin': 'Se connecter',
        'account.name': 'Nom (facultatif)',
        'account.email': 'E-mail',
        'account.password': 'Mot de passe',
        'account.forgot': 'Mot de passe oublié ?',
        'account.doSignup': 'Créer le compte',
        'account.doSignin': 'Se connecter',
        'account.signedInAs': 'Connecté en tant que',
        'account.verified': 'E-mail confirmé',
        'account.notVerified': 'E-mail pas encore confirmé',
        'account.resend': 'Renvoyer la confirmation',
        'account.sync': 'Synchroniser maintenant',
        'account.signout': 'Se déconnecter',
        'account.progress': 'Progression',
        'account.lessons': 'leçons terminées',
        'account.exams': 'examens',
        'account.synced': 'Progression synchronisée avec votre compte.',
        'account.pending': 'Une partie de la progression attend la synchronisation dès que la connexion revient.',
        'account.pendingShort': 'Progression pas encore synchronisée',
        'account.sentReset': 'Nous avons envoyé un lien de réinitialisation à votre e-mail.',
        'account.sentVerify': 'Nous avons envoyé l’e-mail de confirmation.',
        'account.offline': 'Serveur injoignable pour le moment. Votre progression est enregistrée ici et sera synchronisée plus tard.',
        'account.welcome': 'Compte créé. La progression de cet appareil vous a suivi.',
        'auth.emailInUse': 'Cet e-mail a déjà un compte. Essayez de vous connecter.',
        'auth.invalidEmail': 'Cet e-mail n’est pas valide.',
        'auth.weakPassword': 'Mot de passe trop faible : 6 caractères minimum.',
        'auth.wrongPassword': 'E-mail ou mot de passe incorrect.',
        'auth.noUser': 'Aucun compte avec cet e-mail.',
        'auth.tooMany': 'Trop de tentatives. Attendez un instant et réessayez.',
        'auth.offline': 'Vous êtes hors ligne. Réessayez quand la connexion revient.',
        'auth.missing': 'Saisissez votre e-mail et votre mot de passe.',
        'auth.generic': 'Un problème est survenu. Réessayez.',
        'home.inLibrary': 'à la bibliothèque',
        'home.intro': 'Tous les cours de Golden Union au même endroit : des épisodes vidéo classés par chapitre et par minute, de la programmation et la cybersécurité au design et au marketing. Le premier épisode de chaque cours est gratuit, le reste s’ouvre avec un abonnement.',
        'home.startH': 'Commencez ici',
        'home.startP': '{courses} sont complets : {episodes} et {chapters}, chacun avec son sujet, ses chapitres et ses minutages. Le premier épisode de chaque cours est ouvert sans abonnement.',
        'home.startDev': 'Commencer par la programmation',
        'home.startBooks': 'La bibliothèque de livres',
        'home.tracksH': 'Les deux parcours',
        'home.fullTrack': 'Le parcours complet',
        'home.paid': 'Payant',
        'home.fullTrackBlurb': 'De zéro à professionnel : des niveaux, des modules et des leçons, un examen à la fin de chaque module, et un certificat avec un code de vérification.',
        'home.freeTrack': 'Le parcours gratuit',
        'home.freeBlurb': 'Les épisodes essentiels, ouverts à tous, les mêmes que sur YouTube.',
        'home.fieldsH': 'Domaines',
        'home.readyCount': '{episodes} prêts',
        'home.writtenTag': 'Cours entièrement rédigés',
        'home.fieldsNote': 'Les domaines {fields} seront ajoutés dès que leurs épisodes seront terminés.',
        'home.subH': 'Abonnement',
        'home.labsH': 'Ateliers',
        'home.labsNote': 'Les ateliers sont ouverts à tous pour le moment : des exercices résolus dans le navigateur, sans rien exécuter sur votre machine.',
        'home.howH': 'Comment ça marche',
        'home.how1': 'Vous choisissez le domaine, puis le cours qui vous convient.',
        'home.how2': 'Vous ouvrez l’épisode gratuit et voyez la méthode et le contenu avant tout paiement.',
        'home.how3': 'Vous prenez un abonnement et l’activez avec le code que l’équipe vous envoie.',
        'home.how4': 'Tous les épisodes du domaine s’ouvrent sur votre appareil.',
        'home.devH': 'Développeur',
        'home.devBefore': 'Cette application est réalisée par',
        'home.devAfter': ', le fondateur de l’entreprise.',
    },
    it: {
        'app.title': 'Corsi Golden Union',
        'app.brandSub': 'Accademia dei corsi',
        'nav.aria': 'Pagine dell’app',
        'tab.home': 'Corsi',
        'tab.tracks': 'Percorsi',
        'tab.store': 'Libri',
        'tab.subscribe': 'Abbonamento',
        'tab.developer': 'Sviluppatore',
        'header.countryAria': 'Paese e valuta',
        'lang.label': 'Lingua',
        'common.back': 'Indietro',
        'common.cancel': 'Annulla',
        'common.retry': 'Riprova',
        'common.loading': 'Un momento…',
        'account.aria': 'Account',
        'account.title': 'Account',
        'account.lead': 'I tuoi progressi sono salvati su questo dispositivo. Un account li fa seguire su qualsiasi altro dispositivo; senza account l’app funziona esattamente come adesso.',
        'account.signup': 'Crea account',
        'account.signin': 'Accedi',
        'account.name': 'Nome (facoltativo)',
        'account.email': 'Email',
        'account.password': 'Password',
        'account.forgot': 'Password dimenticata?',
        'account.doSignup': 'Crea l’account',
        'account.doSignin': 'Accedi',
        'account.signedInAs': 'Accesso come',
        'account.verified': 'Email confermata',
        'account.notVerified': 'Email non ancora confermata',
        'account.resend': 'Invia di nuovo la conferma',
        'account.sync': 'Sincronizza ora',
        'account.signout': 'Esci',
        'account.progress': 'Progressi',
        'account.lessons': 'lezioni completate',
        'account.exams': 'esami',
        'account.synced': 'Progressi sincronizzati con il tuo account.',
        'account.pending': 'Una parte dei progressi attende la sincronizzazione appena torni online.',
        'account.pendingShort': 'Progressi non ancora sincronizzati',
        'account.sentReset': 'Abbiamo inviato un link di reimpostazione alla tua email.',
        'account.sentVerify': 'Abbiamo inviato l’email di conferma.',
        'account.offline': 'Server non raggiungibile ora. I progressi sono salvati qui e verranno sincronizzati più tardi.',
        'account.welcome': 'Account creato. I progressi di questo dispositivo sono arrivati con te.',
        'auth.emailInUse': 'Questa email ha già un account. Prova ad accedere.',
        'auth.invalidEmail': 'Questa email non è valida.',
        'auth.weakPassword': 'Password troppo debole: minimo 6 caratteri.',
        'auth.wrongPassword': 'Email o password errati.',
        'auth.noUser': 'Nessun account con questa email.',
        'auth.tooMany': 'Troppi tentativi. Attendi un momento e riprova.',
        'auth.offline': 'Sei offline. Riprova quando la connessione torna.',
        'auth.missing': 'Inserisci email e password.',
        'auth.generic': 'Qualcosa è andato storto. Riprova.',
        'home.inLibrary': 'nella biblioteca',
        'home.intro': 'Tutti i corsi Golden Union in un posto solo: episodi video ordinati per capitolo e minuto, dalla programmazione e cybersecurity al design e al marketing. Il primo episodio di ogni corso è gratuito, il resto si apre con l’abbonamento.',
        'home.startH': 'Inizia da qui',
        'home.startP': '{courses} sono completi: {episodes} e {chapters}, ognuno con il suo argomento, i capitoli e i minuti. Il primo episodio di ogni corso è aperto senza abbonamento.',
        'home.startDev': 'Inizia dalla programmazione',
        'home.startBooks': 'La biblioteca dei libri',
        'home.tracksH': 'I due percorsi',
        'home.fullTrack': 'Il percorso completo',
        'home.paid': 'A pagamento',
        'home.fullTrackBlurb': 'Da zero a professionista: livelli, moduli e lezioni, un esame alla fine di ogni modulo e un certificato con codice di verifica.',
        'home.freeTrack': 'Il percorso gratuito',
        'home.freeBlurb': 'Gli episodi principali, aperti a tutti, gli stessi pubblicati su YouTube.',
        'home.fieldsH': 'Settori',
        'home.readyCount': '{episodes} pronti',
        'home.writtenTag': 'Corsi interamente scritti',
        'home.fieldsNote': 'I settori {fields} verranno aggiunti quando i loro episodi saranno pronti.',
        'home.subH': 'Abbonamento',
        'home.labsH': 'Laboratori',
        'home.labsNote': 'I laboratori per ora sono aperti a tutti: esercizi risolti nel browser, senza eseguire nulla sul tuo dispositivo.',
        'home.howH': 'Come funziona',
        'home.how1': 'Scegli il settore, poi il corso adatto a te.',
        'home.how2': 'Apri l’episodio gratuito e vedi il metodo e i contenuti prima di qualsiasi pagamento.',
        'home.how3': 'Scegli un piano e lo attivi con il codice che ti manda il team.',
        'home.how4': 'Tutti gli episodi del settore si aprono sul tuo dispositivo.',
        'home.devH': 'Sviluppatore',
        'home.devBefore': 'Questa app è realizzata da',
        'home.devAfter': ', fondatore dell’azienda.',
    }
};

// t('tab.home') أو t('x.y', {n: 3}) — الناقص بيرجع للعربي، والعربي بيرجع للمفتاح.
export function t(key, vars) {
    const code = lang();
    const table = DICT[code] || {};
    let s = table[key];
    if (s === undefined) s = DICT.ar[key];
    if (s === undefined) s = key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.split(`{${k}}`).join(String(vars[k])); });
    return s;
}

export function setLang(code) {
    if (CODES.indexOf(code) < 0) return lang();
    try { localStorage.setItem(LANG_KEY, code); } catch (e) { /* التخزين مقفول */ }
    applyLang();
    return code;
}

// بيطبّق اللغة على الصفحة: اتجاه، لغة، والعناصر اللي عندها data-i18n.
export function applyLang() {
    const code = lang();
    const root = document.documentElement;
    root.lang = code;
    root.dir = dirOf(code);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
        el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    const sel = document.getElementById('langSel');
    if (sel) sel.value = code;
}

// ---------- العدّ والجمع ----------
// العربي عنده ست حالات (صفر/واحد/اتنين/من ٣ لـ ١٠/من ١١ لـ ٩٩/غير كده)،
// والتلاتة التانية عندهم حالة واحدة للجمع. الدالة دي بتختار الحالة الصح
// حسب اللغة وبترجع نص جاهز، فالشاشات مش محتاجة تعرف قواعد أي لغة.
export function pluralCategory(n, code) {
    const num = Math.abs(Number(n) || 0);
    const isInt = Number.isInteger(num);
    if (code === 'ar') {
        if (num === 0) return 'zero';
        if (num === 1) return 'one';
        if (num === 2) return 'two';
        if (isInt && num >= 3 && num <= 10) return 'few';
        if (isInt && num >= 11 && num <= 99) return 'many';
        return 'other';
    }
    if (code === 'fr') return num === 0 || num === 1 ? 'one' : 'other';
    if (code === 'it') return num === 1 ? 'one' : 'other';
    return num === 1 ? 'one' : 'other';
}

// plural(3, { ar: { few: '{n} وحدات' }, en: { other: '{n} units' } })
export function plural(n, forms) {
    const code = lang();
    const has = !!(forms && forms[code]);
    const table = (forms && (forms[code] || forms.ar)) || {};
    const cat = pluralCategory(n, has ? code : 'ar');
    const s = table[cat] !== undefined ? table[cat] : (table.other !== undefined ? table.other : '');
    return String(s).split('{n}').join(String(n));
}

// مفاتيح الواجهة اللي لسه محتاجة ترجمة (بتتقرا من سكربت التغطية).
export const DICT_KEYS = Object.keys(DICT.ar);
