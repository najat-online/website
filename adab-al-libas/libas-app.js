import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The etiquette of clothing and adornment: beauty without pride, what is forbidden, the sunnahs of dressing, and
// the duʿa for new clothes. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Clothing is a blessing that covers and adorns. Islam asks for beauty, cleanliness and modesty, and forbids only pride and what imitates the other sex.',
        'اللباس نعمة تستر وتزيّن. والإسلام يحب الجمال والنظافة والحياء، ولا ينهى إلا عن الكبر وتشبّه أحد الجنسين بالآخر.',
        'Le vêtement est un bienfait qui couvre et embellit. L’islam aime la beauté, la propreté et la pudeur, et n’interdit que l’orgueil et l’imitation de l’autre sexe.'),
    sections: [
        {
            id: 'blessing', icon: 'checkroom', title: t('A blessing from Allah', 'نعمة من الله', 'Un bienfait d’Allah'),
            blocks: [
                { verse: [7, 26, 26] },
                { verse: [7, 31, 31] },
                H('“No one will enter Paradise who has an atom’s weight of pride in his heart.” A man said: “A man likes his clothes to be fine and his sandals fine.” He said: “Allah is beautiful and loves beauty. Pride is rejecting the truth and looking down on people.”',
                    '«لَا يَدْخُلُ الْجَنَّةَ مَنْ كَانَ فِي قَلْبِهِ مِثْقَالُ ذَرَّةٍ مِنْ كِبْرٍ». قَالَ رَجُلٌ: إِنَّ الرَّجُلَ يُحِبُّ أَنْ يَكُونَ ثَوْبُهُ حَسَنًا وَنَعْلُهُ حَسَنَةً. قَالَ: «إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ، الْكِبْرُ بَطَرُ الْحَقِّ وَغَمْطُ النَّاسِ».',
                    '« N’entrera pas au Paradis celui qui a dans son cœur le poids d’un atome d’orgueil. » Un homme dit : « On aime que son vêtement soit beau et ses sandales belles. » Il dit : « Allah est beau et aime la beauté. L’orgueil, c’est rejeter la vérité et mépriser les gens. »',
                    t('Muslim 91', 'مسلم ٩١', 'Mouslim 91')),
                { p: t('“Allah loves to see the trace of His blessing on His servant” (al-Tirmidhi 2819, graded hasan): dress well within your means, without waste.', '«إِنَّ اللَّهَ يُحِبُّ أَنْ يَرَى أَثَرَ نِعْمَتِهِ عَلَى عَبْدِهِ» (الترمذي ٢٨١٩، وحسّنه): البس الحسن على قدر سعتك بلا إسراف.', '« Allah aime voir la trace de Son bienfait sur Son serviteur » (at-Tirmidhi 2819, jugé hasan) : habille-toi bien selon tes moyens, sans gaspillage.') }
            ]
        },
        {
            id: 'forbidden', icon: 'block', title: t('What is forbidden', 'ما نُهي عنه', 'Ce qui est interdit'),
            blocks: [
                H('“Allah will not look at the one who drags his garment out of pride.”',
                    '«لَا يَنْظُرُ اللَّهُ يَوْمَ الْقِيَامَةِ إِلَى مَنْ جَرَّ ثَوْبَهُ خُيَلَاءَ».',
                    '« Allah ne regardera pas, au Jour de la Résurrection, celui qui traîne son vêtement par orgueil. »',
                    t('Bukhari 5783', 'البخاري ٥٧٨٣', 'Boukhari 5783')),
                H('The Messenger of Allah ﷺ cursed the men who imitate women and the women who imitate men.',
                    'لعن رسول الله ﷺ المتشبّهين من الرجال بالنساء، والمتشبّهات من النساء بالرجال.',
                    'Le Messager d’Allah ﷺ a maudit les hommes qui imitent les femmes et les femmes qui imitent les hommes.',
                    t('Bukhari 5885', 'البخاري ٥٨٨٥', 'Boukhari 5885')),
                H('“Silk and gold are forbidden to the men of my Ummah and permitted to its women.”',
                    '«حُرِّمَ لِبَاسُ الْحَرِيرِ وَالذَّهَبِ عَلَى ذُكُورِ أُمَّتِي، وَأُحِلَّ لِإِنَاثِهِمْ».',
                    '« La soie et l’or sont interdits aux hommes de ma Oumma et permis à ses femmes. »',
                    t('al-Tirmidhi 1720, graded sahih', 'الترمذي ١٧٢٠، وصححه', 'at-Tirmidhi 1720, jugé authentique')),
                { list: [
                    t('Clothes that do not cover what must be covered, or that are tight or see-through.', 'ما لا يستر العورة، أو يصفها لضيقه أو شفافيته.', 'Ce qui ne couvre pas ce qui doit l’être, ou le moule ou le laisse voir.'),
                    t('Clothes of fame worn to be pointed at, and images or words that go against faith.', 'ثوب الشهرة يُلبس ليُشار إليه، والصور والعبارات المخالفة للدين.', 'Le vêtement de célébrité porté pour être montré du doigt, et les images ou mots contraires à la foi.')
                ] },
                { links: [{ href: '/al-hijab/', icon: 'checkroom', label: t('Wearing the hijab', 'الحجاب: ستر الرأس والبدن', 'Porter le hijab') }, { href: '/ahkam-az-zina/', icon: 'spa', label: t('Adornment rulings', 'أحكام الزينة', 'Règles de la parure') }, { href: '/al-mara-fil-islam/', icon: 'woman', label: t('Women in Islam', 'المرأة في الإسلام', 'La femme en islam') }] }
            ]
        },
        {
            id: 'sunnah', icon: 'auto_awesome', title: t('The sunnahs of dressing', 'سنن اللباس', 'Les sunnas de l’habillement'),
            blocks: [
                { list: [
                    t('Start with the right when putting on, and with the left when taking off (Bukhari 5855, for sandals).', 'ابدأ باليمين في اللبس، وباليسار في النزع (البخاري ٥٨٥٥، في النعل).', 'Commence par la droite pour mettre, et par la gauche pour retirer (Boukhari 5855, pour les sandales).'),
                    t('Say «بسم الله» when dressing and undressing.', 'قل «بسم الله» عند اللبس والنزع.', 'Dis «بسم الله» en t’habillant et en te déshabillant.'),
                    t('White clothes: “Wear white, for it is among your best clothes” (al-Tirmidhi 994).', 'الثياب البيض: «الْبَسُوا مِنْ ثِيَابِكُمُ الْبَيَاضَ فَإِنَّهَا مِنْ خَيْرِ ثِيَابِكُمْ» (الترمذي ٩٩٤).', 'Les vêtements blancs : « Portez du blanc, c’est parmi vos meilleurs vêtements » (at-Tirmidhi 994).'),
                    t('Perfume, combing, and clean clothes for the prayer, Friday and the Eid.', 'الطيب والترجّل والثياب النظيفة للصلاة والجمعة والعيد.', 'Le parfum, se peigner, et des vêtements propres pour la prière, le vendredi et l’Aïd.')
                ] }
            ]
        },
        {
            id: 'new', icon: 'new_releases', title: t('New clothes', 'الثوب الجديد', 'Un vêtement neuf'),
            blocks: [
                H('When he ﷺ put on a new garment he named it, then said: “O Allah, praise is Yours: You clothed me with it. I ask You for its good and the good of what it was made for, and I seek refuge in You from its evil and the evil of what it was made for.”',
                    'كان ﷺ إذا استجدّ ثوبًا سمّاه باسمه، ثم يقول: «اللَّهُمَّ لَكَ الْحَمْدُ، أَنْتَ كَسَوْتَنِيهِ، أَسْأَلُكَ مِنْ خَيْرِهِ وَخَيْرِ مَا صُنِعَ لَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّهِ وَشَرِّ مَا صُنِعَ لَهُ».',
                    'Quand il ﷺ mettait un vêtement neuf, il le nommait, puis disait : « Ô Allah, à Toi la louange : c’est Toi qui m’en as vêtu. Je Te demande son bien et le bien de ce pour quoi il a été fait, et je cherche refuge auprès de Toi contre son mal et le mal de ce pour quoi il a été fait. »',
                    t('Abu Dawud 4020, graded sahih by al-Albani', 'أبو داود ٤٠٢٠، وصححه الألباني', 'Abou Daoud 4020, jugé authentique par al-Albani')),
                { tip: t('Give away an old garment when you buy a new one: what you no longer wear may be someone’s best.', 'تصدّق بثوب قديم كلما اشتريت جديدًا: فما لم تعد تلبسه قد يكون أحسن ما عند غيرك.', 'Donne un vieux vêtement quand tu en achètes un neuf : ce que tu ne portes plus peut être le meilleur d’un autre.') }
            ]
        }
    ]
};

makeGuideApp('libas', DOC, { ar: 'آداب اللباس والزينة', en: 'Clothing and adornment', fr: 'Vêtements et parure' }, { saveProgress });
