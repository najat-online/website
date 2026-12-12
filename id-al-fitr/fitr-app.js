import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Eid al-Fitr (عيد الفطر): its rituals in order, from the night of Eid to the six days of Shawwal, with a
// checklist. The takbir, the prayer and zakat al-fitr have their own apps, linked here.
const DOC = {
    lead: t('“…and that you complete the number of days and magnify Allah for having guided you, that you may be grateful.” (2:185) The day of joy after the month of fasting.',
        '«وَلِتُكْمِلُوا الْعِدَّةَ وَلِتُكَبِّرُوا اللَّهَ عَلَى مَا هَدَاكُمْ وَلَعَلَّكُمْ تَشْكُرُونَ» (البقرة: ١٨٥). يوم الفرح بعد شهر الصيام.',
        '« …afin que vous complétiez le nombre de jours et proclamiez la grandeur d’Allah pour vous avoir guidés, peut-être serez-vous reconnaissants. » (2:185) Le jour de joie après le mois du jeûne.'),
    sections: [
        {
            id: 'steps', icon: 'checklist', title: t('The rituals, in order', 'السنن بالترتيب', 'Les rites, dans l’ordre'),
            blocks: [
                { steps: [
                    { title: t('Zakat al-fitr, before the prayer', 'زكاة الفطر قبل الصلاة', 'La zakat al-fitr, avant la prière'), text: t('A saʿ of food for each person in the household, given before people go out to the prayer (Bukhari 1503); it may be given a day or two before (Bukhari 1511). “A purification for the one who fasted… and food for the poor” (Abu Dawud 1609).', 'صاع من طعام عن كل فرد، تُخرج قبل خروج الناس إلى الصلاة (البخاري ١٥٠٣)، ويجوز قبل العيد بيوم أو يومين (البخاري ١٥١١). «طُهْرَةً لِلصَّائِمِ… وَطُعْمَةً لِلْمَسَاكِينِ» (أبو داود ١٦٠٩).', 'Un saʿ de nourriture par personne du foyer, donné avant que les gens sortent pour la prière (Boukhari 1503) ; possible un ou deux jours avant (Boukhari 1511). « Une purification pour le jeûneur… et une nourriture pour les pauvres » (Abou Daoud 1609).') },
                    { title: t('The takbir', 'التكبير', 'Le takbir'), text: t('From sunset on the last day of Ramadan until the prayer begins, aloud for men, at home, in the street and at the mosque.', 'من غروب شمس آخر يوم من رمضان حتى تبدأ الصلاة، يجهر به الرجال في البيوت والطرقات والمساجد.', 'Du coucher du soleil du dernier jour de Ramadan jusqu’au début de la prière, à voix haute pour les hommes, à la maison, dans la rue et à la mosquée.') },
                    { title: t('Ghusl, perfume and your best clothes', 'الغسل والطيب وأحسن الثياب', 'Le ghousl, le parfum et vos plus beaux habits'), text: t('Ibn ʿUmar bathed before going out on the day of Eid (Muwatta Malik); ʿUmar offered the Prophet ﷺ a robe “to beautify yourself for Eid” (Bukhari 948).', 'كان ابن عمر يغتسل يوم الفطر قبل أن يغدو (موطأ مالك)، وعرض عمر على النبي ﷺ حلّة «تَجَمَّلْ بِهَا لِلْعِيدِ» (البخاري ٩٤٨).', 'Ibn ʿOumar se lavait avant de sortir le jour de l’Aïd (Mouwatta Malik) ; ʿOumar offrit au Prophète ﷺ un habit « pour te faire beau à l’Aïd » (Boukhari 948).') },
                    { title: t('Eat dates before going out', 'كُل تمرات قبل الخروج', 'Mangez des dattes avant de sortir'), text: t('He ﷺ did not go out on the day of al-Fitr until he had eaten some dates, an odd number (Bukhari 953).', 'كان ﷺ لا يغدو يوم الفطر حتى يأكل تمرات، ويأكلهن وتراً (البخاري ٩٥٣).', 'Il ﷺ ne sortait pas le jour d’al-Fitr avant d’avoir mangé des dattes, en nombre impair (Boukhari 953).') },
                    { title: t('The whole family goes out', 'خروج الأسرة كلها', 'Toute la famille sort'), text: t('Women and girls too, even those in their menses, who stay apart from the prayer place and share in the good and the duʿa (Bukhari 324, Muslim 890).', 'حتى النساء والبنات والحُيّض، يعتزلن المصلى ويشهدن الخير ودعوة المسلمين (البخاري ٣٢٤، مسلم ٨٩٠).', 'Les femmes et les filles aussi, même celles qui ont leurs règles, qui se tiennent à l’écart du lieu de prière et prennent part au bien et aux invocations (Boukhari 324, Mouslim 890).') },
                    { title: t('Pray, and listen to the sermon', 'صلِّ واستمع الخطبة', 'Priez, et écoutez le sermon'), text: t('Two rakʿas with extra takbirs, then the sermon.', 'ركعتان بتكبيرات زوائد، ثم الخطبة.', 'Deux rakʿas avec des takbirs supplémentaires, puis le sermon.') },
                    { title: t('Return by another way', 'ارجع من طريق آخر', 'Rentrez par un autre chemin'), text: t('On the day of Eid he ﷺ changed his route (Bukhari 986).', 'كان ﷺ إذا كان يوم عيد خالف الطريق (البخاري ٩٨٦).', 'Le jour de l’Aïd il ﷺ changeait de chemin (Boukhari 986).') },
                    { title: t('Greet, visit, rejoice', 'هنّئ وزُر وافرح', 'Saluez, visitez, réjouissez-vous'), text: t('The Companions said to each other «تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ» (Ibn Hajar, Fath al-Bari: a good chain). Visit family, give gifts to children, and enjoy what is lawful: “so the Jews know there is room in our religion” (Ahmad 24855).', 'كان الصحابة يقولون: «تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ» (ابن حجر، فتح الباري: إسناده حسن). صِل رحمك، وأهدِ الصغار، وافرح بالمباح: «لِتَعْلَمَ يَهُودُ أَنَّ فِي دِينِنَا فُسْحَةً» (أحمد ٢٤٨٥٥).', 'Les Compagnons se disaient «تَقَبَّلَ اللَّهُ مِنَّا وَمِنْكُمْ» (Ibn Hajar, Fath al-Bari : chaîne bonne). Visitez la famille, offrez aux enfants, profitez du licite : « que les juifs sachent qu’il y a de l’ampleur dans notre religion » (Ahmad 24855).') }] },
                { tip: t('No fasting on the day of Eid: he ﷺ forbade fasting on the two Eids (Bukhari 1990, Muslim 1137).', 'لا صيام يوم العيد، فقد نهى ﷺ عن صوم يومي العيدين (البخاري ١٩٩٠، مسلم ١١٣٧).', 'Pas de jeûne le jour de l’Aïd : il ﷺ a interdit de jeûner les deux Aïds (Boukhari 1990, Mouslim 1137).'), icon: 'no_meals' }
            ]
        },
        {
            id: 'check', icon: 'task_alt', title: t('My Eid', 'عيدي', 'Mon Aïd'),
            blocks: [
                { check: { id: 'day', items: [
                    { text: t('Zakat al-fitr given', 'أخرجت زكاة الفطر', 'Zakat al-fitr donnée') },
                    { text: t('Takbir from the night of Eid', 'كبّرت من ليلة العيد', 'Takbir depuis la nuit de l’Aïd'), tag: 'sunnah' },
                    { text: t('Ghusl, perfume, best clothes', 'اغتسلت وتطيّبت ولبست أحسن الثياب', 'Ghousl, parfum, beaux habits'), tag: 'sunnah' },
                    { text: t('Dates, an odd number', 'تمرات وتراً', 'Des dattes, en nombre impair'), tag: 'sunnah' },
                    { text: t('The Eid prayer and sermon', 'صلاة العيد والخطبة', 'La prière et le sermon de l’Aïd') },
                    { text: t('Back by another way', 'رجعت من طريق آخر', 'Retour par un autre chemin'), tag: 'sunnah' },
                    { text: t('Visited my family', 'وصلت رحمي', 'Visité ma famille') },
                    { text: t('Planned the six days of Shawwal', 'نويت صيام ست من شوال', 'Prévu les six jours de Chawwal') }] } }
            ]
        },
        {
            id: 'after', icon: 'event_repeat', title: t('After Eid: six days of Shawwal', 'بعد العيد: ست من شوال', 'Après l’Aïd : six jours de Chawwal'),
            blocks: [
                { hadith: { text: t('“Whoever fasts Ramadan and follows it with six days of Shawwal, it is as if he fasted all his life.”', '«مَنْ صَامَ رَمَضَانَ ثُمَّ أَتْبَعَهُ سِتًّا مِنْ شَوَّالٍ كَانَ كَصِيَامِ الدَّهْرِ».', '« Celui qui jeûne le Ramadan puis le fait suivre de six jours de Chawwal, c’est comme s’il avait jeûné toute sa vie. »'), ref: t('Muslim 1164 (Abu Ayyub)', 'مسلم ١١٦٤ (أبو أيوب)', 'Mouslim 1164 (Abou Ayyoub)') } },
                { links: [
                    { href: '/takbirat-al-id/', icon: 'celebration', label: t('Eid takbir', 'تكبيرات العيد', 'Le takbir de l’Aïd') },
                    { href: '/salat-al-idayn/', icon: 'diversity_2', label: t('The Eid prayer', 'صلاة العيد', 'La prière de l’Aïd') },
                    { href: '/az-zakat/?view=guide&sec=fitr', icon: 'payments', label: t('Zakat al-fitr', 'زكاة الفطر', 'Zakat al-fitr') },
                    { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('Voluntary fasts', 'صيام التطوع', 'Jeûnes surérogatoires') }] }
            ]
        }
    ]
};

makeGuideApp('fitr', DOC, { ar: 'عيد الفطر', en: 'Eid al-Fitr', fr: 'L’Aïd al-Fitr' }, { saveProgress });
