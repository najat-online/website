import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Two rakʿas after wudu: ʿUthman's hadith (Bukhari 159, Muslim 226) and Bilal's footsteps in Paradise (Bukhari 1149).
const DOC = {
    lead: t('A short prayer after every wudu, the deed for which Bilal’s footsteps were heard in Paradise.',
        'صلاة قصيرة بعد كل وضوء، هي العمل الذي سُمع به دفّ نعلي بلال في الجنة.',
        'Une courte prière après chaque ablution, l’œuvre pour laquelle les pas de Bilal furent entendus au Paradis.'),
    sections: [
        {
            id: 'virtue', icon: 'favorite', title: t('Its virtue', 'فضلها', 'Son mérite'),
            blocks: [
                { hadith: { text: t('“Whoever makes wudu like this wudu of mine, then prays two rakʿas in which he does not talk to himself, his past sins are forgiven.”', '«مَنْ تَوَضَّأَ نَحْوَ وُضُوئِي هَذَا، ثُمَّ صَلَّى رَكْعَتَيْنِ لَا يُحَدِّثُ فِيهِمَا نَفْسَهُ، غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ».', '« Qui fait les ablutions comme celles-ci, puis prie deux rakʿas sans s’y laisser distraire, ses péchés passés lui sont pardonnés. »'), ref: t('Bukhari 159, Muslim 226 (ʿUthman)', 'البخاري ١٥٩، مسلم ٢٢٦ (عثمان)', 'Boukhari 159, Mouslim 226 (ʿOuthman)') } },
                { p: t('The Prophet ﷺ asked Bilal what deed he hoped most from, for he had heard his footsteps ahead of him in Paradise. Bilal said: “I never purify myself at any hour of night or day but I pray after it what was written for me to pray” (Bukhari 1149).',
                    'سأل النبي ﷺ بلالاً عن أرجى عمل عمله، فقد سمع دفّ نعليه بين يديه في الجنة، فقال: «ما تطهّرت طهوراً في ساعة ليل أو نهار إلا صليت بذلك الطهور ما كُتب لي أن أصلي» (البخاري ١١٤٩).',
                    'Le Prophète ﷺ demanda à Bilal de quelle œuvre il espérait le plus, car il avait entendu ses pas devant lui au Paradis. Bilal dit : « Je ne me suis jamais purifié à une heure de la nuit ou du jour sans prier après ce qui m’était prescrit de prier » (Boukhari 1149).') }
            ]
        },
        {
            id: 'how', icon: 'water_drop', title: t('How', 'كيفيتها', 'Comment'),
            blocks: [
                { steps: [
                    { title: t('A complete wudu', 'وضوء كامل', 'Des ablutions complètes'), text: t('Then the testimony after it: «Ashhadu an la ilaha illa Allahu wahdahu la sharika lah, wa ashhadu anna Muhammadan ʿabduhu wa rasuluh» (Muslim 234).', 'ثم الشهادة بعده: «أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله» (مسلم ٢٣٤).', 'Puis l’attestation après : « Achhadou an la ilaha illa Allahou wahdahou la charika lah, wa achhadou anna Mouhammadan ʿabdouhou wa rasoulouh » (Mouslim 234).') },
                    { title: t('Two rakʿas, with presence', 'ركعتان بحضور قلب', 'Deux rakʿas, avec présence'), text: t('Turning your heart to them, not wandering in thought.', 'مقبلاً عليهما بقلبك، لا تحدّث فيهما نفسك.', 'En y tournant ton cœur, sans laisser vagabonder tes pensées.') }
                ] },
                { links: [{ href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') }, { href: '/al-khushu-fis-salat/', icon: 'center_focus_strong', label: t('Khushu in prayer', 'الخشوع في الصلاة', 'Le khouchouʿ') }] }
            ]
        }
    ]
};

makeGuideApp('wuduprayer', DOC, { ar: 'ركعتا الوضوء', en: 'Two rakʿas after wudu', fr: 'Deux rakʿas après les ablutions' }, { saveProgress });
