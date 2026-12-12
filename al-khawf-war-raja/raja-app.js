import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Fear and hope: the two wings of the believer, the mercy of Allah, the fear that leads to action, the balance
// between them, and good thoughts of Allah at death. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The believer flies to Allah with two wings: fear that stops him from sin, and hope that keeps him from despair. One wing alone, and he falls.',
        'يطير المؤمن إلى الله بجناحين: خوف يمنعه من المعصية، ورجاء يحفظه من اليأس. وبجناح واحد يسقط.',
        'Le croyant vole vers Allah avec deux ailes : la crainte qui le retient du péché, et l’espoir qui le garde du désespoir. Avec une seule aile, il tombe.'),
    sections: [
        {
            id: 'both', icon: 'balance', title: t('The two wings', 'الجناحان', 'Les deux ailes'),
            blocks: [
                { verse: [15, 49, 50] },
                H('“If the believer knew what punishment is with Allah, no one would hope for His Paradise; and if the disbeliever knew what mercy is with Allah, no one would despair of His Paradise.”',
                    '«لَوْ يَعْلَمُ الْمُؤْمِنُ مَا عِنْدَ اللَّهِ مِنَ الْعُقُوبَةِ مَا طَمِعَ بِجَنَّتِهِ أَحَدٌ، وَلَوْ يَعْلَمُ الْكَافِرُ مَا عِنْدَ اللَّهِ مِنَ الرَّحْمَةِ مَا قَنِطَ مِنْ جَنَّتِهِ أَحَدٌ».',
                    '« Si le croyant savait quel châtiment est auprès d’Allah, nul n’espérerait Son Paradis ; et si le mécréant savait quelle miséricorde est auprès d’Allah, nul ne désespérerait de Son Paradis. »',
                    t('Muslim 2755', 'مسلم ٢٧٥٥', 'Mouslim 2755')),
                { p: t('Those they call upon “seek the means to their Lord… they hope for His mercy and fear His punishment” (17:57).', 'والذين يدعونهم «يَبْتَغُونَ إِلَىٰ رَبِّهِمُ الْوَسِيلَةَ… وَيَرْجُونَ رَحْمَتَهُ وَيَخَافُونَ عَذَابَهُ» (الإسراء: ٥٧).', 'Ceux qu’ils invoquent « cherchent le moyen d’atteindre leur Seigneur… espèrent Sa miséricorde et craignent Son châtiment » (17:57).') }
            ]
        },
        {
            id: 'hope', icon: 'wb_sunny', title: t('Hope', 'الرجاء', 'L’espoir'),
            blocks: [
                { verse: [39, 53, 53] },
                H('“Allah made mercy one hundred parts. He kept ninety-nine with Him and sent down one part to the earth; from that one part creatures show mercy to one another, so that the mare lifts her hoof from her foal for fear of hurting it.”',
                    '«جَعَلَ اللَّهُ الرَّحْمَةَ مِائَةَ جُزْءٍ، فَأَمْسَكَ عِنْدَهُ تِسْعَةً وَتِسْعِينَ جُزْءًا، وَأَنْزَلَ فِي الْأَرْضِ جُزْءًا وَاحِدًا، فَمِنْ ذَلِكَ الْجُزْءِ يَتَرَاحَمُ الْخَلْقُ، حَتَّى تَرْفَعَ الْفَرَسُ حَافِرَهَا عَنْ وَلَدِهَا خَشْيَةَ أَنْ تُصِيبَهُ».',
                    '« Allah a fait la miséricorde en cent parts. Il en a gardé quatre-vingt-dix-neuf auprès de Lui et en a fait descendre une sur terre ; par cette part les créatures se font miséricorde, au point que la jument lève son sabot de son poulain de peur de le blesser. »',
                    t('Bukhari 6000', 'البخاري ٦٠٠٠', 'Boukhari 6000')),
                H('Allah said: “I am as My servant thinks of Me, and I am with him when he remembers Me.”',
                    'قال الله تعالى: «أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي».',
                    'Allah a dit : « Je suis tel que Mon serviteur pense de Moi, et Je suis avec lui quand il se souvient de Moi. »',
                    t('Bukhari 7405', 'البخاري ٧٤٠٥', 'Boukhari 7405')),
                { tip: t('True hope works: whoever hopes for a harvest sows. Hope without deeds is wishful thinking.', 'والرجاء الصادق يعمل: من رجا الحصاد زرع. والرجاء بلا عمل أمانيّ.', 'L’espoir véritable agit : qui espère la récolte sème. L’espoir sans œuvres n’est qu’illusion.') }
            ]
        },
        {
            id: 'fear', icon: 'warning', title: t('Fear', 'الخوف', 'La crainte'),
            blocks: [
                { verse: [79, 40, 41] },
                { p: t('Praiseworthy fear is the one that stops you from sin and drives you to repent; what makes you despair of Allah’s mercy is from Shaytan.', 'والخوف المحمود ما حجزك عن المعصية وحملك على التوبة، وما أيأسك من رحمة الله فمن الشيطان.', 'La crainte louable est celle qui te retient du péché et te pousse au repentir ; ce qui te fait désespérer de la miséricorde d’Allah vient de Satan.') },
                { list: [
                    t('In health and ease, let fear be a little stronger, so that you do not grow careless.', 'في الصحة والرخاء: ليغلب الخوف قليلًا، كي لا تغفل.', 'Dans la santé et l’aisance, que la crainte l’emporte un peu, pour ne pas devenir insouciant.'),
                    t('In illness, hardship and at the end of life, let hope be stronger.', 'وفي المرض والشدة وعند الموت: ليغلب الرجاء.', 'Dans la maladie, l’épreuve et à la fin de la vie, que l’espoir l’emporte.')
                ] }
            ]
        },
        {
            id: 'death', icon: 'favorite', title: t('At the end', 'عند الموت', 'À la fin'),
            blocks: [
                H('“Let none of you die except while thinking well of Allah.”',
                    '«لَا يَمُوتَنَّ أَحَدُكُمْ إِلَّا وَهُوَ يُحْسِنُ الظَّنَّ بِاللَّهِ».',
                    '« Que nul d’entre vous ne meure sans penser du bien d’Allah. »',
                    t('Muslim 2877', 'مسلم ٢٨٧٧', 'Mouslim 2877')),
                H('He ﷺ visited a dying young man and asked: “How do you find yourself?” He said: “I hope in Allah, and I fear my sins.” He said: “These two never come together in the heart of a servant in such a moment without Allah giving him what he hopes and securing him from what he fears.”',
                    'دخل ﷺ على شاب وهو في الموت فقال: «كَيْفَ تَجِدُكَ؟» قال: أرجو الله يا رسول الله، وإني أخاف ذنوبي. فقال: «لَا يَجْتَمِعَانِ فِي قَلْبِ عَبْدٍ فِي مِثْلِ هَذَا الْمَوْطِنِ إِلَّا أَعْطَاهُ اللَّهُ مَا يَرْجُو، وَآمَنَهُ مِمَّا يَخَافُ».',
                    'Il ﷺ rendit visite à un jeune mourant et demanda : « Comment te sens-tu ? » Il dit : « J’espère en Allah, et je crains mes péchés. » Il dit : « Ces deux choses ne se réunissent jamais dans le cœur d’un serviteur en un tel moment sans qu’Allah lui donne ce qu’il espère et le préserve de ce qu’il craint. »',
                    t('al-Tirmidhi 983, graded hasan by al-Albani', 'الترمذي ٩٨٣، وحسّنه الألباني', 'at-Tirmidhi 983, jugé hasan par al-Albani')),
                { links: [
                    { href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') },
                    { href: '/al-janna-wan-nar/', icon: 'park', label: t('Paradise and the Fire', 'الجنة والنار', 'Le Paradis et le Feu') }
                ] }
            ]
        }
    ]
};

makeGuideApp('raja', DOC, { ar: 'الخوف والرجاء', en: 'Fear and hope', fr: 'La crainte et l’espoir' }, { saveProgress });
