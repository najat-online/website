import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Virtues of surahs and verses: what is authentic (with references), and well-known virtues that are not. Hadith
// numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const C = (icon, title, text) => ({ icon, title, text });

const DOC = {
    lead: t('All the Quran is the word of Allah and every letter carries reward, but the Prophet ﷺ singled out some surahs and verses. Here are the virtues that are authentic, and some that people repeat but are not.',
        'القرآن كله كلام الله وكل حرف منه بحسنة، لكن النبي ﷺ خصّ بعض السور والآيات بفضل. هذه الفضائل الثابتة، وبعض ما يتناقله الناس ولا يصح.',
        'Tout le Coran est la parole d’Allah et chaque lettre porte une récompense, mais le Prophète ﷺ a distingué certaines sourates et certains versets. Voici les mérites authentiques, et quelques-uns que l’on répète mais qui ne le sont pas.'),
    sections: [
        {
            id: 'surahs', icon: 'verified', title: t('Surahs with an authentic virtue', 'سور ثبت فضلها', 'Sourates au mérite authentique'),
            blocks: [
                { cards: [
                    C('looks_one', t('Al-Fatiha', 'الفاتحة', 'Al-Fatiha'), t('The greatest surah in the Quran, the seven oft-repeated (Bukhari 4474).', 'أعظم سورة في القرآن، السبع المثاني (البخاري ٤٤٧٤).', 'La plus grande sourate du Coran, les sept répétés (Boukhari 4474).')),
                    C('wb_sunny', t('Al-Baqara and Al ʿImran', 'البقرة وآل عمران', 'Al-Baqara et Al ʿImran'), t('“The two radiant ones”: they come on the Day of Resurrection like two clouds, pleading for their companions (Muslim 804). Shaytan flees a house where al-Baqara is recited (Muslim 780).', '«الزهراوان» تأتيان يوم القيامة كأنهما غمامتان تحاجّان عن صاحبهما (مسلم ٨٠٤)، والشيطان ينفر من البيت الذي تُقرأ فيه البقرة (مسلم ٧٨٠).', '« Les deux radieuses » : elles viennent au Jour de la Résurrection comme deux nuages, plaidant pour leurs compagnons (Mouslim 804). Le Chaytan fuit une maison où l’on récite al-Baqara (Mouslim 780).')),
                    C('landscape', t('Al-Kahf', 'الكهف', 'Al-Kahf'), t('Whoever memorises its first ten verses is protected from the Dajjal (Muslim 809). Reciting it on Friday is light between the two Fridays (al-Hakim; graded sahih by al-Albani).', 'من حفظ عشر آيات من أولها عُصم من الدجال (مسلم ٨٠٩)، وقراءتها يوم الجمعة نور ما بين الجمعتين (الحاكم، وصححه الألباني).', 'Celui qui mémorise ses dix premiers versets est protégé du Dajjal (Mouslim 809). La réciter le vendredi est une lumière entre les deux vendredis (al-Hakim ; jugé sahih par al-Albani).')),
                    C('shield_moon', t('Al-Mulk', 'الملك', 'Al-Moulk'), t('“A surah of thirty verses interceded for a man until he was forgiven” (Tirmidhi 2891, hasan).', '«سورة من القرآن ثلاثون آية شفعت لرجل حتى غُفر له» (الترمذي ٢٨٩١، حسن).', '« Une sourate de trente versets a intercédé pour un homme jusqu’à ce qu’il soit pardonné » (Tirmidhi 2891, hasan).')),
                    C('star', t('Al-Ikhlas', 'الإخلاص', 'Al-Ikhlas'), t('“It equals a third of the Quran” (Bukhari 5013).', '«إِنَّهَا لَتَعْدِلُ ثُلُثَ الْقُرْآنِ» (البخاري ٥٠١٣).', '« Elle équivaut à un tiers du Coran » (Boukhari 5013).')),
                    C('shield', t('Al-Falaq and an-Nas', 'الفلق والناس', 'Al-Falaq et an-Nas'), t('“Verses revealed tonight, the like of which were never seen” (Muslim 814); recited for protection morning, evening and at night (Bukhari 5016).', '«آيات أُنزلت الليلة لم يُرَ مثلهن قط» (مسلم ٨١٤)، ويُقرأن للتحصين صباحًا ومساءً وعند النوم (البخاري ٥٠١٦).', '« Des versets révélés cette nuit, dont on n’a jamais vu de pareils » (Mouslim 814) ; récités pour la protection matin, soir et la nuit (Boukhari 5016).'))
                ] }
            ]
        },
        {
            id: 'verses', icon: 'format_quote', title: t('Verses with an authentic virtue', 'آيات ثبت فضلها', 'Versets au mérite authentique'),
            blocks: [
                { cards: [
                    C('shield', t('Ayat al-Kursi (2:255)', 'آية الكرسي (البقرة ٢٥٥)', 'Le verset du Trône (2:255)'), t('The greatest verse in the Book of Allah (Muslim 810).', 'أعظم آية في كتاب الله (مسلم ٨١٠).', 'Le plus grand verset du Livre d’Allah (Mouslim 810).')),
                    C('bedtime', t('The last two verses of al-Baqara', 'خواتيم البقرة', 'Les deux derniers versets d’al-Baqara'), t('“Whoever recites them at night, they suffice him” (Bukhari 5009).', '«مَنْ قَرَأَ بِالْآيَتَيْنِ مِنْ آخِرِ سُورَةِ الْبَقَرَةِ فِي لَيْلَةٍ كَفَتَاهُ» (البخاري ٥٠٠٩).', '« Celui qui les récite la nuit, ils lui suffisent » (Boukhari 5009).'))
                ] },
                { links: [{ href: '/tafsir-ayat-al-kursi/', icon: 'shield', label: t('Ayat al-Kursi explained', 'تفسير آية الكرسي', 'Le verset du Trône expliqué') }, { href: '/surat-al-kahf/', icon: 'landscape', label: t('Surah al-Kahf on Friday', 'سورة الكهف يوم الجمعة', 'Sourate al-Kahf le vendredi') }] }
            ]
        },
        {
            id: 'weak', icon: 'gpp_bad', title: t('Repeated, but not authentic', 'متداولة ولا تصح', 'Répétés, mais non authentiques'),
            blocks: [
                { p: t('These surahs are part of the Quran and reciting them is good like all the Quran; only the particular virtue below is not proven.', 'هذه السور من القرآن وقراءتها خير كسائره، وإنما الذي لا يثبت هو الفضل الخاص المذكور.', 'Ces sourates font partie du Coran et les réciter est un bien comme tout le Coran ; seul le mérite particulier ci-dessous n’est pas établi.') },
                { qa: [
                    { q: t('“Yasin is the heart of the Quran.”', '«يس قلب القرآن».', '« Yasin est le cœur du Coran. »'), a: t('At-Tirmidhi narrated it (2887) and himself called it gharib; its chain has an unknown narrator, and it was judged weak. Reciting Yasin over the dying is also from weak narrations.', 'رواه الترمذي (٢٨٨٧) وقال: غريب، وفي إسناده مجهول، وضُعّف. وكذلك قراءتها على المحتضر من روايات ضعيفة.', 'At-Tirmidhi l’a rapporté (2887) en le disant gharib ; sa chaîne contient un inconnu, et il a été jugé faible. Réciter Yasin sur le mourant vient aussi de récits faibles.') },
                    { q: t('Al-Waqiʿa every night keeps poverty away.', 'سورة الواقعة كل ليلة تمنع الفقر.', 'Al-Waqiʿa chaque nuit éloigne la pauvreté.'), a: t('Weak according to Ahmad, Abu Hatim and others.', 'ضعّفه أحمد وأبو حاتم وغيرهما.', 'Jugé faible par Ahmad, Abou Hatim et d’autres.') },
                    { q: t('Az-Zalzala equals half the Quran; al-Kafirun a quarter.', 'الزلزلة تعدل نصف القرآن، والكافرون ربعه.', 'Az-Zalzala vaut la moitié du Coran ; al-Kafiroun un quart.'), a: t('The narrations are weak. What is authentic in this sense is al-Ikhlas, a third.', 'رواياتها ضعيفة، والثابت في هذا الباب الإخلاص تعدل الثلث.', 'Les récits sont faibles. Ce qui est authentique dans ce sens, c’est al-Ikhlas, un tiers.') },
                    { q: t('Ad-Dukhan on the night of Friday, with 70,000 angels asking forgiveness.', 'الدخان ليلة الجمعة يستغفر له سبعون ألف ملك.', 'Ad-Doukhan la nuit du vendredi, avec 70 000 anges qui demandent pardon.'), a: t('Very weak, as at-Tirmidhi himself pointed out.', 'ضعيف جدًا، وأشار الترمذي نفسه إلى ضعفه.', 'Très faible, comme at-Tirmidhi lui-même l’a signalé.') }
                ] },
                { links: [{ href: '/ahadith-la-tasihh/', icon: 'gpp_bad', label: t('Hadiths that are not authentic', 'أحاديث لا تصح', 'Hadiths non authentiques') }] }
            ]
        }
    ]
};

makeGuideApp('fadail', DOC, { ar: 'فضائل السور والآيات', en: 'Virtues of surahs and verses', fr: 'Les mérites des sourates et versets' }, { saveProgress });
