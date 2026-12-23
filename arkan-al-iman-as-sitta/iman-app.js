import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The six pillars of faith (أركان الإيمان): the hadith of Jibril (Muslim 8) with 2:285 and 4:136, each pillar with
// its proofs, then the difference between the pillars of Islam and of faith (49:14; Muslim 8), and faith that grows
// and lessens (48:4; Muslim 35).
const DOC = {
    lead: t('“Faith is to believe in Allah, His angels, His books, His messengers and the Last Day, and to believe in destiny, its good and its bad” (Muslim 8).',
        '«الْإِيمَانُ أَنْ تُؤْمِنَ بِاللَّهِ، وَمَلَائِكَتِهِ، وَكُتُبِهِ، وَرُسُلِهِ، وَالْيَوْمِ الْآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ» (مسلم ٨).',
        '« La foi, c’est croire en Allah, en Ses anges, en Ses livres, en Ses messagers et au Jour dernier, et croire au destin, son bien et son mal » (Mouslim 8).'),
    sections: [
        {
            id: 'six', icon: 'grid_view', title: t('What are the six pillars of faith?', 'ما هي أركان الإيمان الستة؟', 'Quels sont les six piliers de la foi ?'),
            blocks: [
                { verse: [2, 285] },
                { cards: [
                    { icon: 'auto_awesome', title: t('1. Belief in Allah', '١. الإيمان بالله', '1. La foi en Allah'),
                        text: t('That He exists; that He alone is the Lord who creates, provides and governs; that He alone deserves worship; and in His beautiful names and attributes, without likening them to creation (42:11).', 'بوجوده، وبربوبيته فهو الخالق الرازق المدبّر وحده، وبألوهيته فلا يستحق العبادة غيره، وبأسمائه الحسنى وصفاته العلى بلا تمثيل (الشورى: ١١).', 'Qu’Il existe ; qu’Il est Seul le Seigneur qui crée, pourvoit et gouverne ; que Lui Seul mérite l’adoration ; et en Ses beaux noms et attributs, sans les assimiler aux créatures (42:11).'),
                        go: [{ href: '/al-asma-al-husna/', label: t('99 Names', 'الأسماء الحسنى', '99 Noms') }, { href: '/ash-shahadatan/', label: t('The two testimonies', 'الشهادتان', 'Les deux attestations') }] },
                    { icon: 'flight', title: t('2. His angels', '٢. الملائكة', '2. Ses anges'),
                        text: t('Created from light (Muslim 2996), they never disobey Allah (66:6): Jibril brings the revelation, others write our deeds (50:17–18), and many more.', 'خُلقوا من نور (مسلم ٢٩٩٦)، ﴿لَا يَعْصُونَ اللَّهَ مَا أَمَرَهُمْ﴾ (التحريم: ٦): منهم جبريل الموكّل بالوحي، والكتبة الذين يكتبون أعمالنا (ق: ١٧–١٨)، وغيرهم كثير.', 'Créés de lumière (Mouslim 2996), ils ne désobéissent jamais à Allah (66:6) : Jibril apporte la révélation, d’autres écrivent nos actes (50:17-18), et bien d’autres.') },
                    { icon: 'menu_book', title: t('3. His books', '٣. الكتب', '3. Ses livres'),
                        text: t('The scrolls of Ibrahim and Musa, the Torah, the Psalms, the Gospel and the Quran, which confirms what came before it and is preserved by Allah (15:9).', 'صحف إبراهيم وموسى، والتوراة، والزبور، والإنجيل، والقرآن المصدّق لما بين يديه، المحفوظ بحفظ الله (الحجر: ٩).', 'Les feuillets d’Ibrahim et de Moussa, la Torah, les Psaumes, l’Évangile et le Coran, qui confirme ce qui l’a précédé et qu’Allah préserve (15:9).'),
                        go: [{ href: '/al-quran-al-karim/', label: t('The Quran', 'القرآن الكريم', 'Le Coran') }] },
                    { icon: 'campaign', title: t('4. His messengers', '٤. الرسل', '4. Ses messagers'),
                        text: t('All of them, without distinguishing between them (2:285): from Nuh to Muhammad ﷺ, the seal of the prophets (33:40).', 'بجميعهم دون تفريق بينهم (البقرة: ٢٨٥)، من نوح إلى محمد ﷺ خاتم النبيين (الأحزاب: ٤٠).', 'Tous, sans faire de distinction entre eux (2:285) : de Nouh à Mouhammad ﷺ, le sceau des prophètes (33:40).'),
                        go: [{ href: '/shakhsiyyat-min-al-quran-was-sunna/', label: t('People of the Quran', 'شخصيات من القرآن', 'Figures du Coran') }, { href: '/as-sira-an-nabawiyya/', label: t('The Seerah', 'السيرة', 'La Sîra') }] },
                    { icon: 'hourglass_empty', title: t('5. The Last Day', '٥. اليوم الآخر', '5. Le Jour dernier'),
                        text: t('Everything after death: the grave, the resurrection, the reckoning, the scale, the bridge, Paradise and the Fire.', 'وكل ما بعد الموت: القبر، والبعث، والحساب، والميزان، والصراط، والجنة والنار.', 'Tout ce qui suit la mort : la tombe, la résurrection, le jugement, la balance, le pont, le Paradis et le Feu.'),
                        go: [{ href: '/yawm-al-qiyama/', label: t('The Day of Judgement', 'يوم القيامة', 'Le Jour du Jugement') }, { href: '/dhikr-al-mawt/', label: t('Remembering death', 'ذكر الموت', 'Se souvenir de la mort') }] },
                    { icon: 'all_inclusive', title: t('6. Destiny, its good and its bad', '٦. القدر خيره وشره', '6. Le destin, son bien et son mal'),
                        text: t('“Indeed, We created everything with a measure” (54:49): Allah knew it, wrote it, willed it and created it; and “what struck you was never going to miss you” (al-Tirmidhi 2516). It does not take away our choice nor our duty to act.', '﴿إِنَّا كُلَّ شَيْءٍ خَلَقْنَاهُ بِقَدَرٍ﴾ (القمر: ٤٩): علمه الله وكتبه وشاءه وخلقه، و«ما أصابك لم يكن ليخطئك» (الترمذي ٢٥١٦). ولا ينفي اختيارنا ولا وجوب العمل.', '« Nous avons créé toute chose avec mesure » (54:49) : Allah l’a su, écrit, voulu et créé ; et « ce qui t’a atteint ne devait pas te manquer » (at-Tirmidhi 2516). Il n’ôte ni notre choix ni notre devoir d’agir.'),
                        go: [{ href: '/al-ibtila/', label: t('When hardship comes', 'الابتلاء', 'Quand l’épreuve vient') }] }
                ] }
            ]
        },
        {
            id: 'difference', icon: 'compare_arrows', title: t('Pillars of Islam and pillars of faith: the difference', 'ما الفرق بين أركان الإسلام وأركان الإيمان؟', 'Piliers de l’islam et piliers de la foi : la différence'),
            blocks: [
                { cards: [
                    { icon: 'view_week', title: t('The pillars of Islam: five, outward', 'أركان الإسلام: خمسة، ظاهرة', 'Les piliers de l’islam : cinq, extérieurs'),
                        text: t('Acts of the tongue and the limbs: the two testimonies, the prayer, zakat, fasting Ramadan and the Hajj.', 'أعمال اللسان والجوارح: الشهادتان، والصلاة، والزكاة، وصوم رمضان، والحج.', 'Actes de la langue et des membres : les deux attestations, la prière, la zakat, le jeûne du Ramadan et le Hajj.'),
                        go: [{ href: '/arkan-al-islam-al-khamsa/', label: t('The five pillars', 'أركان الإسلام', 'Les cinq piliers') }] },
                    { icon: 'favorite', title: t('The pillars of faith: six, inward', 'أركان الإيمان: ستة، باطنة', 'Les piliers de la foi : six, intérieurs'),
                        text: t('Beliefs of the heart: in Allah, His angels, His books, His messengers, the Last Day and destiny.', 'اعتقادات القلب: بالله وملائكته وكتبه ورسله واليوم الآخر والقدر.', 'Croyances du cœur : en Allah, Ses anges, Ses livres, Ses messagers, le Jour dernier et le destin.') },
                    { icon: 'visibility', title: t('Ihsan: the summit', 'الإحسان: أعلى المراتب', 'L’ihsan : le sommet'),
                        text: t('“To worship Allah as if you see Him; and if you do not see Him, He sees you” (Muslim 8).', '«أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك» (مسلم ٨).', '« Adorer Allah comme si tu Le voyais ; et si tu ne Le vois pas, Lui te voit » (Mouslim 8).') }
                ] },
                { p: t('In the hadith of Jibril, Islam, faith and ihsan are three levels of one religion (Muslim 8). Mentioned together, Islam is the outward and faith the inward; mentioned alone, each includes the other — as the scholars say, “when they are joined they differ, and when they are apart they join”. Every believer is a Muslim, but not every Muslim has reached full faith: “The Bedouins say: We have believed. Say: You have not believed; rather say: We have submitted, for faith has not yet entered your hearts” (49:14).',
                    'في حديث جبريل: الإسلام والإيمان والإحسان ثلاث مراتب لدين واحد (مسلم ٨). وإذا ذُكرا معاً فالإسلام الظاهر والإيمان الباطن، وإذا انفرد أحدهما دخل فيه الآخر، كما قال العلماء: «إذا اجتمعا افترقا، وإذا افترقا اجتمعا». فكل مؤمن مسلم، وليس كل مسلم بلغ كمال الإيمان: ﴿قَالَتِ الْأَعْرَابُ آمَنَّا قُلْ لَمْ تُؤْمِنُوا وَلَكِنْ قُولُوا أَسْلَمْنَا وَلَمَّا يَدْخُلِ الْإِيمَانُ فِي قُلُوبِكُمْ﴾ (الحجرات: ١٤).',
                    'Dans le hadith de Jibril, l’islam, la foi et l’ihsan sont trois degrés d’une seule religion (Mouslim 8). Cités ensemble, l’islam est l’extérieur et la foi l’intérieur ; cités seuls, chacun inclut l’autre — comme disent les savants : « réunis, ils se distinguent ; séparés, ils se rejoignent ». Tout croyant est musulman, mais tout musulman n’a pas atteint la pleine foi : « Les Bédouins ont dit : Nous avons cru. Dis : Vous n’avez pas encore cru ; dites plutôt : Nous nous sommes soumis, car la foi n’est pas encore entrée dans vos cœurs » (49:14).') }
            ]
        },
        {
            id: 'grows', icon: 'trending_up', title: t('Faith grows and lessens', 'الإيمان يزيد وينقص', 'La foi augmente et diminue'),
            blocks: [
                { p: t('It grows with obedience and lessens with sin: “that they may increase in faith along with their faith” (48:4). “Faith has seventy-odd branches; the highest is saying la ilaha illa Allah, the lowest is removing harm from the road, and modesty is a branch of faith” (Muslim 35).',
                    'يزيد بالطاعة وينقص بالمعصية: ﴿لِيَزْدَادُوا إِيمَانًا مَعَ إِيمَانِهِمْ﴾ (الفتح: ٤). «الإيمان بضع وسبعون شعبة، فأفضلها قول لا إله إلا الله، وأدناها إماطة الأذى عن الطريق، والحياء شعبة من الإيمان» (مسلم ٣٥).',
                    'Elle augmente par l’obéissance et diminue par le péché : « afin qu’ils ajoutent une foi à leur foi » (48:4). « La foi a soixante-dix et quelques branches ; la plus haute est de dire la ilaha illa Allah, la plus basse d’ôter un obstacle du chemin, et la pudeur est une branche de la foi » (Mouslim 35).') },
                { links: [{ href: '/at-tawhid/', icon: 'looks_one', label: t('Tawhid and its opposite', 'التوحيد', 'Le tawhid et son contraire') }, 
                    { href: '/taarraf-ala-al-islam/', icon: 'public', label: t('Discover Islam', 'تعرّف على الإسلام', 'Découvrir l’islam') },
                    { href: '/arkan-al-islam-wal-iman/', icon: 'foundation', label: t('Pillars for children', 'الأركان للأطفال', 'Les piliers pour les enfants') }
                ] }
            ]
        }
    ]
};

makeGuideApp('iman', DOC, { ar: 'أركان الإيمان الستة', en: 'The six pillars of faith', fr: 'Les six piliers de la foi' }, { saveProgress });
