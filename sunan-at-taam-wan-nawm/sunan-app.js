import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Sunnah of sleep and the night: sleeping early, rising to pray and call on Allah. The food it once held has its
// own page: /adab-at-taam/. The path keeps its old name so links and history still lead here.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('An early bed and a night with a share for Allah: the Prophet ﷺ slept soon after ʿIsha, and his day began in the last third of the night.',
        'نوم مبكر، وليل فيه نصيب لله: كان النبي ﷺ ينام بعد العشاء بقليل، ويبدأ يومه في الثلث الأخير من الليل.',
        'Un coucher tôt et une nuit avec une part pour Allah : le Prophète ﷺ se couchait peu après ʿIcha, et sa journée commençait au dernier tiers de la nuit.'),
    sections: [
        {
            id: 'sleep', icon: 'bedtime', title: t('Sleep early, sleep little', 'نوم مبكر وقليل', 'Dormir tôt, dormir peu'),
            blocks: [
                H('“He disliked sleeping before ʿIsha and talking after it.”',
                    '«كَانَ يَكْرَهُ النَّوْمَ قَبْلَهَا وَالْحَدِيثَ بَعْدَهَا».',
                    '« Il n’aimait pas dormir avant ʿIcha ni parler après. »',
                    t('Bukhari 547 (Abu Barza)', 'البخاري ٥٤٧ (أبو برزة)', 'Boukhari 547 (Abou Barza)')),
                { list: [
                    t('With wudu, on the right side, with the duʿas of sleep (Bukhari 247).', 'على وضوء، وعلى الشق الأيمن، مع أذكار النوم (البخاري ٢٤٧).', 'Avec les ablutions, sur le côté droit, avec les invocations du sommeil (Boukhari 247).'),
                    t('“The prayer most loved by Allah is the prayer of Dawud: he slept half the night, stood a third, and slept a sixth” (Bukhari 1131).', '«أَحَبُّ الصَّلَاةِ إِلَى اللَّهِ صَلَاةُ دَاوُدَ، كَانَ يَنَامُ نِصْفَ اللَّيْلِ وَيَقُومُ ثُلُثَهُ وَيَنَامُ سُدُسَهُ» (البخاري ١١٣١).', '« La prière la plus aimée d’Allah est celle de Dawoud : il dormait la moitié de la nuit, priait un tiers et dormait un sixième » (Boukhari 1131).'),
                    t('A short nap in the middle of the day (qaylula) makes the night easier.', 'والقيلولة في وسط النهار تُعين على قيام الليل.', 'Une courte sieste en milieu de journée (qaylula) facilite la nuit.')
                ] },
                { links: [{ href: '/rafiq-an-nawm/', icon: 'bedtime', label: t('Bedtime companion', 'رفيق النوم', 'Compagnon du coucher') }] }
            ]
        },
        {
            id: 'night', icon: 'mode_night', title: t('Rise to pray and call on Him', 'القيام والدعاء', 'Se lever pour prier et invoquer'),
            blocks: [
                { verse: [73, 1, 4] },
                { list: [
                    t('In the last third, Allah asks: “Who is calling Me, that I may answer him?” (Bukhari 1145). Ask then for what matters most.', 'في الثلث الأخير يقول الله: «مَنْ يَدْعُونِي فَأَسْتَجِيبَ لَهُ؟» (البخاري ١١٤٥). فاسأل حينها أهمّ حاجاتك.', 'Au dernier tiers, Allah demande : « Qui M’invoque, que Je l’exauce ? » (Boukhari 1145). Demandez alors l’essentiel.'),
                    t('Two light rakʿas, then two by two as you can, then the Witr.', 'ركعتان خفيفتان، ثم مثنى مثنى ما استطعت، ثم الوتر.', 'Deux rakʿas légères, puis deux par deux selon vos forces, puis le Witr.'),
                    t('Then sit for the istighfar of the sahar before Fajr (3:17).', 'ثم اجلس للاستغفار بالأسحار قبل الفجر (آل عمران ١٧).', 'Puis asseyez-vous pour l’istighfar de l’aube avant le Fajr (3:17).')
                ] },
                { check: { id: 'sunan.day', items: [
                    { text: t('I slept soon after ʿIsha', 'نمت بعد العشاء بقليل', 'Je me suis couché peu après ʿIcha'), tag: 'sunnah' },
                    { text: t('I rose in the last third and prayed', 'قمت في الثلث الأخير وصليت', 'Je me suis levé au dernier tiers et j’ai prié'), tag: 'sunnah' },
                    { text: t('I made a duʿa I truly needed', 'دعوت بحاجة حقيقية', 'J’ai fait une invocation dont j’avais vraiment besoin'), tag: 'sunnah' }
                ] } },
                { links: [
                    { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('Night prayer', 'قيام الليل', 'La prière de la nuit') },
                    { href: '/adab-at-taam/', icon: 'restaurant', label: t('The etiquette of eating and drinking', 'آداب الطعام والشراب', 'Les règles du manger et du boire') }
                ] }
            ]
        }
    ]
};

makeGuideApp('sunan', DOC, { ar: 'سنن النوم والليل', en: 'Sleep and the night', fr: 'Le sommeil et la nuit' }, { saveProgress });
