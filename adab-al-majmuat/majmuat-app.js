import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Group chats (family, school, mosque, work): checking before forwarding, backbiting, private messages and
// screenshots, hours and noise, men and women in groups. Hadith numbers checked in /api/hadith; Muslim by ʿAbd
// al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A group chat is a gathering: what is said there is said before many, written, and forwarded. The manners of the tongue and of the majlis apply, and more.',
        'المجموعة مجلس: ما يُقال فيه يُقال أمام كثيرين، ويُكتب، ويُعاد نشره. فآداب اللسان والمجالس تنطبق عليها، وأكثر.',
        'Un groupe de discussion est une assemblée : ce qui s’y dit se dit devant beaucoup, par écrit, et se transfère. Les règles de la langue et de l’assemblée s’y appliquent, et davantage.'),
    sections: [
        {
            id: 'check', icon: 'fact_check', title: t('Check before you forward', 'تثبّت قبل أن تنشر', 'Vérifie avant de transférer'),
            blocks: [
                { verse: [49, 6, 6] },
                H('“It is enough of a lie for a man to repeat everything he hears.”', '«كَفَى بِالْمَرْءِ كَذِبًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ».', '« Il suffit comme mensonge à un homme de répéter tout ce qu’il entend. »', t('Abu Dawud 4992 (Abu Hurayra)', 'أبو داود ٤٩٩٢ (أبو هريرة)', 'Abou Daoud 4992 (Abou Hourayra)')),
                { list: [
                    t('A “hadith” without a source: check it before sending, or do not send.', '«حديث» بلا مصدر: تحقّق منه قبل الإرسال، أو لا ترسله.', 'Un « hadith » sans source : vérifie avant d’envoyer, ou n’envoie pas.'),
                    t('“Send this to ten people or…”: chain messages are not from the religion.', '«أرسلها لعشرة وإلا…»: رسائل السلسلة ليست من الدين.', '« Envoie ça à dix personnes sinon… » : les messages en chaîne ne font pas partie de la religion.'),
                    t('News of deaths, illnesses and scandals: confirm, and think of the family.', 'أخبار الوفاة والمرض والفضائح: تأكّد، وفكّر في أهلها.', 'Annonces de décès, de maladies et de scandales : confirme, et pense à la famille.')
                ] },
                { links: [{ href: '/ahadith-la-tasihh/', icon: 'gpp_bad', label: t('Hadiths that are not authentic', 'أحاديث لا تصح', 'Hadiths non authentiques') }] }
            ]
        },
        {
            id: 'tongue', icon: 'record_voice_over', title: t('The tongue, in writing', 'اللسان مكتوبًا', 'La langue, par écrit'),
            blocks: [
                H('“Do you know what backbiting is? … Your mentioning your brother with what he dislikes.”', '«أَتَدْرُونَ مَا الْغِيبَةُ؟ … ذِكْرُكَ أَخَاكَ بِمَا يَكْرَهُ».', '« Savez-vous ce qu’est la médisance ? … C’est mentionner ton frère avec ce qu’il déteste. »', t('Muslim 2589 (Abu Hurayra)', 'مسلم ٢٥٨٩ (أبو هريرة)', 'Mouslim 2589 (Abou Hourayra)')),
                H('“A servant may say a word without thinking about it, and by it slip into the Fire further than the distance between east and west.”', '«إِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مَا يَتَبَيَّنُ فِيهَا، يَزِلُّ بِهَا فِي النَّارِ أَبْعَدَ مِمَّا بَيْنَ الْمَشْرِقِ».', '« Le serviteur peut dire une parole sans y réfléchir, et par elle glisser dans le Feu plus loin que la distance entre l’orient et l’occident. »', t('Bukhari 6477 (Abu Hurayra)', 'البخاري ٦٤٧٧ (أبو هريرة)', 'Boukhari 6477 (Abou Hourayra)')),
                { list: [
                    t('No mocking stickers or memes about a member.', 'لا ملصقات ولا صور ساخرة من أحد الأعضاء.', 'Pas d’autocollants ni de mèmes moqueurs sur un membre.'),
                    t('Disagree in private, not before the whole family.', 'اختلف في الخاص لا أمام العائلة كلها.', 'Exprime ton désaccord en privé, pas devant toute la famille.'),
                    t('Leave politely, without a dramatic exit message.', 'إن غادرت فبلطف، بلا رسالة خروج مثيرة.', 'Si tu pars, pars poliment, sans message de sortie dramatique.')
                ] }
            ]
        },
        {
            id: 'privacy', icon: 'lock', title: t('Privacy', 'الخصوصية', 'La vie privée'),
            blocks: [
                H('“When a man tells you something and then looks around, it is a trust.”', '«إِذَا حَدَّثَ الرَّجُلُ بِالْحَدِيثِ ثُمَّ الْتَفَتَ فَهِيَ أَمَانَةٌ».', '« Quand un homme te raconte quelque chose puis regarde autour de lui, c’est un dépôt. »', t('Abu Dawud 4868 (Jabir)', 'أبو داود ٤٨٦٨ (جابر)', 'Abou Daoud 4868 (Jabir)')),
                { list: [
                    t('Do not post a private message, a screenshot or someone’s photo without permission — especially women’s photos.', 'لا تنشر رسالة خاصة أو صورة شاشة أو صورة أحد بلا إذن، ولا سيما صور النساء.', 'Ne publie pas un message privé, une capture d’écran ou la photo de quelqu’un sans permission — surtout les photos de femmes.'),
                    t('Do not add someone to a group without asking.', 'لا تُضِف أحدًا إلى مجموعة دون استئذانه.', 'N’ajoute personne à un groupe sans le lui demander.')
                ] }
            ]
        },
        {
            id: 'manners', icon: 'schedule', title: t('Hours and noise', 'الأوقات والإكثار', 'Les heures et le bruit'),
            blocks: [
                H('“Part of the excellence of a person’s Islam is leaving what does not concern him.”', '«مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ».', '« Fait partie de l’excellence de l’islam d’une personne qu’elle délaisse ce qui ne la regarde pas. »', t('Tirmidhi 2317 (Abu Hurayra)', 'الترمذي ٢٣١٧ (أبو هريرة)', 'Tirmidhi 2317 (Abou Hourayra)')),
                { list: [
                    t('No messages late at night or during prayer times in a large group.', 'لا رسائل في آخر الليل أو أوقات الصلاة في مجموعة كبيرة.', 'Pas de messages tard le soir ou aux heures de prière dans un grand groupe.'),
                    t('Stay on topic: the school group is for the school.', 'التزم بموضوع المجموعة: مجموعة المدرسة للمدرسة.', 'Reste dans le sujet : le groupe de l’école est pour l’école.'),
                    t('Short voice notes, or text; not twenty messages in a row.', 'رسائل صوتية قصيرة أو نصّ، لا عشرون رسالة متتالية.', 'Des messages vocaux courts, ou du texte ; pas vingt messages d’affilée.')
                ] }
            ]
        },
        {
            id: 'mixed', icon: 'groups', title: t('Men and women', 'الرجال والنساء', 'Hommes et femmes'),
            blocks: [
                { list: [
                    t('In mixed groups, speak as you would in a public, respectful gathering: no jokes, no private chats with non-mahrams.', 'في المجموعات المختلطة تكلّم كما في مجلس عام محترم: لا مزاح، ولا محادثات خاصة مع غير المحارم.', 'Dans les groupes mixtes, parle comme dans une assemblée publique et respectueuse : pas de plaisanteries, pas de discussions privées avec des non-mahrams.'),
                    t('Gentle firmness in speech, without softness (33:32).', 'قول معروف بلا خضوع (الأحزاب ٣٢).', 'Une parole convenable, sans complaisance dans le ton (33:32).')
                ] },
                { links: [
                    { href: '/hifz-al-lisan/', icon: 'record_voice_over', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') },
                    { href: '/adab-al-majlis/', icon: 'chair', label: t('Etiquette of gatherings', 'آداب المجلس', 'Les règles de l’assemblée') },
                    { href: '/adab-al-hatif/', icon: 'smartphone', label: t('Etiquette of the phone', 'آداب الهاتف', 'Les règles du téléphone') }
                ] }
            ]
        }
    ]
};

makeGuideApp('majmuat', DOC, { ar: 'آداب المجموعات', en: 'Group chat etiquette', fr: 'Les règles des groupes de discussion' }, { saveProgress });
