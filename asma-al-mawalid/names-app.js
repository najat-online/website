import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './baby-names.js';

// Names for a newborn (أسماء المواليد): the list with meanings and a shortlist (<baby-names>), then the best names,
// the names to avoid and why, and when and how to name. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('A name is the first gift to a child, and it is called by it in this world and the next. Here are names with their meanings, the best of them, and those to avoid.',
        'الاسم أول هدية للمولود، يُدعى به في الدنيا والآخرة. هنا أسماء بمعانيها، وأفضلها، وما يُتجنّب منها.',
        'Le nom est le premier cadeau fait à l’enfant, et on l’appellera ainsi ici-bas et dans l’au-delà. Voici des noms avec leur sens, les meilleurs, et ceux à éviter.'),
    sections: [
        {
            id: 'names', icon: 'badge', title: t('Names and meanings', 'أسماء ومعانيها', 'Noms et sens'),
            blocks: [
                { html: html`<baby-names></baby-names>` },
                { tip: t('Tap the heart to keep a shortlist: it stays on this device, to choose together calmly.', 'اضغط القلب لتحفظ قائمة مختصرة على هذا الجهاز، لتختارا معًا على مهل.', 'Touche le cœur pour garder une présélection sur cet appareil, et choisir ensemble tranquillement.'), icon: 'favorite' }
            ]
        },
        {
            id: 'best', icon: 'star', title: t('The best names', 'أحب الأسماء', 'Les meilleurs noms'),
            blocks: [
                H('“The most beloved of your names to Allah are ʿAbdullah and ʿAbd al-Rahman.”',
                    '«إِنَّ أَحَبَّ أَسْمَائِكُمْ إِلَى اللَّهِ عَبْدُ اللَّهِ وَعَبْدُ الرَّحْمَنِ».',
                    '« Les plus aimés de vos noms auprès d’Allah sont ʿAbdoullah et ʿAbd ar-Rahman. »',
                    t('Muslim 2132', 'مسلم ٢١٣٢', 'Mouslim 2132')),
                H('“Name yourselves with my name, but do not take my kunya.”',
                    '«تَسَمَّوْا بِاسْمِي، وَلَا تَكْتَنُوا بِكُنْيَتِي».',
                    '« Nommez-vous de mon nom, mais ne prenez pas mon surnom (kounya). »',
                    t('Bukhari 6188', 'البخاري ٦١٨٨', 'Boukhari 6188')),
                { list: [
                    t('Names of servitude to Allah: ʿAbd followed by one of His names.', 'أسماء العبودية لله: عبد مضافًا إلى اسم من أسمائه.', 'Les noms de servitude envers Allah : ʿAbd suivi de l’un de Ses noms.'),
                    t('The names of the prophets, of the Companions and of the righteous.', 'أسماء الأنبياء والصحابة والصالحين.', 'Les noms des prophètes, des Compagnons et des vertueux.'),
                    t('Any name with a good meaning, easy to say, that the child will be glad to carry.', 'كل اسم حسن المعنى، سهل النطق، يسعد الولد بحمله.', 'Tout nom au beau sens, facile à prononcer, que l’enfant sera heureux de porter.')
                ] }
            ]
        },
        {
            id: 'avoid', icon: 'block', title: t('Names to avoid', 'أسماء تُتجنّب', 'Les noms à éviter'),
            blocks: [
                { cards: [
                    { icon: 'do_not_disturb_on', title: t('Forbidden: ʿAbd of other than Allah', 'محرّم: التعبيد لغير الله', 'Interdit : ʿAbd d’autre qu’Allah'), text: t('ʿAbd al-Nabi, ʿAbd al-Rasul, ʿAbd al-Husayn, ʿAbd al-Kaʿba: servitude is to Allah alone, and the scholars agree these are not allowed.', 'عبد النبي، عبد الرسول، عبد الحسين، عبد الكعبة: العبودية لله وحده، واتفق العلماء على تحريمها.', 'ʿAbd an-Nabi, ʿAbd ar-Rassoul, ʿAbd al-Houssayn, ʿAbd al-Kaʿba : la servitude n’est qu’envers Allah, et les savants s’accordent à les interdire.') },
                    { icon: 'do_not_disturb_on', title: t('Forbidden: names that belong to Allah alone', 'محرّم: ما لا يليق إلا بالله', 'Interdit : les noms propres à Allah'), text: t('al-Ahad, al-Samad, al-Khaliq, al-Razzaq, or “king of kings”: “The most humiliated name before Allah on the Day of Resurrection is a man called king of kings” (Bukhari 6205, Muslim 2143).', 'الأحد، الصمد، الخالق، الرزاق، أو «ملك الأملاك»: «أَخْنَعُ اسْمٍ عِنْدَ اللَّهِ رَجُلٌ تَسَمَّى مَلِكَ الْأَمْلَاكِ» (البخاري ٦٢٠٥، مسلم ٢١٤٣).', 'al-Ahad, as-Samad, al-Khaliq, ar-Razzaq, ou « roi des rois » : « Le nom le plus vil auprès d’Allah est un homme qui s’appelle roi des rois » (Boukhari 6205, Mouslim 2143).') },
                    { icon: 'sentiment_dissatisfied', title: t('Bad meanings', 'المعاني القبيحة', 'Les mauvais sens'), text: t('He ﷺ changed the name ʿAsiya (disobedient) to Jamila (beautiful) (Muslim 2139), and offered to change Hazn (hardness, grief) to Sahl (ease) (Bukhari 6190).', 'غيّر ﷺ اسم عاصية إلى جميلة (مسلم ٢١٣٩)، وأراد أن يغيّر اسم حَزْن إلى سهل (البخاري ٦١٩٠).', 'Il ﷺ changea le nom ʿAsiya (désobéissante) en Jamila (belle) (Mouslim 2139), et proposa de changer Hazn (dureté, chagrin) en Sahl (facilité) (Boukhari 6190).') },
                    { icon: 'workspace_premium', title: t('Praising oneself', 'تزكية النفس', 'Se faire l’éloge'), text: t('He ﷺ changed Barra (the pious) to Zaynab and said: “Do not claim purity for yourselves; Allah knows best who among you is pious” (Muslim 2142).', 'غيّر ﷺ اسم بَرّة إلى زينب، وقال: «لَا تُزَكُّوا أَنْفُسَكُمُ، اللَّهُ أَعْلَمُ بِأَهْلِ الْبِرِّ مِنْكُمْ» (مسلم ٢١٤٢).', 'Il ﷺ changea Barra (la pieuse) en Zaynab et dit : « Ne vous attribuez pas la pureté ; Allah connaît mieux les pieux parmi vous » (Mouslim 2142).') },
                    { icon: 'gpp_bad', title: t('Tyrants and other faiths', 'الطغاة وشعائر غير المسلمين', 'Tyrans et autres religions'), text: t('Pharaoh, Haman, Qarun; names of idols; and names that mark another religion.', 'فرعون وهامان وقارون، وأسماء الأصنام، والأسماء التي هي شعار لدين آخر.', 'Pharaon, Haman, Qaroun ; les noms d’idoles ; et les noms qui marquent une autre religion.') }
                ] }
            ]
        },
        {
            id: 'when', icon: 'child_care', title: t('When and how', 'متى وكيف', 'Quand et comment'),
            blocks: [
                H('“A son was born to me tonight, and I named him with the name of my father Ibrahim.”',
                    '«وُلِدَ لِيَ اللَّيْلَةَ غُلَامٌ، فَسَمَّيْتُهُ بِاسْمِ أَبِي إِبْرَاهِيمَ».',
                    '« Un garçon m’est né cette nuit, et je l’ai appelé du nom de mon père Ibrahim. »',
                    t('Muslim 2315', 'مسلم ٢٣١٥', 'Mouslim 2315')),
                H('“Every boy is held in pledge by his ʿaqiqa: it is slaughtered for him on his seventh day, his head is shaved, and he is named.”',
                    '«كُلُّ غُلَامٍ رَهِينَةٌ بِعَقِيقَتِهِ، تُذْبَحُ عَنْهُ يَوْمَ سَابِعِهِ، وَيُحْلَقُ، وَيُسَمَّى».',
                    '« Tout garçon est en gage de son ʿaqiqa : on sacrifie pour lui le septième jour, on lui rase la tête, et on lui donne un nom. »',
                    t('Abu Dawud 2838', 'أبو داود ٢٨٣٨', 'Abou Dawoud 2838')),
                { p: t('So the name may be given on the day of birth or on the seventh day; both are Sunnah. The Prophet ﷺ also did the tahnik, softening a date and rubbing it on the newborn’s palate (Bukhari 5467). The father has the final say, after consulting the mother: choose together.',
                    'فيجوز التسمية يوم الولادة أو اليوم السابع، وكلاهما سنة. وكان ﷺ يحنّك المولود بتمرة يمضغها ويدلك بها حنكه (البخاري ٥٤٦٧). والتسمية حق الأب بعد مشاورة الأم، فاختارا معًا.',
                    'Le nom peut donc être donné le jour de la naissance ou le septième jour ; les deux sont Sunna. Le Prophète ﷺ faisait aussi le tahnik : une datte mâchée frottée sur le palais du nouveau-né (Boukhari 5467). Le père a le dernier mot, après avoir consulté la mère : choisissez ensemble.') },
                { links: [
                    { href: '/al-mawlud/', icon: 'child_care', label: t('The newborn', 'المولود', 'Le nouveau-né') },
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'L’éducation des enfants') },
                    { href: '/al-asma-al-husna/', icon: 'auto_awesome', label: t('The names of Allah', 'أسماء الله الحسنى', 'Les noms d’Allah') }
                ] }
            ]
        }
    ]
};

makeGuideApp('babynames', DOC, { ar: 'أسماء المواليد', en: 'Baby names', fr: 'Prénoms pour bébé' }, { saveProgress });
