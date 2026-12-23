import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Safar (2): its name, the superstition the Prophet ﷺ cancelled, its events, and what is not
// established. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Safar, the second month, follows the sacred Muharram. The Arabs before Islam feared it as a month of bad luck; Islam took that fear away. It is a month like the others, for the same good deeds.',
        'صفر، الشهر الثاني، يلي محرّمًا الحرام. كان العرب في الجاهلية يتشاءمون به، فأبطل الإسلام ذلك. وهو شهر كسائر الشهور، تُعمل فيه الصالحات نفسها.',
        'Safar, le deuxième mois, suit le mois sacré de Mouharram. Les Arabes d’avant l’islam le craignaient comme un mois de malheur ; l’islam a ôté cette crainte. C’est un mois comme les autres, pour les mêmes bonnes œuvres.'),
    sections: [
        {
            id: 'name', icon: 'water_drop', title: t('The name', 'التسمية', 'Le nom'),
            blocks: [
                { p: t('It is said Safar comes from ṣifr, “empty”: when the sacred months ended, the Arabs went out to raid or travel and their houses were left empty. Others say it comes from the yellowing of the leaves in the season when it was named.',
                    'قيل سُمّي صفرًا من الصِّفر أي الخلاء، لأن العرب كانوا يخرجون بعد الأشهر الحرم للغزو أو السفر فتصفر بيوتهم. وقيل لاصفرار الأوراق في الموسم الذي سُمّي فيه.',
                    'On dit que Safar vient de sifr, « vide » : à la fin des mois sacrés, les Arabes partaient en razzia ou en voyage et leurs maisons restaient vides. D’autres disent qu’il vient du jaunissement des feuilles à la saison où il fut nommé.') }
            ]
        },
        {
            id: 'omen', icon: 'block', title: t('No bad luck in Safar', 'لا صفر', 'Pas de malchance en Safar'),
            blocks: [
                H('“No contagion (by itself), no evil omen, no hāma (the owl of death), and no Safar.”', '«لَا عَدْوَى، وَلَا طِيَرَةَ، وَلَا هَامَةَ، وَلَا صَفَرَ».', '« Pas de contagion (par elle-même), pas de mauvais présage, pas de hâma (la chouette de mort), et pas de Safar. »', t('Bukhari 5757 (Abu Hurayra)', 'البخاري ٥٧٥٧ (أبو هريرة)', 'Boukhari 5757 (Abou Hourayra)')),
                { p: t('He ﷺ cancelled the belief that Safar brings misfortune, along with all omens. Nothing happens by a month, a day, a bird or a number, but by the decree of Allah. So there is no harm in marrying, travelling or starting a project in Safar.',
                    'أبطل ﷺ اعتقاد أن صفرًا يجلب الشؤم، كما أبطل سائر الطيرة. فلا يقع شيء بشهر ولا يوم ولا طائر ولا رقم، وإنما بقدر الله. فلا حرج في الزواج أو السفر أو بدء الأعمال في صفر.',
                    'Il ﷺ a aboli la croyance que Safar porte malheur, avec tous les présages. Rien n’arrive par un mois, un jour, un oiseau ou un nombre, mais par le décret d’Allah. Il n’y a donc aucun mal à se marier, voyager ou commencer un projet en Safar.') },
                { links: [{ href: '/at-tawhid/', icon: 'looks_one', label: t('Tawhid and its opposite', 'التوحيد', 'Le tawhid et son contraire') }] }
            ]
        },
        {
            id: 'events', icon: 'history', title: t('Events in Safar', 'أحداث في صفر', 'Événements en Safar'),
            blocks: [
                { steps: [
                    { title: t('2 AH: al-Abwaʾ', '٢هـ: غزوة الأبواء', '2 H : al-Abwaʾ'), text: t('The first expedition the Prophet ﷺ led himself, also called Waddan; it ended in a treaty with Banu Damra, without fighting.', 'أول غزوة غزاها النبي ﷺ بنفسه، وتُسمّى ودّان، وانتهت بموادعة بني ضمرة دون قتال.', 'La première expédition menée par le Prophète ﷺ lui-même, aussi appelée Waddan ; elle se termina par un traité avec les Banou Damra, sans combat.') },
                    { title: t('4 AH: ar-Rajiʿ and Biʾr Maʿuna', '٤هـ: الرجيع وبئر معونة', '4 H : ar-Rajiʿ et Biʾr Maʿouna'), text: t('Two groups of Companions sent to teach the Quran were betrayed and killed; the Prophet ﷺ made qunut against the killers for a month.', 'غُدر بسريتين من الصحابة أُرسلوا ليعلّموا القرآن فقُتلوا، فقنت النبي ﷺ شهرًا يدعو على قاتليهم.', 'Deux groupes de Compagnons envoyés enseigner le Coran furent trahis et tués ; le Prophète ﷺ fit le qounout contre les meurtriers pendant un mois.') },
                    { title: t('11 AH: the last illness', '١١هـ: بدء مرض الوفاة', '11 H : la dernière maladie'), text: t('At the end of Safar the illness of the Prophet ﷺ began, from which he died in Rabiʿ al-Awwal.', 'في أواخر صفر بدأ مرض النبي ﷺ الذي توفي فيه في ربيع الأول.', 'À la fin de Safar commença la maladie du Prophète ﷺ, dont il mourut en Rabiʿ al-Awwal.') }
                ] }
            ]
        },
        {
            id: 'not', icon: 'gpp_bad', title: t('Not established', 'ما لا يثبت', 'Non établi'),
            blocks: [
                { list: [
                    t('The “last Wednesday of Safar” as a day of calamities, with a special prayer or bath to ward them off: it has no basis in the Quran or the Sunnah.', '«الأربعاء الأخير من صفر» يومًا تنزل فيه البلايا، بصلاة أو اغتسال خاص لدفعها: لا أصل له في الكتاب ولا السنة.', 'Le « dernier mercredi de Safar » comme jour de calamités, avec une prière ou un bain spécial pour les écarter : cela n’a aucun fondement dans le Coran ni la Sunna.'),
                    t('Avoiding weddings in Safar, or congratulating people at its end for having “survived” it.', 'تجنب الزواج في صفر، أو التهنئة بانقضائه كأنه نجاة.', 'Éviter les mariages en Safar, ou se féliciter à sa fin d’y avoir « survécu ».'),
                    t('Saying “Safar of good” to counter its bad luck: the month has no bad luck to counter.', 'قول «صفر الخير» ردًّا على شؤمه: فليس فيه شؤم يُردّ.', 'Dire « Safar du bien » pour contrer sa malchance : le mois n’a pas de malchance à contrer.')
                ] }
            ]
        },
        everyMonth(2)
    ]
};

makeGuideApp('shahrsafar', DOC, { ar: '٠٢ · شهر صفر', en: '02 · The month of Safar', fr: '02 · Le mois de Safar' }, { saveProgress });
