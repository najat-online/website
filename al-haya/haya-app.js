import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Modesty (al-hayaʾ): a branch of faith, the Prophet's modesty, modesty before Allah and before people, what is
// not modesty (shyness that keeps you from good). Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Hayaʾ is the feeling that stops you from what is ugly, because Allah sees and people see. It is the character of Islam, and it brings nothing but good.',
        'الحياء خُلق يمنعك من القبيح، لأن الله يراك والناس يرونك. وهو خُلق الإسلام، ولا يأتي إلا بخير.',
        'Le hayaʾ est ce sentiment qui te retient du laid, parce qu’Allah voit et que les gens voient. C’est le caractère de l’islam, et il n’apporte que du bien.'),
    sections: [
        {
            id: 'faith', icon: 'favorite', title: t('A branch of faith', 'شعبة من الإيمان', 'Une branche de la foi'),
            blocks: [
                H('“Faith has some sixty-odd branches, and modesty is a branch of faith.”',
                    '«الْإِيمَانُ بِضْعٌ وَسِتُّونَ شُعْبَةً، وَالْحَيَاءُ شُعْبَةٌ مِنَ الْإِيمَانِ».',
                    '« La foi comporte soixante et quelques branches, et la pudeur est une branche de la foi. »',
                    t('Bukhari 9', 'البخاري ٩', 'Boukhari 9')),
                { p: t('He ﷺ passed a man advising his brother to be less shy, and said: “Leave him, for modesty is part of faith” (Bukhari 24). And: “Among what people have kept of the words of the first prophethood: if you have no shame, do as you wish” (Bukhari 3483).', 'مرّ ﷺ برجل يعظ أخاه في الحياء فقال: «دَعْهُ فَإِنَّ الْحَيَاءَ مِنَ الْإِيمَانِ» (البخاري ٢٤). و«إِنَّ مِمَّا أَدْرَكَ النَّاسُ مِنْ كَلَامِ النُّبُوَّةِ: إِذَا لَمْ تَسْتَحْيِ فَافْعَلْ مَا شِئْتَ» (البخاري ٣٤٨٣).', 'Il ﷺ passa près d’un homme qui reprochait à son frère sa pudeur, et dit : « Laisse-le, car la pudeur fait partie de la foi » (Boukhari 24). Et : « Parmi ce que les gens ont gardé des paroles de la prophétie : si tu n’as pas de pudeur, fais ce que tu veux » (Boukhari 3483).') },
                { p: t('The Prophet ﷺ was more modest than a virgin in her chamber (Bukhari 3562).', 'وكان النبي ﷺ أشدّ حياءً من العذراء في خدرها (البخاري ٣٥٦٢).', 'Le Prophète ﷺ était plus pudique qu’une jeune fille dans son alcôve (Boukhari 3562).') }
            ]
        },
        {
            id: 'kinds', icon: 'visibility', title: t('Before Allah, before people', 'من الله ومن الناس', 'Devant Allah, devant les gens'),
            blocks: [
                { list: [
                    t('Before Allah: guard the head and what it holds, the belly and what it contains, and remember death (al-Tirmidhi 2458).', 'من الله: أن تحفظ الرأس وما وعى، والبطن وما حوى، وتذكر الموت والبلى (الترمذي ٢٤٥٨).', 'Devant Allah : préserver la tête et ce qu’elle contient, le ventre et ce qu’il renferme, et se souvenir de la mort (at-Tirmidhi 2458).'),
                    t('In private: knowing that “He knows the treacherous glance and what the chests conceal” (40:19).', 'في الخلوة: أن تعلم أنه «يَعْلَمُ خَائِنَةَ الْأَعْيُنِ وَمَا تُخْفِي الصُّدُورُ» (غافر: ١٩).', 'En privé : savoir qu’« Il connaît le regard perfide et ce que cachent les poitrines » (40:19).'),
                    t('Before people: decent words, decent clothes, and not exposing your own sins.', 'من الناس: كلام لائق، ولباس ساتر، وألّا تجاهر بذنوبك.', 'Devant les gens : des paroles décentes, des habits décents, et ne pas exposer ses propres péchés.'),
                    t('Online: what you would not say or show in front of your parents.', 'وعلى الشاشة: ما لا تقوله أو تُظهره أمام والديك.', 'En ligne : ce que tu ne dirais ou ne montrerais pas devant tes parents.')
                ] },
                { verse: [28, 25, 25] }
            ]
        },
        {
            id: 'not', icon: 'help', title: t('Shyness that is not hayaʾ', 'حياء مذموم', 'La timidité qui n’en est pas'),
            blocks: [
                { p: t('Modesty never keeps you from good: from learning, asking, speaking the truth or defending the wronged. ʿAʾisha praised the women of the Ansar: “their modesty did not prevent them from learning the religion” (Muslim 332).', 'الحياء لا يمنع من الخير: من التعلّم والسؤال وقول الحق ونصرة المظلوم. وأثنت عائشة على نساء الأنصار: «لَمْ يَكُنْ يَمْنَعُهُنَّ الْحَيَاءُ أَنْ يَتَفَقَّهْنَ فِي الدِّينِ» (مسلم ٣٣٢).', 'La pudeur n’empêche jamais le bien : apprendre, demander, dire la vérité, défendre l’opprimé. ʿAïcha loua les femmes des Ansar : « leur pudeur ne les empêchait pas de s’instruire dans la religion » (Mouslim 332).') },
                { links: [
                    { href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غضّ البصر', 'Baisser le regard') },
                    { href: '/adab-al-libas/', icon: 'checkroom', label: t('Clothing and adornment', 'آداب اللباس', 'Vêtements et parure') }
                ] }
            ]
        }
    ]
};

makeGuideApp('haya', DOC, { ar: 'الحياء', en: 'Modesty', fr: 'La pudeur' }, { saveProgress });
