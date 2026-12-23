import { html, css } from '../lib/lit.js';
import { linkHadith, hadithStyles } from '../lib/hadith-links.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { coverControls } from '../lib/cover.js';
import { appById } from '../lib/apps.js';
import { store, setQuery, getQuery, saveProgress, logActivity, countOwnActivity } from '../lib/store.js';

// Activity history counts each tap, not each dhikr chosen.
countOwnActivity('tasbih');
import { copyText, shareContent } from '../lib/share.js';
import { t } from '../lib/guide.js';
import { meaningsSection } from '../lib/dhikr-meanings.js';

const DHIKR = [
    { id: 'subhanallah', ar: 'سُبْحَانَ اللَّهِ', tr: 'SubhanAllah', en: 'Glory be to Allah', fr: 'Gloire à Allah', virtue: t('Its reward: with al-hamdu lillah and Allahu akbar after each prayer, 33 times each, then the tahlil to make 100, sins are forgiven even if like the foam of the sea (Muslim 597).', 'فضله: مع الحمد لله والله أكبر دبر كل صلاة، ثلاثًا وثلاثين، ثم التهليل تمام المئة، غُفرت الخطايا وإن كانت مثل زبد البحر (مسلم ٥٩٧).', 'Sa récompense : avec al-hamdou lillah et Allahou akbar après chaque prière, 33 fois chacun, puis le tahlil pour faire 100, les péchés sont pardonnés même comme l’écume de la mer (Mouslim 597).') },
    { id: 'alhamdulillah', ar: 'الْحَمْدُ لِلَّهِ', tr: 'Alhamdulillah', en: 'All praise is for Allah', fr: 'Louange à Allah', virtue: t('“al-hamdu lillah fills the scale” (Muslim 223).', '«وَالْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ» (مسلم ٢٢٣).', '« al-hamdou lillah remplit la balance » (Mouslim 223).') },
    { id: 'allahuakbar', ar: 'اللَّهُ أَكْبَرُ', tr: 'Allahu Akbar', en: 'Allah is the Greatest', fr: 'Allah est le plus Grand', virtue: t('One of the four phrases dearest to Allah (Muslim 2137); 34 times at bedtime with the tasbih of Fatima (Bukhari 3705).', 'من الكلمات الأربع أحبّ الكلام إلى الله (مسلم ٢١٣٧)، وأربعًا وثلاثين عند النوم في تسبيح فاطمة (البخاري ٣٧٠٥).', 'L’une des quatre paroles les plus aimées d’Allah (Mouslim 2137) ; 34 fois au coucher avec le tasbih de Fatima (Boukhari 3705).') },
    { id: 'tahlil', ar: 'لَا إِلَٰهَ إِلَّا اللَّهُ', tr: 'La ilaha illa Allah', en: 'There is no god but Allah', fr: "Nulle divinité excepté Allah", virtue: t('“The best remembrance is lā ilāha illā Allāh” (Tirmidhi 3383). Said a hundred times a day in full («…وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»), it equals freeing ten slaves (Bukhari 3293).', '«أَفْضَلُ الذِّكْرِ لَا إِلَهَ إِلَّا اللَّهُ» (الترمذي ٣٣٨٣). ومن قالها مئة مرة في يوم «…وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير» كانت له عدل عشر رقاب (البخاري ٣٢٩٣).', '« La meilleure évocation est lā ilāha illā Allāh » (Tirmidhi 3383). Dite cent fois par jour en entier («…وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير»), elle vaut l’affranchissement de dix esclaves (Boukhari 3293).') },
    { id: 'istighfar', ar: 'أَسْتَغْفِرُ اللَّهَ', tr: 'Astaghfirullah', en: 'I seek the forgiveness of Allah', fr: "Je demande pardon à Allah", virtue: t('The Prophet ﷺ sought Allah’s forgiveness a hundred times a day (Muslim 2702).', 'كان النبي ﷺ يستغفر الله في اليوم مئة مرة (مسلم ٢٧٠٢).', 'Le Prophète ﷺ demandait pardon à Allah cent fois par jour (Mouslim 2702).') },
    { id: 'salawat', ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', tr: "Allahumma salli 'ala Muhammad", en: 'O Allah, send prayers upon Muhammad', fr: 'Ô Allah, prie sur Muhammad', virtue: t('“Whoever sends one prayer on me, Allah sends ten on him” (Muslim 408).', '«مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللَّهُ عَلَيْهِ عَشْرًا» (مسلم ٤٠٨).', '« Celui qui prie une fois sur moi, Allah prie dix fois sur lui » (Mouslim 408).') },
    { id: 'salat-nabi', ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', tr: "Allahumma salli wa sallim 'ala nabiyyina Muhammad", en: 'O Allah, send prayers and peace upon our Prophet Muhammad', fr: 'Ô Allah, prie sur notre Prophète Muhammad et salue-le', virtue: t('Allah commands both: «صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا» (al-Ahzab 56). “The closest of people to me on the Day of Resurrection are those who send the most prayers on me” (Tirmidhi 484); and send many on Friday (Abu Dawud 1047).', 'أمر الله بهما معًا: ﴿صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾ (الأحزاب ٥٦). «أَوْلَى النَّاسِ بِي يَوْمَ الْقِيَامَةِ أَكْثَرُهُمْ عَلَيَّ صَلَاةً» (الترمذي ٤٨٤)، وأكثِر منها يوم الجمعة (أبو داود ١٠٤٧).', 'Allah ordonne les deux : «صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا» (al-Ahzab 56). « Les plus proches de moi au Jour de la Résurrection sont ceux qui prient le plus sur moi » (Tirmidhi 484) ; et multipliez-les le vendredi (Abou Daoud 1047).') },
    { id: 'ibrahimiyya', ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ، اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ', tr: "As-salat al-Ibrahimiyya", short: { ar: 'الصلاة الإبراهيمية', tr: 'As-salat al-Ibrahimiyya' }, en: 'The Ibrahimi prayer: O Allah, send prayers on Muhammad and the family of Muhammad as You sent prayers on Ibrahim… and bless Muhammad… You are Praiseworthy, Glorious', fr: 'La prière abrahamique : Ô Allah, prie sur Muhammad et la famille de Muhammad comme Tu as prié sur Ibrahim… et bénis Muhammad… Tu es Digne de louange, Glorieux', virtue: t('The form the Prophet ﷺ himself taught when the Companions asked how to pray on him (Bukhari 3370, Kaʿb ibn ʿUjra): the best of the salawat, said in every prayer.', 'الصيغة التي علّمها النبي ﷺ أصحابه لما سألوه كيف يصلّون عليه (البخاري ٣٣٧٠، كعب بن عجرة): أفضل صيغ الصلاة عليه، وتُقال في كل صلاة.', 'La formule que le Prophète ﷺ enseigna quand les Compagnons demandèrent comment prier sur lui (Boukhari 3370, Kaʿb ibn ʿOujra) : la meilleure des salawat, dite à chaque prière.') },
    { id: 'hawqala', ar: 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', tr: 'La hawla wa la quwwata illa billah', en: 'There is no might nor power except with Allah', fr: "Il n'y a de force ni de puissance qu'en Allah", virtue: t('“One of the treasures of Paradise” (Bukhari 6384).', '«كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ» (البخاري ٦٣٨٤).', '« L’un des trésors du Paradis » (Boukhari 6384).') },
    { id: 'subhanallahwabihamdihi', ar: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', tr: 'SubhanAllahi wa bihamdihi', en: 'Glory and praise be to Allah', fr: 'Gloire et louange à Allah', virtue: t('A hundred times a day wipes away sins even if like the foam of the sea (Bukhari 6405); with «سبحان الله العظيم», two phrases light on the tongue, heavy in the scale, beloved to the Most Merciful (Bukhari 6406).', 'مئة مرة في اليوم تحطّ الخطايا وإن كانت مثل زبد البحر (البخاري ٦٤٠٥)، ومع «سبحان الله العظيم» كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن (البخاري ٦٤٠٦).', 'Cent fois par jour efface les péchés même comme l’écume de la mer (Boukhari 6405) ; avec «سبحان الله العظيم», deux paroles légères sur la langue, lourdes dans la balance, aimées du Tout-Miséricordieux (Boukhari 6406).') }
];

const TARGETS = [33, 99, 100, 1000, 0];

// Under the counter: why remember Allah, the numbers the Sunnah gives, counting on the fingers or a misbaha, and
// how. Hadith numbers checked in /api/hadith.
const INFO = { sections: [
    {
        id: 'virtue', icon: 'favorite', title: t('Remembering Allah', 'فضل الذكر', 'Le mérite du dhikr'),
        blocks: [
            { verse: [13, 28] },
            { hadith: { text: t('“The one who remembers his Lord and the one who does not are like the living and the dead.”', '«مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ».', '« Celui qui évoque son Seigneur et celui qui ne L’évoque pas sont comme le vivant et le mort. »'), ref: t('Bukhari 6407 (Abu Musa)', 'البخاري ٦٤٠٧ (أبو موسى)', 'Boukhari 6407 (Abou Moussa)') } },
            { hadith: { text: t('A man said the laws of Islam had become many for him and asked for one thing to hold to. He ﷺ said: “Let your tongue stay moist with the remembrance of Allah.”', 'قال رجل: إن شرائع الإسلام قد كثرت عليّ فأخبرني بشيء أتشبّث به، قال ﷺ: «لَا يَزَالُ لِسَانُكَ رَطْبًا مِنْ ذِكْرِ اللَّهِ».', 'Un homme dit que les lois de l’islam étaient devenues nombreuses pour lui et demanda une chose à quoi s’accrocher. Il ﷺ dit : « Que ta langue reste humide de l’évocation d’Allah. »'), ref: t('Tirmidhi 3375 (ʿAbdullah ibn Busr)', 'الترمذي ٣٣٧٥ (عبد الله بن بسر)', 'Tirmidhi 3375 (ʿAbdallah ibn Bousr)') } },
            { hadith: { text: t('“The dearest words to Allah are four: subḥān Allāh, al-ḥamdu lillāh, lā ilāha illā Allāh and Allāhu akbar; it does not matter which you begin with.”', '«أَحَبُّ الْكَلَامِ إِلَى اللَّهِ أَرْبَعٌ: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، لَا يَضُرُّكَ بِأَيِّهِنَّ بَدَأْتَ».', '« Les paroles les plus aimées d’Allah sont quatre : soubhân Allâh, al-hamdou lillâh, lâ ilâha illâ Allâh et Allâhou akbar ; peu importe par laquelle tu commences. »'), ref: t('Muslim 2137 (Samura)', 'مسلم ٢١٣٧ (سمرة)', 'Mouslim 2137 (Samoura)') } }
        ]
    },
    {
        id: 'counts', icon: 'counter_1', title: t('The numbers of the Sunnah', 'أعداد وردت في السنة', 'Les nombres de la Sunna'),
        blocks: [
            { cards: [
                { icon: 'mosque', title: t('After each prayer: 33 · 33 · 33 + 1', 'دبر كل صلاة: ٣٣ · ٣٣ · ٣٣ + ١', 'Après chaque prière : 33 · 33 · 33 + 1'), text: t('subḥān Allāh, al-ḥamdu lillāh, Allāhu akbar, then lā ilāha illā Allāh waḥdahu… to make a hundred (Muslim 597).', 'سبحان الله، والحمد لله، والله أكبر، ثم «لا إله إلا الله وحده…» تمام المئة (مسلم ٥٩٧).', 'soubhân Allâh, al-hamdou lillâh, Allâhou akbar, puis lâ ilâha illâ Allâh wahdahou… pour faire cent (Mouslim 597).') },
                { icon: 'bedtime', title: t('At bedtime: 33 · 33 · 34', 'عند النوم: ٣٣ · ٣٣ · ٣٤', 'Au coucher : 33 · 33 · 34'), text: t('The tasbih of Fatima, “better for you than a servant” (Bukhari 3705).', 'تسبيح فاطمة، «خَيْرٌ لَكُمَا مِنْ خَادِمٍ» (البخاري ٣٧٠٥).', 'Le tasbih de Fatima, « meilleur pour vous qu’un serviteur » (Boukhari 3705).') },
                { icon: 'today', title: t('Each day: 100', 'كل يوم: ١٠٠', 'Chaque jour : 100'), text: t('subḥān Allāh wa bi-ḥamdih (Bukhari 6405), the full tahlil (Bukhari 3293), and seeking forgiveness (Muslim 2702).', 'سبحان الله وبحمده (البخاري ٦٤٠٥)، والتهليل كاملًا (البخاري ٣٢٩٣)، والاستغفار (مسلم ٢٧٠٢).', 'soubhân Allâh wa bi-hamdih (Boukhari 6405), le tahlil complet (Boukhari 3293), et la demande de pardon (Mouslim 2702).') }] },
            { tip: t('Short of time? After Fajr, the Prophet ﷺ taught Juwayriya words that outweigh a morning of dhikr: «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ», three times (Muslim 2726).', 'ضيق الوقت؟ علّم النبي ﷺ جويرية بعد الفجر كلمات ترجح بذكر صباح كامل: «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ» ثلاثًا (مسلم ٢٧٢٦).', 'Peu de temps ? Après le Fajr, le Prophète ﷺ apprit à Jouwayriya des paroles qui pèsent plus qu’une matinée de dhikr : «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ», trois fois (Mouslim 2726).') }
        ]
    },
    {
        id: 'fingers', icon: 'back_hand', title: t('On the fingers, or a misbaha?', 'بالأنامل أم بالمسبحة؟', 'Sur les doigts, ou un chapelet ?'),
        blocks: [
            { hadith: { text: t('ʿAbdullah ibn ʿAmr said: “I saw the Messenger of Allah ﷺ counting the tasbih on his right hand.”', 'قال عبد الله بن عمرو: «رَأَيْتُ رَسُولَ اللَّهِ ﷺ يَعْقِدُ التَّسْبِيحَ بِيَمِينِهِ».', 'ʿAbdallah ibn ʿAmr dit : « J’ai vu le Messager d’Allah ﷺ compter le tasbih sur sa main droite. »'), ref: t('Abu Dawud 1502, Tirmidhi 3486', 'أبو داود ١٥٠٢، الترمذي ٣٤٨٦', 'Abou Daoud 1502, Tirmidhi 3486') } },
            { p: t('He ﷺ told the women of the Muhajirun to count on their fingertips, “for they will be questioned and made to speak” (Abu Dawud 1501). So the fingers are best, and the right hand.', 'وأمر ﷺ نساء المهاجرين أن يعقدن بالأنامل «فَإِنَّهُنَّ مَسْئُولَاتٌ مُسْتَنْطَقَاتٌ» (أبو داود ١٥٠١)، فالأنامل أفضل، واليمين.', 'Il ﷺ dit aux femmes des Mouhajirin de compter sur le bout des doigts, « car ils seront interrogés et amenés à parler » (Abou Daoud 1501). Les doigts sont donc le mieux, et la main droite.') },
            { p: t('A misbaha (prayer beads) or this counter is allowed by many scholars as a help to count, especially for large numbers; some disliked it. Whatever you use, the heart matters more than the number.', 'وأجاز كثير من العلماء المسبحة أو هذا العدّاد عونًا على العدّ، ولا سيما في الأعداد الكبيرة، وكرهها بعضهم. وأيًّا كان ما تستعمل فحضور القلب أهم من العدد.', 'Un chapelet (misbaha) ou ce compteur est permis par beaucoup de savants comme aide pour compter, surtout pour les grands nombres ; certains l’ont déconseillé. Quoi que tu utilises, le cœur compte plus que le nombre.') }
        ]
    },
    {
        id: 'how', icon: 'self_improvement', title: t('How to make dhikr', 'آداب الذكر', 'Comment faire le dhikr'),
        blocks: [
            { list: [
                t('With presence of heart: think of what the words mean.', 'بحضور القلب وتدبّر معنى ما تقول.', 'Avec un cœur présent : pense au sens des mots.'),
                t('Move the tongue: dhikr is said, not only thought.', 'حرّك لسانك بالذكر، فالذكر قول لا خاطر فقط.', 'Bouge la langue : le dhikr se dit, il ne se pense pas seulement.'),
                t('Quietly and with humility (7:205); no need to raise the voice.', 'تضرّعًا وخيفة ودون الجهر من القول (الأعراف ٢٠٥).', 'Discrètement et avec humilité (7:205) ; inutile d’élever la voix.'),
                t('In every state: standing, sitting, lying down (3:191), with or without wudu.', 'في كل حال: قيامًا وقعودًا وعلى الجنوب (آل عمران ١٩١)، على وضوء وغير وضوء.', 'En tout état : debout, assis, couché (3:191), avec ou sans ablutions.'),
                t('A little that lasts is better than a lot that stops.', 'وقليل دائم خير من كثير منقطع.', 'Un peu qui dure vaut mieux que beaucoup qui s’arrête.')] },
            { links: [{ href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning and evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir') }, { href: '/sayyid-al-istighfar/', icon: 'volunteer_activism', label: t('Sayyid al-istighfar', 'سيد الاستغفار', 'Sayyid al-istighfar') }, { href: '/as-salat-al-ibrahimiyya/', icon: 'favorite', label: t('The Ibrahimi prayer', 'الصلاة الإبراهيمية', 'La prière abrahamique') }, { href: '/hisn-al-muslim/', icon: 'shield', label: t('Hisn al-Muslim', 'حصن المسلم', 'Hisn al-Mouslim') }] }
        ]
    }
] };

// Last, what each phrase of the counter means.
INFO.sections.push(meaningsSection(DHIKR.map(d => d.id)));

export class TasbihApp extends I18nElement {
    static properties = {
        dhikr: { state: true },
        target: { state: true },
        count: { state: true },
        laps: { state: true },
        today: { state: true },
        pulse: { state: true }
    };

    static strings = {
        en: { target: 'Target', free: '∞', laps: 'Rounds: {n}', today: 'Today: {n}', reset: 'Reset', tap: 'Tap anywhere on the circle, or press Space', reached: 'Target reached' },
        ar: { target: 'الهدف', free: '∞', laps: 'الدورات: {n}', today: 'اليوم: {n}', reset: 'تصفير', tap: 'اضغط على الدائرة أو على زر المسافة', reached: 'بلغت الهدف' },
        fr: { target: 'Objectif', free: '∞', laps: 'Tours : {n}', today: "Aujourd'hui : {n}", reset: 'Remettre à zéro', tap: "Touchez le cercle ou appuyez sur Espace", reached: 'Objectif atteint' }
    };

    static styles = [base, coverControls, hadithStyles, css`
        :host { display: block; min-height: 100vh; --c: #916536; }
        .virtue { display: flex; gap: 8px; align-items: flex-start; max-width: 520px; margin: 0; padding: 12px 14px; border-radius: var(--bb-radius);
            background: color-mix(in srgb, var(--c) 10%, var(--bb-surface, transparent)); text-align: start; line-height: 1.8; font-size: .92rem; }
        .virtue .icon { color: var(--ct); flex: none; margin-top: 3px; }
        .info { max-width: 720px; margin: 0 auto; padding: 0 var(--bb-gutter) 48px; }
        /* The guide follows the tool: no end-of-page space between them. */
        main:has(+ .info) { padding-bottom: 8px; }
        main {
            max-width: 560px;
            margin: 0 auto;
            padding: 18px var(--bb-gutter) var(--bb-page-end);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 18px;
        }
        .chips { display: flex; gap: 8px; overflow-x: auto; width: 100%; padding-bottom: 4px; scroll-snap-type: x proximity; }
        .chips .chip { scroll-snap-align: start; }
        bb-cover { align-self: stretch; }
        bb-cover .chips { padding-bottom: 2px; }
        bb-cover .targets .hint { color: rgba(255, 255, 255, .85); }
        .peek { display: flex; gap: 6px; flex-wrap: wrap; }
        .peek .chip { font-size: .82rem; }
        .phrase { text-align: center; display: grid; gap: 4px; }
        .phrase .ar { font-family: var(--bb-font-ar); font-size: clamp(1.7rem, 1.2rem + 2vw, 2.4rem); line-height: 1.8; }
        .phrase .ar.long { font-size: clamp(1.05rem, .95rem + .6vw, 1.35rem); line-height: 2; }
        .phrase small { color: var(--bb-muted); }
        .ring {
            position: relative;
            width: min(78vw, 320px);
            aspect-ratio: 1;
            border-radius: 50%;
            display: grid;
            place-items: center;
            background: radial-gradient(circle at 50% 35%, color-mix(in srgb, var(--c) 18%, var(--bb-elevated)), var(--bb-elevated) 70%);
            box-shadow: var(--bb-shadow), inset 0 0 0 1px var(--bb-border);
            touch-action: manipulation;
            user-select: none;
            -webkit-user-select: none;
            transition: transform .08s;
        }
        .ring:active, .ring.pulse { transform: scale(.97); }
        .ring svg { position: absolute; inset: 0; transform: rotate(-90deg); }
        .ring circle { fill: none; stroke-width: 10; }
        .ring .bg { stroke: var(--bb-surface-2); }
        .ring .fg { stroke: var(--c); stroke-linecap: round; transition: stroke-dashoffset .2s var(--bb-ease); }
        .count { display: grid; justify-items: center; gap: 2px; }
        .count strong { font-size: clamp(3.4rem, 2.5rem + 5vw, 5rem); font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1; }
        .count span { color: var(--bb-muted); font-size: .95rem; }
        .stats { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
        .targets { display: flex; gap: 8px; align-items: center; }
        .targets .seg button { min-width: 48px; }
        .hint { color: var(--bb-muted); font-size: .8rem; text-align: center; }
        .reached { color: var(--ct); font-weight: 600; display: inline-flex; gap: 6px; align-items: center; animation: pop .3s var(--bb-ease); }
        @keyframes pop { from { transform: scale(.8); opacity: 0; } }
    `];

    constructor() {
        super();
        const saved = store.get('tasbih.state', {});
        const d = getQuery('d') || saved.dhikr;
        this.dhikr = DHIKR.find(x => x.id === d) ? d : DHIKR[0].id;
        const t = parseInt(getQuery('t') ?? saved.target, 10);
        this.target = TARGETS.includes(t) ? t : 33;
        this.count = saved.dhikr === this.dhikr ? saved.count || 0 : 0;
        this.laps = saved.dhikr === this.dhikr ? saved.laps || 0 : 0;
        this.today = this.loadToday();
        this.pulse = false;
        this._onKey = e => {
            const el = e.composedPath()[0];
            if ((e.key === ' ' || e.key === 'Enter') && !el.closest?.('button, input, select, a')) {
                e.preventDefault();
                this.tap();
            }
        };
    }

    connectedCallback() {
        super.connectedCallback();
        addEventListener('keydown', this._onKey);
    }

    disconnectedCallback() {
        removeEventListener('keydown', this._onKey);
        super.disconnectedCallback();
    }

    loadToday() {
        const t = store.get('tasbih.today');
        return t?.day === new Date().toDateString() ? t.counts : {};
    }

    /** Meanings in the languages chosen under "texts shown"; the Arabic dhikr is always shown. */
    meaning(x) {
        return this.shown(['ar', 'en', 'fr']).filter(l => l !== 'ar').map(l => x[l]).join(' · ');
    }

    get item() {
        return DHIKR.find(x => x.id === this.dhikr);
    }

    save() {
        store.set('tasbih.state', { dhikr: this.dhikr, target: this.target, count: this.count, laps: this.laps });
        store.set('tasbih.today', { day: new Date().toDateString(), counts: this.today });
    }

    tap() {
        this.count++;
        const x = this.item;
        logActivity('tasbih', 1, { label: { ar: x.ar, en: x.tr, fr: x.tr } });
        this.today = { ...this.today, [this.dhikr]: (this.today[this.dhikr] || 0) + 1 };
        if (this.target && this.count >= this.target) {
            this.laps++;
            this.count = 0;
            this.justReached = true;
            navigator.vibrate?.([60, 60, 60]);
        } else {
            this.justReached = false;
            navigator.vibrate?.(10);
        }
        this.pulse = true;
        clearTimeout(this._p);
        this._p = setTimeout(() => (this.pulse = false), 90);
        this.save();
    }

    select(id) {
        this.dhikr = id;
        this.count = 0;
        this.laps = 0;
        this.justReached = false;
        this.save();
    }

    setTarget(t) {
        this.target = t;
        this.count = 0;
        this.laps = 0;
        this.save();
    }

    reset() {
        this.count = 0;
        this.laps = 0;
        this.justReached = false;
        this.save();
    }

    willUpdate(changed) {
        if (changed.has('dhikr') || changed.has('target')) {
            setQuery({ d: this.dhikr, t: this.target });
            const x = this.item;
            saveProgress('tasbih', { ar: x.ar, en: x.tr, fr: x.tr });
        }
    }

    render() {
        const x = this.item;
        const r = 150;
        const c = 2 * Math.PI * r;
        const p = this.target ? this.count / this.target : (this.count % 100) / 100;
        return html`
            <bb-app-bar app="tasbih" langs="ar,en,fr">
                <button slot="actions" class="icon-btn" @click=${() => copyText([x.ar, x.tr, this.meaning(x)].filter(Boolean).join('\n'))}
                        title=${this.t('copy')} aria-label=${this.t('copy')}>${icon('content_copy')}</button>
                <button slot="actions" class="icon-btn" @click=${() => shareContent({ text: `${x.ar} — ${x.tr}` })}
                        title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
            </bb-app-bar>
            <main>
                <bb-cover key="tasbih" tone="amber" glyph="adjust" heading=${pick(appById('tasbih').name, this.lang)}>
                    <div class="chips" role="listbox">
                        ${DHIKR.map(d => html`
                            <button class="chip ${d.id === this.dhikr ? 'active' : ''}" role="option" aria-selected=${d.id === this.dhikr}
                                    @click=${() => this.select(d.id)}>${this.lang === 'ar' ? d.short?.ar ?? d.ar : d.tr}</button>`)}
                    </div>
                    <div class="targets">
                        <span class="hint">${this.t('target')}</span>
                        <div class="seg" role="group">
                            ${TARGETS.map(t => html`<button aria-pressed=${this.target === t} @click=${() => this.setTarget(t)}>${t ? this.num(t) : '∞'}</button>`)}
                        </div>
                    </div>
                    <div slot="peek" class="peek">
                        <span class="chip">${icon('adjust')}${this.lang === 'ar' ? x.short?.ar ?? x.ar : x.tr}</span>
                        <span class="chip">${icon('flag')}${this.target ? this.num(this.target) : '∞'}</span>
                        <span class="chip">${icon('today')}${this.num(this.today[this.dhikr] || 0)}</span>
                    </div>
                </bb-cover>
                <div class="phrase">
                    <span class="ar ${x.ar.length > 60 ? 'long' : ''}" lang="ar">${x.ar}</span>
                    <small>${[x.tr, this.meaning(x)].filter(Boolean).join(' · ')}</small>
                </div>
                <button class="ring ${this.pulse ? 'pulse' : ''}" @click=${() => this.tap()} aria-label="+1">
                    <svg viewBox="0 0 320 320" aria-hidden="true">
                        <circle class="bg" cx="160" cy="160" r=${r}></circle>
                        <circle class="fg" cx="160" cy="160" r=${r} stroke-dasharray=${c} stroke-dashoffset=${c * (1 - p)}></circle>
                    </svg>
                    <span class="count" aria-live="polite">
                        <strong>${this.num(this.count)}</strong>
                        <span>${this.target ? `/ ${this.num(this.target)}` : this.t('free')}</span>
                    </span>
                </button>
                ${this.justReached && this.count === 0 ? html`<span class="reached">${icon('task_alt')}${this.t('reached')}</span>` : ''}
                <div class="stats">
                    <span class="chip">${icon('autorenew')}${this.t('laps', { n: this.num(this.laps) })}</span>
                    <span class="chip">${icon('today')}${this.t('today', { n: this.num(this.today[this.dhikr] || 0) })}</span>
                    <button class="chip" @click=${() => this.reset()}>${icon('restart_alt')}${this.t('reset')}</button>
                </div>
                <p class="hint">${this.t('tap')}</p>
                ${x.virtue ? html`<p class="virtue">${icon('workspace_premium')}<span>${linkHadith(this.digitsIn(pick(x.virtue, this.lang)))}</span></p>` : ''}
            </main>
            <div class="info"><bb-guide .doc=${INFO} key="tasbih.info"></bb-guide></div>
        `;
    }
}

customElements.get('tasbih-app') || customElements.define('tasbih-app', TasbihApp);
