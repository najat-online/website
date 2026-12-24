import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Trust and keeping promises: what the amana covers, the signs of the hypocrite, promises and appointments,
// secrets, work and money held in trust. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Before the revelation, Quraysh called the Prophet ﷺ “al-Amin”, the trustworthy. Keeping trusts and promises is half of good character, and breaking them is a sign of hypocrisy.',
        'قبل البعثة سمّت قريش النبي ﷺ «الأمين». وأداء الأمانة والوفاء بالوعد شطر حسن الخلق، ونقضهما من علامات النفاق.',
        'Avant la révélation, Qouraych appelait le Prophète ﷺ « al-Amin », le digne de confiance. Garder les dépôts et tenir ses promesses, c’est la moitié du bon caractère, et les trahir est un signe d’hypocrisie.'),
    sections: [
        {
            id: 'amana', icon: 'verified_user', title: t('The trust', 'الأمانة', 'Le dépôt'),
            blocks: [
                { verse: [4, 58, 58] },
                { verse: [33, 72, 72] },
                { p: t('The amana is wider than a deposit: the religion itself, your prayer and wudu, your body and time, your family, your job, the money of others, a secret, an advice asked of you, a vote, a position.',
                    'الأمانة أوسع من الوديعة: الدين نفسه، وصلاتك ووضوؤك، وبدنك ووقتك، وأهلك، وعملك، وأموال الناس، والسر، والمشورة، والصوت، والمنصب.',
                    'L’amana est plus large qu’un dépôt : la religion elle-même, ta prière et tes ablutions, ton corps et ton temps, ta famille, ton travail, l’argent des autres, un secret, un conseil qu’on te demande, un vote, une fonction.') },
                H('“Return the trust to the one who entrusted you, and do not betray the one who betrayed you.”', '«أَدِّ الْأَمَانَةَ إِلَى مَنِ ائْتَمَنَكَ، وَلَا تَخُنْ مَنْ خَانَكَ».', '« Rends le dépôt à celui qui te l’a confié, et ne trahis pas celui qui t’a trahi. »', t('Tirmidhi 1264 (Abu Hurayra), hasan', 'الترمذي ١٢٦٤ (أبو هريرة)، حسن', 'Tirmidhi 1264 (Abou Hourayra), hasan'))
            ]
        },
        {
            id: 'signs', icon: 'report', title: t('The signs of the hypocrite', 'آية المنافق', 'Les signes de l’hypocrite'),
            blocks: [
                H('“The signs of the hypocrite are three: when he speaks he lies, when he promises he breaks it, and when he is trusted he betrays.”', '«آيَةُ الْمُنَافِقِ ثَلَاثٌ: إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ».', '« Les signes de l’hypocrite sont trois : quand il parle il ment, quand il promet il ne tient pas, et quand on lui confie quelque chose il trahit. »', t('Bukhari 33 (Abu Hurayra)', 'البخاري ٣٣ (أبو هريرة)', 'Boukhari 33 (Abou Hourayra)')),
                H('“When trust is lost, wait for the Hour.” He was asked how it is lost; he said: “When matters are given to those not fit for them.”', '«إِذَا ضُيِّعَتِ الْأَمَانَةُ فَانْتَظِرِ السَّاعَةَ». قيل: كيف إضاعتها؟ قال: «إِذَا أُسْنِدَ الْأَمْرُ إِلَى غَيْرِ أَهْلِهِ».', '« Quand la confiance est perdue, attends l’Heure. » On lui demanda comment elle se perd ; il dit : « Quand les affaires sont confiées à ceux qui n’en sont pas dignes. »', t('Bukhari 6496 (Abu Hurayra)', 'البخاري ٦٤٩٦ (أبو هريرة)', 'Boukhari 6496 (Abou Hourayra)'))
            ]
        },
        {
            id: 'promise', icon: 'handshake', title: t('Promises and appointments', 'الوعد والموعد', 'Promesses et rendez-vous'),
            blocks: [
                { verse: [17, 34, 34] },
                { list: [
                    t('Promise only what you can keep, and say “in sha Allah” meaning it, not as a polite way out (18:23–24).', 'لا تعد إلا بما تقدر عليه، وقل «إن شاء الله» صادقًا لا مخرجًا مهذبًا (الكهف ٢٣–٢٤).', 'Ne promets que ce que tu peux tenir, et dis « in cha Allah » en le pensant, non comme une échappatoire polie (18:23–24).'),
                    t('Be on time: an appointment is a promise.', 'احترم الموعد، فالموعد وعد.', 'Sois à l’heure : un rendez-vous est une promesse.'),
                    t('If you cannot keep it, tell them early and apologise.', 'وإن عجزت فأخبر مبكرًا واعتذر.', 'Si tu ne peux pas tenir, préviens tôt et excuse-toi.'),
                    t('Keep promises to children too: they learn trust — or lying — from yours.', 'وأوفِ بوعدك للأطفال أيضًا، فمنه يتعلّمون الوفاء أو الكذب.', 'Tiens aussi tes promesses aux enfants : ils apprennent la confiance — ou le mensonge — des tiennes.'),
                    t('Contracts, loans and agreements: write them down (2:282) and honour them (5:1).', 'العقود والديون والاتفاقات: اكتبها (البقرة ٢٨٢) وأوفِ بها (المائدة ١).', 'Contrats, dettes et accords : mets-les par écrit (2:282) et honore-les (5:1).')
                ] }
            ]
        },
        {
            id: 'secret', icon: 'lock', title: t('Secrets and words', 'الأسرار والكلام', 'Les secrets et les paroles'),
            blocks: [
                H('“When a man tells you something and then looks around, it is a trust.”', '«إِذَا حَدَّثَ الرَّجُلُ بِالْحَدِيثِ ثُمَّ الْتَفَتَ فَهِيَ أَمَانَةٌ».', '« Quand un homme te raconte quelque chose puis regarde autour de lui, c’est un dépôt. »', t('Abu Dawud 4868 (Jabir)', 'أبو داود ٤٨٦٨ (جابر)', 'Abou Daoud 4868 (Jabir)')),
                { list: [
                    t('A screenshot of a private message is a trust betrayed.', 'تصوير رسالة خاصة ونشرها خيانة للأمانة.', 'Une capture d’écran d’un message privé est un dépôt trahi.'),
                    t('“The one consulted is trusted”: give the advice you would want for yourself.', '«المستشار مؤتمن»: فانصح بما تحبه لنفسك.', '« Celui qu’on consulte est dépositaire de confiance » : donne le conseil que tu voudrais pour toi.')
                ] }
            ]
        },
        {
            id: 'work', icon: 'work', title: t('At work', 'في العمل', 'Au travail'),
            blocks: [
                { list: [
                    t('Your working hours are a trust: arrive, work, and do not take the employer’s time for yourself.', 'ساعات العمل أمانة: احضر واعمل، ولا تأخذ وقت صاحب العمل لنفسك.', 'Tes heures de travail sont un dépôt : arrive, travaille, et ne prends pas le temps de l’employeur pour toi.'),
                    t('Tools, cars, cards and accounts of the company are for the company’s use.', 'أدوات الشركة وسياراتها وبطاقاتها وحساباتها لاستعمال الشركة.', 'Les outils, voitures, cartes et comptes de l’entreprise servent à l’entreprise.'),
                    t('No gifts that buy a decision: he ﷺ rebuked the collector who said “this is for you and this was given to me”.', 'لا هدايا تشتري القرار: فقد أنكر ﷺ على العامل الذي قال «هذا لكم وهذا أُهدي إليّ».', 'Pas de cadeaux qui achètent une décision : il ﷺ blâma le collecteur qui disait « ceci est pour vous, et ceci m’a été offert ».')
                ] },
                { check: { id: 'amana.check', items: [
                    { text: t('Every promise I made this week, kept or excused', 'كل وعد وعدته هذا الأسبوع وفّيته أو اعتذرت عنه', 'Chaque promesse de la semaine tenue ou excusée') },
                    { text: t('Nothing borrowed left unreturned', 'لا شيء مستعار لم أردّه', 'Rien d’emprunté non rendu') },
                    { text: t('A secret kept', 'سرٌّ حفظته', 'Un secret gardé') },
                    { text: t('On time for my appointments', 'التزمت بمواعيدي', 'À l’heure à mes rendez-vous') }
                ] } },
                { links: [
                    { href: '/hifz-al-lisan/', icon: 'record_voice_over', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') },
                    { href: '/ad-dayn/', icon: 'request_quote', label: t('Debt', 'الدين', 'La dette') },
                    { href: '/adab-al-majmuat/', icon: 'chat', label: t('Group chats', 'آداب المجموعات', 'Les groupes de discussion') }
                ] }
            ]
        }
    ]
};

makeGuideApp('amana', DOC, { ar: 'الأمانة والوفاء بالعهد', en: 'Trust and keeping promises', fr: 'La confiance et la parole tenue' }, { saveProgress });
