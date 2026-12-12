import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The prayer of repentance: Abu Bakr's hadith (Abu Dawud 1521, al-Tirmidhi 406) and 3:135, with the conditions of
// repentance and the door that stays open (Muslim 2759, 2703).
const DOC = {
    lead: t('After a sin, purify yourself, pray two rakʿas and ask Allah’s forgiveness: He forgives.',
        'بعد الذنب: تطهّر، وصلِّ ركعتين، واستغفر الله، فإنه يغفر.',
        'Après un péché, purifie-toi, prie deux rakʿas et demande pardon à Allah : Il pardonne.'),
    sections: [
        {
            id: 'hadith', icon: 'water_drop', title: t('Two rakʿas after a sin', 'ركعتان بعد الذنب', 'Deux rakʿas après un péché'),
            blocks: [
                { hadith: { text: t('“There is no man who commits a sin, then rises, purifies himself, prays, then asks Allah’s forgiveness, but Allah forgives him.” Then he recited: “And those who, when they commit an immorality or wrong themselves, remember Allah and seek forgiveness for their sins” (3:135).', '«مَا مِنْ رَجُلٍ يُذْنِبُ ذَنْبًا ثُمَّ يَقُومُ فَيَتَطَهَّرُ ثُمَّ يُصَلِّي ثُمَّ يَسْتَغْفِرُ اللَّهَ إِلَّا غَفَرَ اللَّهُ لَهُ»، ثم قرأ: ﴿وَالَّذِينَ إِذَا فَعَلُوا فَاحِشَةً أَوْ ظَلَمُوا أَنْفُسَهُمْ ذَكَرُوا اللَّهَ فَاسْتَغْفَرُوا لِذُنُوبِهِمْ﴾ (آل عمران: ١٣٥).', '« Il n’est pas d’homme qui commet un péché, puis se lève, se purifie, prie, puis demande pardon à Allah, sans qu’Allah ne lui pardonne. » Puis il récita : « Et ceux qui, lorsqu’ils commettent une turpitude ou se font du tort, se souviennent d’Allah et demandent pardon pour leurs péchés » (3:135).'), ref: t('Abu Dawud 1521, al-Tirmidhi 406 (Abu Bakr)', 'أبو داود ١٥٢١، الترمذي ٤٠٦ (أبو بكر)', 'Abou Daoud 1521, at-Tirmidhi 406 (Abou Bakr)') } }
            ]
        },
        {
            id: 'conditions', icon: 'checklist', title: t('A true repentance', 'التوبة النصوح', 'Un repentir sincère'),
            blocks: [
                { steps: [
                    { title: t('Leave the sin', 'الإقلاع عن الذنب', 'Quitter le péché'), text: t('Stop it now.', 'تركه في الحال.', 'L’arrêter maintenant.') },
                    { title: t('Regret it', 'الندم عليه', 'Le regretter'), text: t('“Regret is repentance” (Ibn Majah 4252).', '«الندم توبة» (ابن ماجه ٤٢٥٢).', '« Le regret, c’est le repentir » (Ibn Majah 4252).') },
                    { title: t('Resolve not to return', 'العزم ألّا تعود', 'Décider de ne pas y revenir'), text: t('Firmly, even if you fall again — then repent again.', 'عزماً صادقاً، وإن عدت فتب من جديد.', 'Fermement, même si tu retombes — alors repens-toi encore.') },
                    { title: t('Return what you took', 'ردّ الحقوق', 'Rendre ce que tu as pris'), text: t('If the sin wronged a person, give back their right or seek their pardon.', 'إن كان الذنب في حق آدمي فردّ إليه حقه أو استحلّه.', 'Si le péché a lésé quelqu’un, rends-lui son droit ou demande-lui pardon.') }
                ] },
                { hadith: { text: t('“Allah stretches out His hand at night so that the one who sinned by day may repent, and stretches out His hand by day so that the one who sinned by night may repent, until the sun rises from the west.”', '«إِنَّ اللَّهَ يَبْسُطُ يَدَهُ بِاللَّيْلِ لِيَتُوبَ مُسِيءُ النَّهَارِ، وَيَبْسُطُ يَدَهُ بِالنَّهَارِ لِيَتُوبَ مُسِيءُ اللَّيْلِ، حَتَّى تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا».', '« Allah tend Sa main la nuit pour que se repente celui qui a mal agi le jour, et tend Sa main le jour pour que se repente celui qui a mal agi la nuit, jusqu’à ce que le soleil se lève à l’ouest. »'), ref: t('Muslim 2759 (Abu Musa)', 'مسلم ٢٧٥٩ (أبو موسى)', 'Mouslim 2759 (Abou Moussa)') } },
                { links: [{ href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') }] }
            ]
        }
    ]
};

makeGuideApp('tawba', DOC, { ar: 'صلاة التوبة', en: 'The prayer of repentance', fr: 'La prière du repentir' }, { saveProgress });
