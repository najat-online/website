import { makeGuideApp, t } from './guide.js';
import { saveProgress } from './store.js';
import { PARTS } from '../taallum-as-salat/salat-content.js';

const ORD = { en: ['first', 'second', 'third', 'fourth'], ar: ['الأولى', 'الثانية', 'الثالثة', 'الرابعة'], fr: ['première', 'deuxième', 'troisième', 'quatrième'] };
const L3 = ['en', 'ar', 'fr'];
const map3 = f => Object.fromEntries(L3.map(l => [l, f(l)]));

/** The prayer in full, from Learn the prayer's own steps (salat/salat-content.js): every rakʿa, every word. */
function fullSteps(id) {
    const part = PARTS.find(p => p.id === id);
    const blocks = [];
    let rakah = 0, steps = [];
    const flush = () => { if (steps.length) blocks.push({ steps }); steps = []; };
    for (const st of part.steps) {
        const r = Number(/^(?:Rakʿa|Rise for rakʿa) (\d)/.exec(st.title.en)?.[1] || 0);
        if (r && r !== rakah) {
            flush();
            rakah = r;
            blocks.push({ h: t(`The ${ORD.en[r - 1]} rakʿa`, `الركعة ${ORD.ar[r - 1]}`, `La ${ORD.fr[r - 1]} rakʿa`) });
        } else if (st.title.en === 'Last tashahhud') { flush(); blocks.push({ h: t('The end of the prayer', 'ختام الصلاة', 'La fin de la prière') }); }
        const said = [...(st.say || []), ...(st.after || [])];
        steps.push({
            title: map3(l => st.title[l].split(' · ').pop()),
            text: map3(l => [
                st.do?.[l],
                ...said.map(x => {
                    const n = x.times || st.times;
                    const times = n > 1 ? (l === 'ar' ? ` (${n} مرات)` : ` ×${n}`) : '';
                    return `«${x.ar}»${l === 'ar' ? '' : ` (${x.latin})`}${times}`;
                }),
                st.verse ? `(${st.verse[0]}:${st.verse[1]}–${st.verse[2] || st.verse[1]})` : ''
            ].filter(Boolean).join(' '))
        });
    }
    flush();
    return blocks;
}

/**
 * The five prayers, one app each (/salat-al-fajr/, /salat-adh-dhuhr/, /salat-al-asr/, /salat-al-maghrib/, /salat-al-isha/), written as guides: the prayer's
 * time, rakʿas and Sunnah, the prayer step by step, what the Prophet ﷺ recited in it, and — shared by all five —
 * the duʿas of each position and the remembrance after the salam. Each reference is a sahih or hasan hadith.
 *
 * makePrayerApp(id, label, { lead, about, steps, recite, links })
 *   about: blocks for «Time, rakʿas and virtue»; steps: [{ title, text }]; recite: blocks; links: [{ href, icon, label }]
 */

/** Steps that every prayer shares, to compose its own step by step. */
export const STEP = {
    takbir: { title: t('Opening takbir', 'تكبيرة الإحرام', 'Le takbir d’ouverture'),
        text: t('Facing the qibla, intend this prayer in your heart, raise your hands and say «Allahu akbar». Place the right hand over the left on the chest.',
            'مستقبلاً القبلة، انوِ هذه الصلاة بقلبك، وارفع يديك وقل: «الله أكبر»، وضع اليمنى على اليسرى على الصدر.',
            'Face à la qibla, formule l’intention de cette prière dans ton cœur, lève les mains et dis « Allahou akbar ». Pose la main droite sur la gauche, sur la poitrine.') },
    opening: { title: t('Opening duʿa and al-Fatiha', 'دعاء الاستفتاح والفاتحة', 'Invocation d’ouverture et al-Fatiha'),
        text: t('Say an opening duʿa (below), seek refuge, say the basmala and recite al-Fatiha, then «Amin».',
            'قل دعاء الاستفتاح (أدناه)، ثم استعذ وبسمل واقرأ الفاتحة، ثم قل: «آمين».',
            'Dis une invocation d’ouverture (ci-dessous), demande refuge, dis la basmala et récite al-Fatiha, puis « Amin ».') },
    ruku: { title: t('Rukuʿ, rising, and the two prostrations', 'الركوع والرفع منه والسجدتان', 'Roukouʿ, redressement et les deux prosternations'),
        text: t('Bow with «Allahu akbar», back straight, and glorify your Lord; rise saying «Samiʿa Allahu liman hamidah, Rabbana wa laka al-hamd»; prostrate on seven bones, sit between, prostrate again (the duʿas are below).',
            'اركع مكبّراً مستوي الظهر وسبّح ربك، ثم ارفع قائلاً: «سمع الله لمن حمده، ربنا ولك الحمد»، ثم اسجد على الأعضاء السبعة، واجلس بينهما، ثم اسجد ثانية (والأدعية أدناه).',
            'Incline-toi avec « Allahou akbar », le dos droit, et glorifie ton Seigneur ; redresse-toi en disant « Samiʿa Allahou liman hamidah, Rabbana wa laka al-hamd » ; prosterne-toi sur sept os, assieds-toi, prosterne-toi de nouveau (les invocations sont ci-dessous).') },
    first: { title: t('First tashahhud', 'التشهد الأول', 'Premier tachahhoud'),
        text: t('After the second rakʿa, sit and recite the tashahhud up to the two testimonies, then rise with «Allahu akbar», raising your hands.',
            'بعد الركعة الثانية اجلس واقرأ التشهد إلى الشهادتين، ثم قم مكبّراً رافعاً يديك.',
            'Après la deuxième rakʿa, assieds-toi et récite le tachahhoud jusqu’aux deux attestations, puis relève-toi avec « Allahou akbar » en levant les mains.') },
    last: { title: t('Last tashahhud and salam', 'التشهد الأخير والتسليم', 'Dernier tachahhoud et salam'),
        text: t('Sit, recite the tashahhud and the Ibrahimiya, seek refuge from the four (below) and ask what you wish; then «As-salamu ʿalaykum wa rahmatullah» to the right, then to the left.',
            'اجلس واقرأ التشهد والصلاة الإبراهيمية، واستعذ من الأربع (أدناه) وادعُ بما شئت، ثم سلّم: «السلام عليكم ورحمة الله» عن يمينك ثم عن يسارك.',
            'Assieds-toi, récite le tachahhoud et l’Ibrahimiya, demande refuge contre les quatre (ci-dessous) et demande ce que tu veux ; puis « As-salamou ʿalaykoum wa rahmatoullah » à droite, puis à gauche.') }
};

/** A rakʿa: «Rakʿa n — al-Fatiha and a surah, aloud» and so on. */
export const rakah = (n, { surah = true, aloud = false } = {}) => ({
    title: t(`Rakʿa ${n}`, `الركعة ${['', 'الأولى', 'الثانية', 'الثالثة', 'الرابعة'][n]}`, `Rakʿa ${n}`),
    text: surah
        ? (aloud ? t('Al-Fatiha and a surah, aloud; then rukuʿ and the two prostrations.', 'الفاتحة وسورة جهراً، ثم الركوع والسجدتان.', 'Al-Fatiha et une sourate, à voix haute ; puis le roukouʿ et les deux prosternations.')
            : t('Al-Fatiha and a surah, silently; then rukuʿ and the two prostrations.', 'الفاتحة وسورة سرّاً، ثم الركوع والسجدتان.', 'Al-Fatiha et une sourate, à voix basse ; puis le roukouʿ et les deux prosternations.'))
        : t('Al-Fatiha alone, silently; then rukuʿ and the two prostrations.', 'الفاتحة وحدها سرّاً، ثم الركوع والسجدتان.', 'Al-Fatiha seule, à voix basse ; puis le roukouʿ et les deux prosternations.')
});

const DUAS = {
    id: 'duas', icon: 'volunteer_activism', title: t('The duʿas of the prayer', 'أذكار الصلاة وأدعيتها', 'Les invocations de la prière'),
    blocks: [
        { steps: [
            { title: t('Opening (after the takbir)', 'الاستفتاح (بعد التكبير)', 'Ouverture (après le takbir)'),
                text: t('«Subhanaka Allahumma wa bihamdik, wa tabaraka ismuk, wa taʿala jadduk, wa la ilaha ghayruk» (Abu Dawud 775, al-Tirmidhi 243); or «O Allah, set between me and my sins a distance like that between the East and the West…» (Bukhari 744).',
                    '«سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ» (أبو داود ٧٧٥، الترمذي ٢٤٣)؛ أو «اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ…» (البخاري ٧٤٤).',
                    '« Soubhanaka Allahoumma wa bihamdik, wa tabaraka ismouk, wa taʿala jaddouk, wa la ilaha ghayrouk » (Abou Daoud 775, at-Tirmidhi 243) ; ou « Ô Allah, éloigne-moi de mes péchés comme Tu as éloigné l’Orient de l’Occident… » (Boukhari 744).') },
            { title: t('In rukuʿ', 'في الركوع', 'Au roukouʿ'),
                text: t('«Subhana Rabbiya al-ʿAzim», three times or more (Muslim 772); «Subhanaka Allahumma Rabbana wa bihamdik, Allahumma ighfir li» (Bukhari 794, Muslim 484); «Subbuhun quddus, Rabbu al-malaʾikati wa-r-ruh» (Muslim 487). Glorify your Lord in rukuʿ (Muslim 479).',
                    '«سُبْحَانَ رَبِّيَ الْعَظِيمِ» ثلاثاً فأكثر (مسلم ٧٧٢)؛ «سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ، اللَّهُمَّ اغْفِرْ لِي» (البخاري ٧٩٤، مسلم ٤٨٤)؛ «سُبُّوحٌ قُدُّوسٌ، رَبُّ الْمَلَائِكَةِ وَالرُّوحِ» (مسلم ٤٨٧). «فأما الركوع فعظّموا فيه الرب» (مسلم ٤٧٩).',
                    '« Soubhana Rabbiya al-ʿAzim », trois fois ou plus (Mouslim 772) ; « Soubhanaka Allahoumma Rabbana wa bihamdik, Allahoumma ighfir li » (Boukhari 794, Mouslim 484) ; « Soubbouhoun qouddous, Rabbou al-malaʾikati wa-r-rouh » (Mouslim 487). Au roukouʿ, magnifie ton Seigneur (Mouslim 479).') },
            { title: t('Rising from rukuʿ', 'الرفع من الركوع', 'En se redressant'),
                text: t('«Samiʿa Allahu liman hamidah», then «Rabbana wa laka al-hamd» (Bukhari 795); and «hamdan kathiran tayyiban mubarakan fih» — thirty-odd angels hastened to write it (Bukhari 799).',
                    '«سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ»، ثم «رَبَّنَا وَلَكَ الْحَمْدُ» (البخاري ٧٩٥)؛ و«حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ»، ابتدرها بضعة وثلاثون ملكاً (البخاري ٧٩٩).',
                    '« Samiʿa Allahou liman hamidah », puis « Rabbana wa laka al-hamd » (Boukhari 795) ; et « hamdan kathiran tayyiban moubarakan fih » — plus de trente anges se hâtèrent de l’écrire (Boukhari 799).') },
            { title: t('In sujud', 'في السجود', 'Dans la prosternation'),
                text: t('«Subhana Rabbiya al-Aʿla», three times or more (Muslim 772); «O Allah, forgive me all my sins, the small and the great, the first and the last, the open and the secret» (Muslim 483). «The closest a servant is to his Lord is when he prostrates, so make much duʿa» (Muslim 482).',
                    '«سُبْحَانَ رَبِّيَ الْأَعْلَى» ثلاثاً فأكثر (مسلم ٧٧٢)؛ «اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ» (مسلم ٤٨٣). «أقرب ما يكون العبد من ربه وهو ساجد، فأكثروا الدعاء» (مسلم ٤٨٢).',
                    '« Soubhana Rabbiya al-Aʿla », trois fois ou plus (Mouslim 772) ; « Ô Allah, pardonne-moi tous mes péchés, petits et grands, premiers et derniers, publics et secrets » (Mouslim 483). « Le serviteur n’est jamais aussi proche de son Seigneur que prosterné : multipliez donc les invocations » (Mouslim 482).') },
            { title: t('Between the two prostrations', 'بين السجدتين', 'Entre les deux prosternations'),
                text: t('«Rabbi ighfir li, Rabbi ighfir li» (Abu Dawud 874, Ibn Majah 897).', '«رَبِّ اغْفِرْ لِي، رَبِّ اغْفِرْ لِي» (أبو داود ٨٧٤، ابن ماجه ٨٩٧).', '« Rabbi ighfir li, Rabbi ighfir li » (Abou Daoud 874, Ibn Majah 897).') },
            { title: t('The tashahhud', 'التشهد', 'Le tachahhoud'),
                text: t('«At-tahiyyatu lillah, wa-s-salawatu wa-t-tayyibat. As-salamu ʿalayka ayyuha-n-nabiyyu wa rahmatullahi wa barakatuh. As-salamu ʿalayna wa ʿala ʿibadillahi-s-salihin. Ashhadu an la ilaha illa Allah, wa ashhadu anna Muhammadan ʿabduhu wa rasuluh» (Bukhari 831, Ibn Masʿud).',
                    '«التَّحِيَّاتُ لِلَّهِ، وَالصَّلَوَاتُ وَالطَّيِّبَاتُ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ» (البخاري ٨٣١، ابن مسعود).',
                    '« At-tahiyyatou lillah, wa-s-salawatou wa-t-tayyibat. As-salamou ʿalayka ayyouha-n-nabiyyou wa rahmatoullahi wa barakatouh. As-salamou ʿalayna wa ʿala ʿibadillahi-s-salihin. Achhadou an la ilaha illa Allah, wa achhadou anna Mouhammadan ʿabdouhou wa rasoulouh » (Boukhari 831, Ibn Masʿoud).') },
            { title: t('Before the salam', 'قبل السلام', 'Avant le salam'),
                text: t('After the Ibrahimiya: «O Allah, I seek refuge in You from the punishment of Hell, from the punishment of the grave, from the trial of life and death, and from the evil of the trial of the False Messiah» (Muslim 588); then ask what you wish.',
                    'بعد الصلاة الإبراهيمية: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ جَهَنَّمَ، وَمِنْ عَذَابِ الْقَبْرِ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ» (مسلم ٥٨٨)، ثم ادعُ بما شئت.',
                    'Après l’Ibrahimiya : « Ô Allah, je cherche refuge auprès de Toi contre le châtiment de l’Enfer, le châtiment de la tombe, l’épreuve de la vie et de la mort, et le mal de l’épreuve du faux Messie » (Mouslim 588) ; puis demande ce que tu veux.') }
        ] },
        { tip: t('Do not recite the Quran in rukuʿ or sujud: «I was forbidden to recite the Quran bowing or prostrating» (Muslim 479).',
            'لا تقرأ القرآن في الركوع ولا في السجود: «ألا وإني نُهيت أن أقرأ القرآن راكعاً أو ساجداً» (مسلم ٤٧٩).',
            'Ne récite pas le Coran au roukouʿ ni dans la prosternation : « Il m’a été interdit de réciter le Coran incliné ou prosterné » (Mouslim 479).') }
    ]
};

const AFTER = {
    id: 'after', icon: 'self_improvement', title: t('After the salam', 'بعد السلام', 'Après le salam'),
    blocks: [
        { steps: [
            { title: t('Forgiveness and peace', 'الاستغفار والسلام', 'Le pardon et la paix'),
                text: t('«Astaghfirullah» three times, then «Allahumma anta-s-salam wa minka-s-salam, tabarakta ya dha-l-jalali wa-l-ikram» (Muslim 591).',
                    '«أستغفر الله» ثلاثاً، ثم «اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ» (مسلم ٥٩١).',
                    '« Astaghfiroullah » trois fois, puis « Allahoumma anta-s-salam wa minka-s-salam, tabarakta ya dha-l-jalali wa-l-ikram » (Mouslim 591).') },
            { title: t('Thirty-three each, and the hundredth', 'ثلاثاً وثلاثين، وتمام المئة', 'Trente-trois chacun, et le centième'),
                text: t('«Subhanallah», «al-hamdu lillah» and «Allahu akbar» 33 times each, and to complete a hundred: «La ilaha illa Allahu wahdahu la sharika lah, lahu-l-mulku wa lahu-l-hamd, wa huwa ʿala kulli shayʾin qadir» — his sins are forgiven, even like the foam of the sea (Muslim 597).',
                    '«سبحان الله» و«الحمد لله» و«الله أكبر» ثلاثاً وثلاثين، وتمام المئة: «لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ»، غُفرت خطاياه وإن كانت مثل زبد البحر (مسلم ٥٩٧).',
                    '« Soubhanallah », « al-hamdou lillah » et « Allahou akbar » 33 fois chacun, et pour compléter cent : « La ilaha illa Allahou wahdahou la charika lah, lahou-l-moulkou wa lahou-l-hamd, wa houwa ʿala koulli chayʾin qadir » — ses péchés sont pardonnés, fussent-ils comme l’écume de la mer (Mouslim 597).') },
            { title: t('Ayat al-Kursi and the three Quls', 'آية الكرسي والمعوّذات', 'Ayat al-Kursi et les trois sourates protectrices'),
                text: t('Ayat al-Kursi after each prayer (al-Nasaʾi, al-Sunan al-kubra 9928) and the muʿawwidhat (Abu Dawud 1523).',
                    'آية الكرسي دبر كل صلاة (النسائي، السنن الكبرى ٩٩٢٨)، والمعوّذات (أبو داود ١٥٢٣).',
                    'Ayat al-Kursi après chaque prière (an-Nasaʾi, as-Sounan al-koubra 9928) et les sourates protectrices (Abou Daoud 1523).') }
        ] },
        { links: [{ href: '/al-misbaha/', icon: 'adjust', label: t('Tasbih', 'التسبيح', 'Tasbih') }, { href: '/tafsir-ayat-al-kursi/', icon: 'shield', label: t('Ayat al-Kursi', 'آية الكرسي', 'Ayat al-Kursi') }] }
    ]
};

export function makePrayerApp(id, label, { lead, about, steps, recite, links = [] }) {
    const doc = {
        lead,
        sections: [
            { id: 'about', icon: 'schedule', title: t('Time, rakʿas and virtue', 'الوقت والركعات والفضل', 'Heure, rakʿas et mérite'), blocks: about },
            { id: 'steps', icon: 'format_list_numbered', title: t('The prayer, step by step', 'الصلاة خطوة خطوة', 'La prière, pas à pas'),
                blocks: [
                    { modes: { id: 'steps', items: [
                        { label: t('Short', 'مختصر', 'Court'), blocks: [{ steps }] },
                        { label: t('In full', 'مفصّل', 'En détail'), blocks: fullSteps(id) }
                    ] } },
                    { links: [
                        { href: `/taallum-as-salat/?p=${id}&s=1`, icon: 'play_arrow', label: t('Pray along, step by step with pictures', 'صلِّ معنا خطوة خطوة بالصور', 'Priez pas à pas, en images') },
                        { href: '/taallum-as-salat/', icon: 'accessibility_new', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') }
                    ] }
                ] },
            { id: 'recite', icon: 'menu_book', title: t('What to recite', 'ماذا تقرأ', 'Que réciter'), blocks: recite },
            DUAS,
            AFTER,
            { id: 'more', icon: 'link', title: t('Go further', 'للمزيد', 'Aller plus loin'),
                blocks: [{ links: [...links,
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
                    { href: '/as-sunan-ar-rawatib/', icon: 'repeat_on', label: t('The Sunnah prayers', 'السنن الرواتب', 'Les prières surérogatoires') },
                    { href: '/as-salat-imad-ad-din/', icon: 'looks_5', label: t('The prayer, pillar of the religion', 'الصلاة عماد الدين', 'La prière, pilier de la religion') }] }] }
        ]
    };
    makeGuideApp(id, doc, label, { saveProgress });
}
