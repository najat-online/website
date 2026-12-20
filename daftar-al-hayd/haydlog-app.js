import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './hayd-log.js';

// Period log: the private log (<hayd-log>, on this device only), then the rulings it relies on: what is set aside
// and what is made up, the limits (15 days, 40 for nifas), istihada and a habit, and the prayer whose time began
// before the bleeding. The agreed rulings, with the main differences noted. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Knowing your days is part of your religion: it tells you when to pray and fast, when to do ghusl, and what to make up. This log stays on your device.',
        'معرفة أيامك من دينك: بها تعرفين متى تصلّين وتصومين، ومتى تغتسلين، وما تقضين. وهذا السجل يبقى على جهازك.',
        'Connaître vos jours fait partie de votre religion : ils vous disent quand prier et jeûner, quand faire le ghousl, et quoi rattraper. Ce carnet reste sur votre appareil.'),
    sections: [
        {
            id: 'log', icon: 'event_note', title: t('My log', 'سجلي', 'Mon carnet'),
            blocks: [{ html: html`<hayd-log></hayd-log>` }]
        },
        {
            id: 'set', icon: 'pause_circle', title: t('Set aside, and made up', 'ما يُترك وما يُقضى', 'Ce qu’on suspend, et ce qu’on rattrape'),
            blocks: [
                H('ʿAʾisha was asked why a menstruating woman makes up the fast and not the prayer. She said: “That happened to us, and we were commanded to make up the fast, and we were not commanded to make up the prayer.”', 'سُئلت عائشة: ما بال الحائض تقضي الصوم ولا تقضي الصلاة؟ فقالت: «كَانَ يُصِيبُنَا ذَلِكَ فَنُؤْمَرُ بِقَضَاءِ الصَّوْمِ وَلَا نُؤْمَرُ بِقَضَاءِ الصَّلَاةِ».', 'On demanda à ʿAïcha pourquoi la femme réglée rattrape le jeûne et non la prière. Elle dit : « Cela nous arrivait, et on nous ordonnait de rattraper le jeûne, et non la prière. »',
                    t('Muslim 335', 'مسلم ٣٣٥', 'Mouslim 335')),
                { list: [
                    t('Prayer, fasting, intercourse and tawaf are set aside; the prayers are not made up, the Ramadan fasts are (the log counts them).', 'تُترك الصلاة والصيام والجماع والطواف، ولا تُقضى الصلاة، ويُقضى صيام رمضان (والسجل يحسبه).', 'La prière, le jeûne, les rapports et le tawaf sont suspendus ; les prières ne se rattrapent pas, les jeûnes du Ramadan si (le carnet les compte).'),
                    t('Dhikr, duʿa, listening to the Quran and reading it from memory or a screen remain (scholars differ on touching the mushaf).', 'ويبقى الذكر والدعاء وسماع القرآن وقراءته حفظًا أو من شاشة (واختلفوا في مسّ المصحف).', 'Le dhikr, l’invocation, l’écoute du Coran et sa lecture par cœur ou sur écran restent (les savants divergent sur le fait de toucher le mushaf).')
                ] }
            ]
        },
        {
            id: 'limits', icon: 'straighten', title: t('The limits', 'الحدود', 'Les limites'),
            blocks: [
                { steps: [
                    { title: t('Hayd: up to 15 days', 'الحيض: إلى خمسة عشر يومًا', 'Hayd : jusqu’à 15 jours'), text: t('Most scholars: at most 15 days, usually 6 or 7. The Hanafis: at most 10. What goes beyond is istihada.', 'أكثر العلماء: أكثره خمسة عشر يومًا وغالبه ستة أو سبعة، وعند الحنفية أكثره عشرة، وما جاوز فاستحاضة.', 'La plupart des savants : au plus 15 jours, en général 6 ou 7. Les hanafites : au plus 10. Ce qui dépasse est une istihada.') },
                    { title: t('Purity between: 15 days', 'الطهر بين الحيضتين', 'La pureté entre deux : 15 jours'), text: t('Most hold at least 15 days (13 for the Hanbalis) of purity between two periods; bleeding sooner is usually istihada.', 'أقل الطهر بين الحيضتين خمسة عشر يومًا عند الأكثر (وثلاثة عشر عند الحنابلة)، وما جاء قبله فاستحاضة غالبًا.', 'La plupart tiennent au moins 15 jours de pureté entre deux règles (13 chez les hanbalites) ; un sang plus tôt est en général une istihada.') },
                    { title: t('Nifas: up to 40 days', 'النفاس: إلى أربعين يومًا', 'Nifas : jusqu’à 40 jours'), text: t('“Women in nifas would sit forty days” (Abu Dawud 311). If it stops sooner, she does ghusl and prays.', '«كَانَتِ النُّفَسَاءُ تَجْلِسُ عَلَى عَهْدِ رَسُولِ اللَّهِ ﷺ أَرْبَعِينَ يَوْمًا» (أبو داود ٣١١)، فإن انقطع قبلها اغتسلت وصلّت.', '« Les femmes en nifas restaient quarante jours » (Abou Daoud 311). S’il cesse avant, elle fait le ghousl et prie.') },
                    { title: t('Your habit', 'العادة', 'Votre habitude'), text: t('A woman with a known habit follows it when the bleeding becomes irregular: “Leave the prayer for the days you used to menstruate” (Bukhari 325).', 'من لها عادة معروفة رجعت إليها إذا اضطرب الدم: «دَعِي الصَّلَاةَ قَدْرَ الْأَيَّامِ الَّتِي كُنْتِ تَحِيضِينَ فِيهَا» (البخاري ٣٢٥).', 'La femme qui a une habitude connue la suit quand le sang devient irrégulier : « Laisse la prière le nombre de jours où tu avais tes règles » (Boukhari 325).') }
                ] }
            ]
        },
        {
            id: 'time', icon: 'schedule', title: t('The prayer at the edges', 'الصلاة عند البداية والنهاية', 'La prière aux bords'),
            blocks: [
                { list: [
                    t('If the bleeding begins after a prayer’s time came in and before she prayed it, most scholars say she makes up that one prayer once pure.', 'إن نزل الدم بعد دخول وقت صلاة ولم تصلّها، فأكثر العلماء على أنها تقضي تلك الصلاة إذا طهرت.', 'Si le sang commence après l’entrée du temps d’une prière et avant qu’elle l’ait faite, la plupart des savants disent qu’elle rattrape cette prière une fois pure.'),
                    t('If she becomes pure before a prayer’s time ends, she does ghusl and prays it; many add the prayer before it that can be combined (Dhuhr with ʿAsr, Maghrib with ʿIsha).', 'وإن طهرت قبل خروج وقت صلاة اغتسلت وصلّتها، ويرى كثيرون أن تصلي معها ما يُجمع إليها قبلها (الظهر مع العصر، والمغرب مع العشاء).', 'Si elle devient pure avant la fin du temps d’une prière, elle fait le ghousl et la prie ; beaucoup ajoutent la prière d’avant qui peut lui être combinée (Dhouhr avec ʿAsr, Maghrib avec ʿIcha).'),
                    t('Purity is known by the white discharge or by complete dryness; do not delay ghusl past the prayer.', 'ويُعرف الطهر بالقصة البيضاء أو بالجفاف التام، ولا تؤخّري الغسل حتى تفوت الصلاة.', 'La pureté se reconnaît à la perte blanche ou à la sécheresse complète ; ne retardez pas le ghousl au point de manquer la prière.')
                ] },
                { links: [
                    { href: '/al-hayd-wan-nifas/', icon: 'water_drop', label: t('Menses and nifas in full', 'أحكام الحيض والنفاس', 'Règles et nifas en détail') },
                    { href: '/mutabaat-as-siyam/#qada', icon: 'restore', label: t('Fasting tracker', 'متابعة الصيام', 'Suivi du jeûne') },
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') }] }
            ]
        }
    ]
};

makeGuideApp('haydlog', DOC, { ar: 'دفتر الحيض', en: 'Period log', fr: 'Carnet des règles' }, { saveProgress });
