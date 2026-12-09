import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The prayer of the two Eids, al-Fitr and al-Adha: the sunnah of the morning, the prayer step by step
// with its takbirat (and how the schools count them), the sermon, and what differs between the two days.
// Hadith wording checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const DOC = {
    lead: t('Two days of joy after two great acts of worship: the fast of Ramadan and the days of Hajj. How to spend the morning and pray the Eid prayer.',
        'يوما فرحٍ بعد عبادتين عظيمتين: صيام رمضان وأيام الحج. كيف تقضي صباح العيد وتصلي صلاته.',
        'Deux jours de joie après deux grandes adorations : le jeûne de Ramadan et les jours du Hajj. Comment passer la matinée et accomplir la prière de l’Aïd.'),
    sections: [
        {
            id: 'morning', icon: 'wb_sunny', title: t('The morning of Eid', 'صباح العيد', 'Le matin de l’Aïd'),
            blocks: [
                { list: [
                    t('Take a bath (ghusl), wear your best clothes and perfume (men). ʿUmar offered the Prophet ﷺ a garment “to adorn yourself for Eid” (Bukhari 948).', 'اغتسل، والبس أحسن ثيابك وتطيّب (للرجال). عرض عمر على النبي ﷺ حلّة قائلاً: «تَجَمَّلْ بِهَا لِلْعِيدِ» (البخاري ٩٤٨).', 'Prenez un bain (ghusl), mettez vos plus beaux habits et du parfum (hommes). ʿOmar proposa au Prophète ﷺ un vêtement « pour te parer pour l’Aïd » (Boukhari 948).'),
                    t('Say the takbir from the night of Eid until the prayer begins.', 'كبّر من ليلة العيد إلى أن تبدأ الصلاة.', 'Dites le takbir depuis la nuit de l’Aïd jusqu’au début de la prière.'),
                    t('Go to the prayer by one way and come back by another.', 'اذهب إلى المصلى من طريق وارجع من آخر.', 'Allez à la prière par un chemin et revenez par un autre.'),
                    t('Take the whole family: women and girls too — even those who are not praying come to witness the good and the supplication.', 'اصطحب أهلك كلهم، النساء والبنات أيضاً، حتى الحُيّض يشهدن الخير ودعوة المسلمين ويعتزلن المصلى.', 'Emmenez toute la famille : femmes et filles aussi — même celles qui ne prient pas viennent assister au bien et à l’invocation.')] },
                { hadith: { text: t('“On the day of Eid the Prophet ﷺ would take a different way.”', '«كَانَ النَّبِيُّ ﷺ إِذَا كَانَ يَوْمُ عِيدٍ خَالَفَ الطَّرِيقَ».', '« Le jour de l’Aïd, le Prophète ﷺ prenait un autre chemin. »'), ref: t('Bukhari 986', 'البخاري ٩٨٦', 'Boukhari 986') } },
                { p: t('The women attending, even those in their period, who keep away from the place of prayer: Bukhari 974.', 'خروج النساء والحُيّض يعتزلن المصلى: البخاري ٩٧٤.', 'La présence des femmes, même celles qui ont leurs règles et se tiennent à l’écart du lieu de prière : Boukhari 974.') },
                { links: [{ href: '/takbirat-al-id/', icon: 'celebration', label: t('The Eid takbir', 'تكبيرات العيد', 'Le takbir de l’Aïd') }] }
            ]
        },
        {
            id: 'two', icon: 'compare_arrows', title: t('What differs between the two Eids', 'الفرق بين العيدين', 'Ce qui diffère entre les deux Aïds'),
            blocks: [
                { cards: [
                    { icon: 'dark_mode', title: t('Eid al-Fitr (1 Shawwal)', 'عيد الفطر (١ شوال)', 'Aïd al-Fitr (1ᵉʳ chawwal)'),
                      text: t('Eat an odd number of dates before going out. Give zakat al-fitr before the prayer.', 'كُل تمرات وتراً قبل الخروج، وأخرج زكاة الفطر قبل الصلاة.', 'Mangez un nombre impair de dattes avant de sortir. Donnez la zakat al-fitr avant la prière.') },
                    { icon: 'pets', title: t('Eid al-Adha (10 Dhu l-Hijja)', 'عيد الأضحى (١٠ ذي الحجة)', 'Aïd al-Adha (10 dhou l-hijja)'),
                      text: t('Do not eat until you come back from the prayer; then sacrifice, after the prayer.', 'لا تأكل حتى ترجع من الصلاة، ثم اذبح أضحيتك بعدها.', 'Ne mangez pas avant de revenir de la prière ; puis sacrifiez, après la prière.') }] },
                { hadith: { text: t('“He would not go out on the morning of al-Fitr until he had eaten some dates” — and he ate them in an odd number.', '«لاَ يَغْدُو يَوْمَ الْفِطْرِ حَتَّى يَأْكُلَ تَمَرَاتٍ… وَيَأْكُلُهُنَّ وِتْرًا».', '« Il ne sortait pas le matin d’al-Fitr avant d’avoir mangé des dattes » — et il les mangeait en nombre impair.'), ref: t('Bukhari 953', 'البخاري ٩٥٣', 'Boukhari 953') } },
                { hadith: { text: t('“The Prophet ﷺ would not go out on the day of al-Fitr until he had eaten, and would not eat on the day of al-Adha until he had prayed.”', '«كَانَ النَّبِيُّ ﷺ لاَ يَخْرُجُ يَوْمَ الْفِطْرِ حَتَّى يَطْعَمَ، وَلاَ يَطْعَمُ يَوْمَ الأَضْحَى حَتَّى يُصَلِّيَ».', '« Le Prophète ﷺ ne sortait pas le jour d’al-Fitr avant d’avoir mangé, et ne mangeait pas le jour d’al-Adha avant d’avoir prié. »'), ref: t('Tirmidhi 542', 'الترمذي ٥٤٢', 'Tirmidhi 542') } },
                { hadith: { text: t('“He ordered that it [zakat al-fitr] be given before the people go out to the prayer.”', '«…وَأَمَرَ بِهَا أَنْ تُؤَدَّى قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلاَةِ».', '« Il ordonna qu’elle [la zakat al-fitr] soit donnée avant que les gens sortent pour la prière. »'), ref: t('Bukhari 1503', 'البخاري ١٥٠٣', 'Boukhari 1503') } },
                { links: [
                    { href: '/az-zakat/', icon: 'payments', label: t('Zakat al-fitr', 'زكاة الفطر', 'La zakat al-fitr') },
                    { href: '/al-udhiya/', icon: 'pets', label: t('The sacrifice (udhiya)', 'الأضحية', 'Le sacrifice (oudhiya)') }] }
            ]
        },
        {
            id: 'prayer', icon: 'mosque', title: t('The prayer step by step', 'الصلاة خطوة خطوة', 'La prière pas à pas'),
            blocks: [
                { p: t('Two rakʿas, prayed aloud, after the sun has risen (about a quarter of an hour after sunrise) and before noon — with no adhan and no iqama, and no prayer before or after it at the place of prayer.',
                    'ركعتان يُجهر فيهما بالقراءة، بعد ارتفاع الشمس (نحو ربع ساعة بعد الشروق) وقبل الزوال، بلا أذان ولا إقامة، ولا صلاة قبلها ولا بعدها في المصلى.',
                    'Deux rakʿas, récitées à voix haute, après le lever du soleil (environ un quart d’heure après) et avant midi — sans adhan ni iqama, et sans prière avant ni après sur le lieu de prière.') },
                { steps: [
                    { title: t('First rakʿa', 'الركعة الأولى', 'Première rakʿa'), text: t('The opening takbir, then the extra takbirat, raising the hands; between them you may praise Allah. Then al-Fatiha and a surah.', 'تكبيرة الإحرام، ثم التكبيرات الزوائد مع رفع اليدين، ويجوز بينها حمد الله والثناء عليه، ثم الفاتحة وسورة.', 'Le takbir d’ouverture, puis les takbirs supplémentaires en levant les mains ; entre eux on peut louer Allah. Puis al-Fatiha et une sourate.') },
                    { title: t('Second rakʿa', 'الركعة الثانية', 'Deuxième rakʿa'), text: t('After the takbir of rising, five takbirat, then al-Fatiha and a surah.', 'بعد تكبيرة القيام خمس تكبيرات، ثم الفاتحة وسورة.', 'Après le takbir du redressement, cinq takbirs, puis al-Fatiha et une sourate.') },
                    { title: t('The surahs', 'السور', 'Les sourates'), text: t('He ﷺ recited Qaf and al-Qamar (Muslim 891), or al-Aʿla and al-Ghashiya (Muslim 878).', 'كان ﷺ يقرأ بـ«ق» و«اقتربت الساعة» (مسلم ٨٩١)، أو بـ«سبح» و«الغاشية» (مسلم ٨٧٨).', 'Il ﷺ récitait Qaf et al-Qamar (Mouslim 891), ou al-Aʿla et al-Ghachiya (Mouslim 878).') },
                    { title: t('The sermon', 'الخطبة', 'Le sermon'), text: t('After the prayer, the imam gives the sermon: listen to it.', 'بعد الصلاة يخطب الإمام، فاستمع إليه.', 'Après la prière, l’imam fait le sermon : écoutez-le.') }] },
                { hadith: { text: t('ʿAʾisha: “He would say the takbir in al-Fitr and al-Adha seven times in the first rakʿa and five in the second.”', 'عن عائشة: «كَانَ يُكَبِّرُ فِي الْفِطْرِ وَالأَضْحَى فِي الأُولَى سَبْعَ تَكْبِيرَاتٍ، وَفِي الثَّانِيَةِ خَمْسًا».', 'ʿAʾicha : « Il disait le takbir à al-Fitr et al-Adha sept fois dans la première rakʿa et cinq dans la seconde. »'), ref: t('Abu Dawud 1149', 'أبو داود ١١٤٩', 'Abou Daoud 1149') } },
                { hadith: { text: t('Nafiʿ: “I attended al-Adha and al-Fitr with Abu Hurayra: he said seven takbirat in the first rakʿa before the recitation and five in the second before the recitation.” Malik said: this is the practice among us.', 'عن نافع: «شَهِدْتُ الأَضْحَى وَالْفِطْرَ مَعَ أَبِي هُرَيْرَةَ، فَكَبَّرَ فِي الرَّكْعَةِ الأُولَى سَبْعَ تَكْبِيرَاتٍ قَبْلَ الْقِرَاءَةِ، وَفِي الآخِرَةِ خَمْسَ تَكْبِيرَاتٍ قَبْلَ الْقِرَاءَةِ». قال مالك: وهو الأمر عندنا.', 'Nafiʿ : « J’ai assisté à al-Adha et al-Fitr avec Abou Hourayra : il dit sept takbirs dans la première rakʿa avant la récitation et cinq dans la seconde avant la récitation. » Malik dit : c’est la pratique chez nous.'), ref: t('Muwatta Malik 436', 'موطأ مالك ٤٣٦', 'Mouwatta Malik 436') } },
                { tip: t('How the takbirat are counted: Malik and Ahmad count the opening takbir among the seven (so six more), al-Shafiʿi adds seven after it; all say five in the second besides the takbir of rising. The Hanafis say three in each rakʿa. Follow your imam.',
                    'عدّ التكبيرات: مالك وأحمد يعدّان تكبيرة الإحرام من السبع (فيبقى ستّ)، والشافعي يكبّر سبعاً بعدها، والجميع على خمس في الثانية سوى تكبيرة القيام، والحنفية على ثلاث في كل ركعة. فاتبع إمامك.',
                    'Le compte des takbirs : Malik et Ahmad comptent le takbir d’ouverture parmi les sept (donc six de plus), al-Chafiʿi en ajoute sept après lui ; tous disent cinq dans la seconde en plus du takbir du redressement. Les hanafites disent trois dans chaque rakʿa. Suivez votre imam.') }
            ]
        },
        {
            id: 'sunnah', icon: 'menu_book', title: t('As he ﷺ did it', 'كما فعلها ﷺ', 'Comme il ﷺ la faisait'),
            blocks: [
                { hadith: { text: t('“The Messenger of Allah ﷺ would go out on the day of al-Fitr and al-Adha to the place of prayer; the first thing he began with was the prayer, then he would turn and stand facing the people while they sat in their rows…”', '«كَانَ رَسُولُ اللَّهِ ﷺ يَخْرُجُ يَوْمَ الْفِطْرِ وَالأَضْحَى إِلَى الْمُصَلَّى، فَأَوَّلُ شَيْءٍ يَبْدَأُ بِهِ الصَّلاَةُ، ثُمَّ يَنْصَرِفُ فَيَقُومُ مُقَابِلَ النَّاسِ وَالنَّاسُ جُلُوسٌ عَلَى صُفُوفِهِمْ…»', '« Le Messager d’Allah ﷺ sortait le jour d’al-Fitr et d’al-Adha vers le lieu de prière ; la première chose par laquelle il commençait était la prière, puis il se tournait et se tenait face aux gens assis dans leurs rangs… »'), ref: t('Bukhari 956', 'البخاري ٩٥٦', 'Boukhari 956') } },
                { hadith: { text: t('“He prayed two rakʿas on the day of al-Fitr, praying nothing before or after them.”', '«صَلَّى يَوْمَ الْفِطْرِ رَكْعَتَيْنِ، لَمْ يُصَلِّ قَبْلَهَا وَلاَ بَعْدَهَا».', '« Il pria deux rakʿas le jour d’al-Fitr, sans rien prier avant ni après. »'), ref: t('Bukhari 964', 'البخاري ٩٦٤', 'Boukhari 964') } },
                { p: t('No adhan or iqama for the Eid prayer: Bukhari 960; Muslim 887.', 'لا أذان ولا إقامة لصلاة العيد: البخاري ٩٦٠؛ مسلم ٨٨٧.', 'Pas d’adhan ni d’iqama pour la prière de l’Aïd : Boukhari 960 ; Mouslim 887.') },
                { tip: t('Greet one another: the Companions used to say “Taqabbal Allāhu minnā wa minkum” — may Allah accept from us and from you. Visit family, be generous, and let the children enjoy the day.',
                    'تهنئة بعضكم بعضاً: كان الصحابة يقولون: «تقبّل الله منّا ومنكم». صِل رحمك، وأكرم، ودع الأطفال يفرحون بيومهم.',
                    'Félicitez-vous : les Compagnons disaient « Taqabbal Allāhu minnā wa minkum » — qu’Allah accepte de nous et de vous. Visitez la famille, soyez généreux, et laissez les enfants profiter du jour.'), icon: 'favorite' }
            ]
        }
    ]
};

makeGuideApp('eidprayer', DOC, { ar: 'صلاة العيدين', en: 'The two Eid prayers', fr: 'La prière des deux Aïds' }, { saveProgress });
