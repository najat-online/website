import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Visiting the sick (عيادة المريض): why — «I was ill and you did not visit Me» (Muslim 2569) — its reward (Muslim
// 2568, al-Tirmidhi 969), a right of the Muslim (Bukhari 1240), and how: the duʿas (Bukhari 5662, 3616; Abu Dawud 3106).
const DOC = {
    lead: t('Why visit the sick? Because in visiting him, you find Allah with him.',
        'لماذا نعود المريض؟ لأنك إن عدته وجدت الله عنده.',
        'Pourquoi visiter le malade ? Parce qu’en le visitant, tu trouves Allah auprès de lui.'),
    sections: [
        {
            id: 'why', icon: 'favorite', title: t('“You would have found Me with him”', '«لوجدتني عنده»', '« Tu M’aurais trouvé auprès de lui »'),
            blocks: [
                { hadith: { text: t('“Allah will say on the Day of Resurrection: O son of Adam, I was ill and you did not visit Me. He will say: My Lord, how could I visit You, when You are the Lord of the worlds? He will say: Did you not know that My servant so-and-so was ill and you did not visit him? Did you not know that had you visited him, you would have found Me with him?”',
                    '«إِنَّ اللَّهَ عَزَّ وَجَلَّ يَقُولُ يَوْمَ الْقِيَامَةِ: يَا ابْنَ آدَمَ، مَرِضْتُ فَلَمْ تَعُدْنِي، قَالَ: يَا رَبِّ، كَيْفَ أَعُودُكَ وَأَنْتَ رَبُّ الْعَالَمِينَ؟ قَالَ: أَمَا عَلِمْتَ أَنَّ عَبْدِي فُلَانًا مَرِضَ فَلَمْ تَعُدْهُ؟ أَمَا عَلِمْتَ أَنَّكَ لَوْ عُدْتَهُ لَوَجَدْتَنِي عِنْدَهُ؟».',
                    '« Allah dira au Jour de la Résurrection : Ô fils d’Adam, J’étais malade et tu ne M’as pas visité. Il dira : Seigneur, comment Te visiterais-je, alors que Tu es le Seigneur des mondes ? Il dira : Ne savais-tu pas que Mon serviteur un tel était malade et que tu ne l’as pas visité ? Ne savais-tu pas que si tu l’avais visité, tu M’aurais trouvé auprès de lui ? »'),
                    ref: t('Muslim 2569 (Abu Hurayra), a hadith qudsi', 'مسلم ٢٥٦٩ (أبو هريرة)، حديث قدسي', 'Mouslim 2569 (Abou Hourayra), hadith qoudsi') } },
                { p: t('Allah is near the broken-hearted and the sick: His mercy, His care and His reward are there. Whoever visits the sick comes to a place where Allah is near.',
                    'الله قريب من المنكسرة قلوبهم ومن المريض: رحمته ولطفه وثوابه عنده، فمن عاده أتى موضعاً الله فيه قريب.',
                    'Allah est proche des cœurs brisés et du malade : Sa miséricorde, Sa bienveillance et Sa récompense sont là. Qui visite le malade vient là où Allah est proche.') }
            ]
        },
        {
            id: 'reward', icon: 'workspace_premium', title: t('Its reward', 'أجرها', 'Sa récompense'),
            blocks: [
                { list: [
                    t('“Whoever visits a sick person remains in the harvest of Paradise until he returns” (Muslim 2568).', '«مَنْ عَادَ مَرِيضًا لَمْ يَزَلْ فِي خُرْفَةِ الْجَنَّةِ حَتَّى يَرْجِعَ» (مسلم ٢٥٦٨).', '« Qui visite un malade ne cesse d’être dans les vergers du Paradis jusqu’à son retour » (Mouslim 2568).'),
                    t('“No Muslim visits a Muslim in the morning but seventy thousand angels pray for him until evening, and in the evening until morning” (al-Tirmidhi 969).', '«مَا مِنْ مُسْلِمٍ يَعُودُ مُسْلِمًا غُدْوَةً إِلَّا صَلَّى عَلَيْهِ سَبْعُونَ أَلْفَ مَلَكٍ حَتَّى يُمْسِيَ…» (الترمذي ٩٦٩).', '« Aucun musulman ne visite un musulman le matin sans que soixante-dix mille anges prient pour lui jusqu’au soir, et le soir jusqu’au matin » (at-Tirmidhi 969).'),
                    t('One of the five rights of a Muslim over a Muslim (Bukhari 1240).', 'من حقوق المسلم على المسلم الخمسة (البخاري ١٢٤٠).', 'L’un des cinq droits du musulman sur le musulman (Boukhari 1240).')
                ] }
            ]
        },
        {
            id: 'how', icon: 'format_list_numbered', title: t('How to visit', 'آداب العيادة', 'Comment visiter'),
            blocks: [
                { steps: [
                    { title: t('Choose a good time, keep it short', 'اختر الوقت وخفّف الجلوس', 'Choisis le moment, reste peu'), text: t('Unless he wishes you to stay; do not tire him or his family.', 'إلا أن يحب ذلك، ولا تُثقل عليه ولا على أهله.', 'Sauf s’il souhaite que tu restes ; ne le fatigue pas, ni sa famille.') },
                    { title: t('Comfort him', 'طمئنه', 'Rassure-le'), text: t('Say what the Prophet ﷺ said: «La baʾs, tahurun in shaʾ Allah» — no harm, a purification, if Allah wills (Bukhari 3616).', 'قل ما كان يقوله النبي ﷺ: «لا بأس، طهور إن شاء الله» (البخاري ٣٦١٦).', 'Dis ce que disait le Prophète ﷺ : « La baʾs, tahouroun in chaʾ Allah » — pas de mal, une purification, si Allah le veut (Boukhari 3616).') },
                    { title: t('Pray for him seven times', 'ادعُ له سبعاً', 'Invoque pour lui sept fois'), text: t('«Asʾalu Allaha al-ʿAzim, Rabba al-ʿArshi al-ʿAzim, an yashfiyak» — I ask Allah the Mighty, Lord of the mighty Throne, to cure you (Abu Dawud 3106, al-Tirmidhi 2083).', '«أسأل الله العظيم، رب العرش العظيم، أن يشفيك» سبع مرات (أبو داود ٣١٠٦، الترمذي ٢٠٨٣).', '« Asʾalou Allaha al-ʿAzim, Rabba al-ʿArchi al-ʿAzim, an yachfiyak » — je demande à Allah l’Immense, Seigneur du Trône immense, de te guérir (Abou Daoud 3106, at-Tirmidhi 2083).') },
                    { title: t('Or the ruqya of the Prophet ﷺ', 'أو رقية النبي ﷺ', 'Ou la roqya du Prophète ﷺ'), text: t('«Allahumma Rabba-n-nas, adhhibi-l-baʾs, ishfi anta-sh-Shafi, la shifaʾa illa shifaʾuk, shifaʾan la yughadiru saqama» (Bukhari 5675).', '«اللهم رب الناس، أذهب البأس، اشفِ أنت الشافي، لا شفاء إلا شفاؤك، شفاءً لا يغادر سقماً» (البخاري ٥٦٧٥).', '« Allahoumma Rabba-n-nas, adhhibi-l-baʾs, ichfi anta-ch-Chafi, la chifaʾa illa chifaʾouk, chifaʾan la youghadirou saqama » (Boukhari 5675).') },
                    { title: t('Remind gently and help', 'ذكّر برفق وأعِن', 'Rappelle avec douceur et aide'), text: t('Of patience and hope in Allah; ask what he needs, and help his family.', 'بالصبر وحسن الظن بالله، واسأل عن حاجته، وأعِن أهله.', 'La patience et l’espoir en Allah ; demande ce dont il a besoin, et aide sa famille.') },
                    { title: t('Visit the non-Muslim too', 'وعُد غير المسلم', 'Visite aussi le non-musulman'), text: t('The Prophet ﷺ visited a sick Jewish boy who served him (Bukhari 1356).', 'عاد النبي ﷺ غلاماً يهودياً كان يخدمه (البخاري ١٣٥٦).', 'Le Prophète ﷺ visita un garçon juif malade qui le servait (Boukhari 1356).') }
                ] },
                { links: [{ href: '/al-marid/', icon: 'sick', label: t('When you are ill', 'إذا مرضت', 'Quand tu es malade') }, { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('Ruqya', 'الرقية', 'La roqya') }] }
            ]
        }
    ]
};

makeGuideApp('iyada', DOC, { ar: 'عيادة المريض', en: 'Visiting the sick', fr: 'Visiter le malade' }, { saveProgress });
