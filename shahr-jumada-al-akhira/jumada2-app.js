import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Jumada al-Akhira (6): the death of Abu Bakr, getting ready for Rajab, Shaʿban and Ramadan, and
// the duʿa “bless us in Rajab and Shaʿban”, which is weak. Hadith numbers checked in /api/hadith.

const DOC = {
    lead: t('Jumada al-Akhira is the sixth month, the last before the sacred Rajab. It is a good time to prepare for the season of Rajab, Shaʿban and Ramadan that follows.',
        'جمادى الآخرة هو الشهر السادس، وآخر شهر قبل رجب الحرام. وهو وقت حسن للاستعداد لموسم رجب وشعبان ورمضان الذي يليه.',
        'Joumada al-Akhira est le sixième mois, le dernier avant le mois sacré de Rajab. C’est un bon moment pour se préparer à la saison de Rajab, Chaʿban et Ramadan qui suit.'),
    sections: [
        {
            id: 'abubakr', icon: 'person', title: t('The death of Abu Bakr (13 AH)', 'وفاة أبي بكر (١٣هـ)', 'La mort d’Abou Bakr (13 H)'),
            blocks: [
                { p: t('Abu Bakr as-Siddiq, the first caliph, died in Jumada al-Akhira of the year 13, at sixty-three like the Prophet ﷺ, after a caliphate of about two years in which he held the Muslims together after the death of the Prophet ﷺ. He was buried beside him, and named ʿUmar after him.',
                    'توفي أبو بكر الصديق، الخليفة الأول، في جمادى الآخرة سنة ١٣هـ، عن ثلاث وستين سنة كالنبي ﷺ، بعد خلافة نحو سنتين جمع فيها المسلمين بعد وفاة النبي ﷺ. ودُفن بجواره، واستخلف عمر من بعده.',
                    'Abou Bakr as-Siddiq, le premier calife, mourut en Joumada al-Akhira de l’an 13, à soixante-trois ans comme le Prophète ﷺ, après un califat d’environ deux ans où il garda les musulmans unis après la mort du Prophète ﷺ. Il fut enterré à ses côtés, et désigna ʿOumar après lui.') }
            ]
        },
        {
            id: 'ready', icon: 'checklist', title: t('Getting ready for the season', 'الاستعداد للموسم', 'Se préparer à la saison'),
            blocks: [
                { list: [
                    t('Make up any fasts still owed from last Ramadan, before the rush of Shaʿban.', 'اقضِ ما عليك من صيام رمضان الماضي قبل زحمة شعبان.', 'Rattrape les jeûnes dus du dernier Ramadan, avant la hâte de Chaʿban.'),
                    t('Start a habit of fasting Mondays and Thursdays, so that Shaʿban and Ramadan come easy.', 'ابدأ بصيام الاثنين والخميس، ليسهل عليك شعبان ورمضان.', 'Commence à jeûner les lundis et jeudis, pour que Chaʿban et le Ramadan viennent facilement.'),
                    t('Set a Quran plan now: a daily portion that grows into a khatma in Ramadan.', 'ضع خطة للقرآن الآن: حزبًا يوميًّا ينمو إلى ختمة في رمضان.', 'Établis un plan de Coran maintenant : une portion quotidienne qui devient une khatma au Ramadan.')
                ] },
                { links: [{ href: '/shahr-rajab/', icon: 'dark_mode', label: t('The month of Rajab', 'شهر رجب', 'Le mois de Rajab') }, { href: '/ramadan-was-siyam/', icon: 'nights_stay', label: t('Ramadan and fasting', 'رمضان والصيام', 'Le Ramadan et le jeûne') }] }
            ]
        },
        {
            id: 'not', icon: 'gpp_bad', title: t('Not established', 'ما لا يثبت', 'Non établi'),
            blocks: [
                { p: t('The duʿa “O Allah, bless us in Rajab and Shaʿban, and let us reach Ramadan” is reported with a weak chain. Asking Allah to let you reach Ramadan in your own words is good; only do not attribute this wording to the Prophet ﷺ.',
                    'دعاء «اللهم بارك لنا في رجب وشعبان وبلّغنا رمضان» رُوي بإسناد ضعيف. وسؤال الله بلوغ رمضان بكلماتك حسن، لكن لا تنسب هذا اللفظ إلى النبي ﷺ.',
                    'L’invocation « Ô Allah, bénis-nous en Rajab et Chaʿban, et fais-nous atteindre le Ramadan » est rapportée avec une chaîne faible. Demander à Allah d’atteindre le Ramadan avec tes propres mots est bien ; seulement, n’attribue pas cette formule au Prophète ﷺ.') },
                { links: [{ href: '/ahadith-la-tasihh/', icon: 'gpp_bad', label: t('Hadiths that are not authentic', 'أحاديث لا تصح', 'Hadiths non authentiques') }] }
            ]
        },
        everyMonth(6)
    ]
};

makeGuideApp('jumada2', DOC, { ar: '٠٦ · شهر جمادى الآخرة', en: '06 · The month of Jumada al-Akhira', fr: '06 · Le mois de Joumada al-Akhira' }, { saveProgress });
