import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Wearing the hijab: the command, what it covers (head and body; the two views on the face and hands), the
// conditions of the dress, before whom and when, and help for starting. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The hijab is an act of worship that Allah commanded the believing women: covering the head and the body before men who are not their mahrams. It is obedience first, then modesty, dignity and protection.',
        'الحجاب عبادة أمر الله بها المؤمنات: ستر الرأس والبدن أمام الرجال غير المحارم. وهو طاعة أولًا، ثم حياء وكرامة وصيانة.',
        'Le hijab est un acte d’adoration qu’Allah a prescrit aux croyantes : couvrir la tête et le corps devant les hommes qui ne sont pas leurs mahrams. C’est d’abord l’obéissance, puis la pudeur, la dignité et la protection.'),
    sections: [
        {
            id: 'command', icon: 'menu_book', title: t('The command', 'الأمر به', 'Le commandement'),
            blocks: [
                { verse: [24, 31, 31] },
                { verse: [33, 59, 59] },
                H('ʿAʾisha said: “May Allah have mercy on the first women of the Muhajirun: when Allah revealed «وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ» (let them draw their head-covers over their chests), they tore their wrappers and covered themselves with them.”', 'قالت عائشة: «يَرْحَمُ اللَّهُ نِسَاءَ الْمُهَاجِرَاتِ الْأُوَلَ، لَمَّا أَنْزَلَ اللَّهُ ﴿وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ﴾ شَقَقْنَ مُرُوطَهُنَّ فَاخْتَمَرْنَ بِهَا».', 'ʿAʾicha dit : « Qu’Allah fasse miséricorde aux premières femmes des Mouhajirounes : quand Allah révéla «وَلْيَضْرِبْنَ بِخُمُرِهِنَّ عَلَىٰ جُيُوبِهِنَّ» (qu’elles rabattent leurs voiles sur leurs poitrines), elles déchirèrent leurs pagnes et s’en couvrirent. »', t('Bukhari 4758, 4759', 'البخاري ٤٧٥٨، ٤٧٥٩', 'Boukhari 4758, 4759')),
                { p: t('The khimar covers the head and comes down over the neck and chest; the jilbab is the outer garment drawn over the whole body. The obligation is agreed upon by the scholars of all schools.', 'الخمار ما يغطي الرأس وينسدل على العنق والصدر، والجلباب الثوب الذي يُلبس فوق الثياب ويستر البدن كله. ووجوب الحجاب محل إجماع بين علماء المذاهب.', 'Le khimar couvre la tête et descend sur le cou et la poitrine ; le jilbab est le vêtement de dessus qui enveloppe tout le corps. L’obligation fait l’accord des savants de toutes les écoles.') }
            ]
        },
        {
            id: 'cover', icon: 'accessibility_new', title: t('What it covers', 'ما يستره', 'Ce qu’il couvre'),
            blocks: [
                { p: t('The whole body, including the hair, neck, arms and legs. On the face and hands, the scholars hold two well-known views:', 'البدن كله، ومنه الشعر والعنق والذراعان والساقان. وفي الوجه والكفين قولان مشهوران:', 'Tout le corps, y compris les cheveux, le cou, les bras et les jambes. Pour le visage et les mains, les savants ont deux avis connus :') },
                { cards: [
                    { icon: 'face', title: t('Face and hands may show', 'يجوز كشف الوجه والكفين', 'Visage et mains découverts'), text: t('The view of the Hanafis, the Malikis, many Shafiʿis and one report from Ahmad, explaining “except what appears of it” (24:31) as the face and hands. Covering the face remains a virtue, and becomes necessary where there is fear of fitna.', 'قول الحنفية والمالكية وكثير من الشافعية ورواية عن أحمد، فسّروا ﴿إِلَّا مَا ظَهَرَ مِنْهَا﴾ بالوجه والكفين. ويبقى ستر الوجه فضيلة، ويجب عند خوف الفتنة.', 'L’avis des hanafites, des malikites, de nombreux chafiʿites et une version d’Ahmad, qui expliquent « sauf ce qui en paraît » (24:31) par le visage et les mains. Couvrir le visage reste une vertu, et devient nécessaire en cas de crainte de fitna.') },
                    { icon: 'visibility_off', title: t('The face is covered too', 'يجب ستر الوجه', 'Le visage aussi couvert'), text: t('The known view of the Hanbalis and of other scholars, from “draw their outer garments over themselves” (33:59) and the practice of the Companions’ wives.', 'المشهور عند الحنابلة وقول علماء آخرين، استدلالًا بـ﴿يُدْنِينَ عَلَيْهِنَّ مِن جَلَابِيبِهِنَّ﴾ (الأحزاب ٥٩) وفعل نساء الصحابة.', 'L’avis connu des hanbalites et d’autres savants, d’après « qu’elles ramènent sur elles leurs grands voiles » (33:59) et la pratique des femmes des Compagnons.') }
                ] },
                { tip: t('The hadith of Asmaʾ “only this and this” (the face and hands) is in Abu Dawud 4104, who himself said its chain is broken. Both views are held by recognised scholars: follow the one you trust, and respect the other.', 'حديث أسماء «إلا هذا وهذا» (الوجه والكفين) في أبي داود ٤١٠٤، وقال أبو داود نفسه إنه مرسل. وكلا القولين لعلماء معتبرين: فاتبعي من تثقين به، واحترمي الآخر.', 'Le hadith d’Asmaʾ « seulement ceci et ceci » (le visage et les mains) est dans Abou Daoud 4104, qui a lui-même dit que sa chaîne est rompue. Les deux avis sont tenus par des savants reconnus : suis celui en qui tu as confiance, et respecte l’autre.') }
            ]
        },
        {
            id: 'conditions', icon: 'checklist', title: t('The conditions of the dress', 'شروط اللباس', 'Les conditions de la tenue'),
            blocks: [
                { list: [
                    t('It covers what must be covered.', 'أن يستر ما يجب ستره.', 'Qu’elle couvre ce qui doit l’être.'),
                    t('Loose, not showing the shape of the body.', 'أن يكون واسعًا لا يصف الجسم.', 'Ample, sans dessiner les formes du corps.'),
                    t('Thick, not see-through: “women clothed yet naked” are among the people of the Fire (Muslim 2128).', 'أن يكون صفيقًا لا يشفّ: «نِسَاءٌ كَاسِيَاتٌ عَارِيَاتٌ» من أهل النار (مسلم ٢١٢٨).', 'Épaisse, pas transparente : « des femmes vêtues et pourtant nues » sont parmi les gens du Feu (Mouslim 2128).'),
                    t('Not itself an adornment that draws eyes.', 'ألا يكون زينة في نفسه تلفت الأنظار.', 'Qu’elle ne soit pas elle-même une parure qui attire les regards.'),
                    t('Not perfumed when going out among men (an-Nasaʾi 5126).', 'ألا يكون معطّرًا عند الخروج أمام الرجال (النسائي ٥١٢٦).', 'Pas parfumée en sortant parmi les hommes (an-Nasaʾi 5126).'),
                    t('Not resembling men’s dress: he ﷺ cursed women who imitate men and men who imitate women (Bukhari 5885).', 'ألا يشبه لباس الرجال: فقد لعن ﷺ المتشبهات من النساء بالرجال والمتشبهين من الرجال بالنساء (البخاري ٥٨٨٥).', 'Ne pas ressembler à l’habit des hommes : il ﷺ a maudit les femmes qui imitent les hommes et les hommes qui imitent les femmes (Boukhari 5885).')
                ] }
            ]
        },
        {
            id: 'when', icon: 'schedule', title: t('When, and before whom', 'متى وأمام من', 'Quand, et devant qui'),
            blocks: [
                { list: [
                    t('From puberty it is obligatory; before that, girls are taught it gently so it comes naturally.', 'يجب من البلوغ، وقبله تُعوَّد البنت عليه برفق ليأتي طبيعيًّا.', 'Il est obligatoire dès la puberté ; avant, la fille s’y habitue en douceur pour qu’il vienne naturellement.'),
                    t('Before mahrams — husband, father, sons, brothers, nephews and the others named in 24:31 — she may show what usually shows at home.', 'أمام المحارم — الزوج والأب والأبناء والإخوة وأبناء الإخوة وسائر من ذُكر في النور ٣١ — تُظهر ما يظهر عادة في البيت.', 'Devant les mahrams — mari, père, fils, frères, neveux et les autres nommés en 24:31 — elle peut montrer ce qui paraît d’habitude à la maison.'),
                    t('Cousins, brothers-in-law and the husband’s relatives are not mahrams.', 'أبناء العم والخال وإخوة الزوج وأقاربه ليسوا محارم.', 'Les cousins, les beaux-frères et les proches du mari ne sont pas des mahrams.'),
                    t('In prayer, even alone: “Allah does not accept the prayer of a woman who has reached puberty without a khimar” (Abu Dawud 641).', 'وفي الصلاة ولو منفردة: «لَا يَقْبَلُ اللَّهُ صَلَاةَ حَائِضٍ إِلَّا بِخِمَارٍ» (أبو داود ٦٤١).', 'Dans la prière, même seule : « Allah n’accepte pas la prière d’une femme pubère sans khimar » (Abou Daoud 641).'),
                    t('Elderly women past the age of marriage are given more ease (24:60).', 'والقواعد من النساء رُخّص لهن (النور ٦٠).', 'Les femmes âgées qui n’espèrent plus le mariage ont plus de facilité (24:60).')
                ] },
                { p: t('When a woman asked about going out to Eid without a jilbab, he ﷺ said: “Let her sister lend her one of her jilbabs” (Muslim 890): the sisters help each other.', 'ولما سُئل ﷺ عن المرأة لا يكون لها جلباب تخرج به إلى العيد قال: «لِتُلْبِسْهَا أُخْتُهَا مِنْ جِلْبَابِهَا» (مسلم ٨٩٠): فالأخوات يتعاونّ.', 'Quand on lui demanda ﷺ ce que fait celle qui n’a pas de jilbab pour sortir à l’Aïd, il dit : « Que sa sœur lui prête l’un de ses jilbabs » (Mouslim 890) : les sœurs s’entraident.') }
            ]
        },
        {
            id: 'start', icon: 'favorite', title: t('Starting, and holding on', 'البداية والثبات', 'Commencer, et tenir'),
            blocks: [
                { list: [
                    t('Start now with what you can, and ask Allah for the rest: a scarf today is better than a perfect hijab “one day”.', 'ابدئي الآن بما تستطيعين، واسألي الله الباقي: فغطاء اليوم خير من حجاب كامل «يومًا ما».', 'Commence maintenant avec ce que tu peux, et demande le reste à Allah : un foulard aujourd’hui vaut mieux qu’un hijab parfait « un jour ».'),
                    t('Wear it with confidence: you are not hiding, you are obeying.', 'البسيه بثقة: فأنتِ لا تختبئين، بل تطيعين.', 'Porte-le avec assurance : tu ne te caches pas, tu obéis.'),
                    t('Family against it, work or school rules: be gentle and firm, ask a scholar about your exact case, and keep the duʿa.', 'إن عارضت الأسرة أو منعت قوانين العمل والدراسة: فكوني لطيفة ثابتة، واسألي عالمًا عن حالتك بعينها، والزمي الدعاء.', 'Famille opposée, règles du travail ou de l’école : sois douce et ferme, demande à un savant pour ton cas précis, et garde l’invocation.'),
                    t('Modesty is for men too: they are commanded first to lower their gaze (24:30).', 'والحياء على الرجال أيضًا: فقد أُمروا أولًا بغض البصر (النور ٣٠).', 'La pudeur concerne aussi les hommes : ils ont été commandés d’abord de baisser le regard (24:30).')
                ] },
                { links: [
                    { href: '/al-asma-kama-hiya/', icon: 'sell', label: t('Hijab: the names as they are', 'الحجاب: الأسماء كما هي', 'Hijab : les noms tels qu’ils sont') },
                    { href: '/adab-al-libas/', icon: 'checkroom', label: t('Etiquette of dress', 'آداب اللباس', 'Les règles de l’habit') },
                    { href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غض البصر', 'Baisser le regard') },
                    { href: '/al-bulugh/', icon: 'emoji_people', label: t('Coming of age', 'البلوغ', 'La puberté') }
                ] }
            ]
        }
    ]
};

makeGuideApp('hijabguide', DOC, { ar: 'الحجاب: ستر الرأس والبدن', en: 'Wearing the hijab', fr: 'Porter le hijab' }, { saveProgress });
