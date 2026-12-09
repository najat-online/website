import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Ramadan: its virtue, the fast and its rulings (the intention, the suhur and iftar, what breaks it and what
// does not, who is excused and how to make up), the night prayer, the last ten nights and Laylat al-Qadr.
// Hadith wording checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const DOC = {
    lead: t('The month of the Quran, of fasting and of the night prayer: its virtues, the rulings of the fast, and how to live its last ten nights.',
        'شهر القرآن والصيام والقيام: فضائله، وأحكام الصيام، وكيف تحيا عشره الأواخر.',
        'Le mois du Coran, du jeûne et de la prière de nuit : ses mérites, les règles du jeûne, et comment vivre ses dix dernières nuits.'),
    sections: [
        {
            id: 'month', icon: 'dark_mode', title: t('The month of Ramadan', 'شهر رمضان', 'Le mois de Ramadan'),
            blocks: [
                { verse: [2, 183, 185] },
                { hadith: { text: t('“Whoever fasts Ramadan out of faith and seeking the reward, his past sins are forgiven.”', '«مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ».', '« Quiconque jeûne Ramadan par foi et en espérant la récompense, ses péchés passés lui sont pardonnés. »'), ref: t('Bukhari 38', 'البخاري ٣٨', 'Boukhari 38') } },
                { hadith: { text: t('“When Ramadan comes, the gates of Paradise are opened.”', '«إِذَا جَاءَ رَمَضَانُ فُتِحَتْ أَبْوَابُ الْجَنَّةِ».', '« Quand vient Ramadan, les portes du Paradis sont ouvertes. »'), ref: t('Bukhari 1898', 'البخاري ١٨٩٨', 'Boukhari 1898') } },
                { hadith: { text: t('“Fast when you see it [the new moon] and break the fast when you see it; if it is hidden from you, complete Shaʿban as thirty days.”', '«صُومُوا لِرُؤْيَتِهِ، وَأَفْطِرُوا لِرُؤْيَتِهِ، فَإِنْ غُبِّيَ عَلَيْكُمْ فَأَكْمِلُوا عِدَّةَ شَعْبَانَ ثَلاَثِينَ».', '« Jeûnez à sa vue [du croissant] et rompez à sa vue ; s’il vous est caché, complétez chaʿban à trente jours. »'), ref: t('Bukhari 1909', 'البخاري ١٩٠٩', 'Boukhari 1909') } },
                { links: [
                    { href: '/al-add-at-tanazuli-li-ramadan/', icon: 'nightlight', label: t('Countdown to Ramadan', 'العد التنازلي لرمضان', 'Compte à rebours') },
                    { href: '/at-taqwim-al-hijri/', icon: 'calendar_month', label: t('Hijri calendar', 'التقويم الهجري', 'Calendrier hégirien') }] }
            ]
        },
        {
            id: 'hilal', icon: 'nightlight', title: t('Sighting the crescent', 'رؤية الهلال', 'La vue du croissant'),
            blocks: [
                { hadith: { text: t('“Fast when you see it, and break the fast when you see it.”', '«صُومُوا لِرُؤْيَتِهِ، وَأَفْطِرُوا لِرُؤْيَتِهِ».', '« Jeûnez à sa vue, et rompez le jeûne à sa vue. »'), ref: t('Bukhari 1909, Muslim 1081 (Abu Hurayra)', 'البخاري ١٩٠٩، مسلم ١٠٨١ (أبو هريرة)', 'Boukhari 1909, Mouslim 1081 (Abou Hourayra)') } },
                { hadith: { text: t('“When you see the crescent, fast; and when you see it, break the fast; and if it is hidden from you, fast thirty days.”', '«إِذَا رَأَيْتُمُ الْهِلَالَ فَصُومُوا، وَإِذَا رَأَيْتُمُوهُ فَأَفْطِرُوا، فَإِنْ غُمَّ عَلَيْكُمْ فَصُومُوا ثَلَاثِينَ يَوْمًا».', '« Quand vous voyez le croissant, jeûnez ; quand vous le voyez, rompez ; et s’il vous est caché, jeûnez trente jours. »'), ref: t('Muslim 1081', 'مسلم ١٠٨١', 'Mouslim 1081') } },
                { list: [
                    t('The month begins and ends by sighting the crescent, or by completing thirty days: this is what the Companions and those after them did. Fasting, breaking the fast, the two Eids, the Hajj and the eclipse prayer are all tied to seeing, not to calculation, however accurate.', 'يثبت دخول الشهر وخروجه برؤية الهلال أو بإكمال العدة ثلاثين يوماً، وعلى هذا كان الصحابة ومن بعدهم. فالصوم والفطر والعيدان والحج وصلاة الكسوف معلّقة كلها بالرؤية لا بالحساب، مهما بلغت دقته.', 'Le mois commence et finit par la vue du croissant, ou en complétant trente jours : ainsi faisaient les Compagnons et leurs successeurs. Le jeûne, sa rupture, les deux Aïds, le Hajj et la prière de l’éclipse sont tous liés à la vue, non au calcul, si précis soit-il.'),
                    t('Even if every astronomer agreed on a perfect calculation, the fast is not broken if clouds hide the crescent; and an eclipse too faint to see, or hidden by clouds, has no eclipse prayer, for he ﷺ said: “When you see that, hurry to the prayer” (Bukhari 1058).', 'فلو أجمع الفلكيون على حساب دقيق ثم حال الغيم دون رؤية الهلال لم يُفطر، ولو أثبتوا كسوفاً جزئياً يصعب رؤيته أو حجبه الغيم لم تُصلَّ صلاة الكسوف، لقوله ﷺ: «فَإِذَا رَأَيْتُمْ ذَلِكَ فَافْزَعُوا إِلَى الصَّلَاةِ» (البخاري ١٠٥٨).', 'Même si tous les astronomes s’accordaient sur un calcul parfait, on ne romprait pas le jeûne si les nuages cachent le croissant ; et une éclipse trop faible pour être vue, ou cachée par les nuages, n’a pas de prière de l’éclipse, car il ﷺ a dit : « Quand vous voyez cela, hâtez-vous vers la prière » (Boukhari 1058).'),
                    t('Ibn Taymiyya: it is known by necessity in the religion that acting on a calculator’s report about whether the crescent will be seen is not allowed (Majmuʿ al-Fatawa 25/132). Ibn Baz warned against declaring beforehand that it cannot be seen, then reliable witnesses see it: the only basis is sighting or thirty days — “and your Lord is never forgetful” (19:64).', 'قال ابن تيمية: من المعلوم بالاضطرار من دين الإسلام أنه لا يجوز العمل بخبر الحاسب في رؤية الهلال (مجموع الفتاوى ٢٥/١٣٢). وحذّر ابن باز من الجزم بعدم إمكان الرؤية ثم يراه العدول، فلا يُعتمد إلا الرؤية أو إكمال العدة، «وَمَا كَانَ رَبُّكَ نَسِيًّا» (مريم: ٦٤).', 'Ibn Taymiyya : il est connu par nécessité dans la religion qu’on ne peut agir sur l’annonce d’un calculateur quant à la vue du croissant (Majmouʿ al-Fatawa 25/132). Ibn Baz a mis en garde contre le fait d’affirmer à l’avance qu’on ne peut le voir, puis que des témoins fiables le voient : la seule base est la vue ou trente jours — « et ton Seigneur n’oublie rien » (19:64).'),
                    t('If it is not seen and the month is completed to thirty, that too is following the Sharia: you have done what you were asked.', 'وإن لم يُرَ الهلال وأُكملت العدة ثلاثين فهو موافق للشرع أيضاً، وقد أدّى المسلم ما عليه.', 'S’il n’est pas vu et qu’on complète trente jours, c’est aussi suivre la Charia : vous avez fait ce qu’on vous demandait.')
                ] },
                { tip: t('Astronomy is not rejected: true astronomy leads to glorifying Allah. It is used to help the sighting — when and where to look, and at what angle — not to overrule the texts or to discourage people from looking.', 'وليس المقصود ردّ علم الفلك، فالفلك الصحيح يدل على تعظيم الله، وإنما يُستعان به على الرؤية — وقتها ومكانها وزاويتها — لا أن تُعارض به النصوص أو يُصرف الناس عن الترائي.', 'L’astronomie n’est pas rejetée : la vraie astronomie mène à glorifier Allah. On s’en sert pour aider à l’observation — quand, où et sous quel angle regarder — non pour contredire les textes ou dissuader les gens de chercher le croissant.'), icon: 'travel_explore' },
                { p: t('From the article «ماذا إذا ثبت شرعاً رؤية هلال شوال…» by Muhammad Salih al-Munajjid.', 'من مقال «ماذا إذا ثبت شرعاً رؤية هلال شوال…» للشيخ محمد صالح المنجد.', 'D’après l’article « Et si la vue du croissant de Chawwal est établie… » de Muhammad Salih al-Munajjid.') }
            ]
        },
        {
            id: 'fast', icon: 'restaurant', title: t('The day of fasting', 'يوم الصيام', 'Une journée de jeûne'),
            blocks: [
                { steps: [
                    { title: t('The intention', 'النية', 'L’intention'), text: t('Intend the fast before dawn; the intention is in the heart. In the Maliki school one intention at the start of the month suffices for the whole of it.', 'انوِ الصيام قبل الفجر، ومحلّ النية القلب. وفي المذهب المالكي تكفي نية واحدة أول الشهر لجميعه.', 'Formulez l’intention avant l’aube ; elle est dans le cœur. Dans l’école malikite, une intention au début du mois suffit pour tout le mois.') },
                    { title: t('The suhur', 'السحور', 'Le souhour'), text: t('“Take the suhur, for in the suhur there is blessing.” (Bukhari 1923) — eat it late, before dawn.', '«تَسَحَّرُوا فَإِنَّ فِي السَّحُورِ بَرَكَةً» (البخاري ١٩٢٣)، وأخّره إلى ما قبل الفجر.', '« Prenez le souhour, car il y a dans le souhour une bénédiction. » (Boukhari 1923) — prenez-le tard, avant l’aube.') },
                    { title: t('The day', 'النهار', 'La journée'), text: t('From dawn (the adhan of Fajr) to sunset: no food, no drink, no intimacy — and guard the tongue and the eyes.', 'من الفجر إلى غروب الشمس: لا طعام ولا شراب ولا جماع، واحفظ لسانك وبصرك.', 'De l’aube (l’adhan du Fajr) au coucher du soleil : ni nourriture, ni boisson, ni rapport intime — et gardez la langue et les yeux.') },
                    { title: t('The iftar', 'الإفطار', 'L’iftar'), text: t('Break the fast as soon as the sun has set, with fresh dates, or dried dates, or a few sips of water (Abu Dawud 2356). “People remain in good as long as they hasten to break the fast.” (Bukhari 1957)', 'عجّل الفطر عند غروب الشمس، على رطبات، فإن لم تكن فتمرات، فإن لم تكن فحسوات من ماء (أبو داود ٢٣٥٦). «لاَ يَزَالُ النَّاسُ بِخَيْرٍ مَا عَجَّلُوا الْفِطْرَ» (البخاري ١٩٥٧).', 'Rompez le jeûne dès le coucher du soleil, avec des dattes fraîches, ou sèches, ou quelques gorgées d’eau (Abou Daoud 2356). « Les gens restent dans le bien tant qu’ils hâtent la rupture du jeûne. » (Boukhari 1957)') }] },
                { hadith: { text: t('At iftar he ﷺ would say: “The thirst is gone, the veins are moistened, and the reward is certain, if Allah wills.”', 'كان ﷺ يقول إذا أفطر: «ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الأَجْرُ إِنْ شَاءَ اللَّهُ».', 'À l’iftar il ﷺ disait : « La soif est partie, les veines sont humectées, et la récompense est acquise, si Allah le veut. »'), ref: t('Abu Dawud 2357', 'أبو داود ٢٣٥٧', 'Abou Daoud 2357') } },
                { hadith: { text: t('“Fasting is a shield: let him not speak obscenely or behave foolishly; and if someone fights or insults him, let him say twice: I am fasting.”', '«الصِّيَامُ جُنَّةٌ، فَلاَ يَرْفُثْ وَلاَ يَجْهَلْ، وَإِنِ امْرُؤٌ قَاتَلَهُ أَوْ شَاتَمَهُ فَلْيَقُلْ: إِنِّي صَائِمٌ» مَرَّتَيْنِ.', '« Le jeûne est un bouclier : qu’il ne dise pas d’obscénités et ne se conduise pas sottement ; et si quelqu’un le combat ou l’insulte, qu’il dise deux fois : je jeûne. »'), ref: t('Bukhari 1894', 'البخاري ١٨٩٤', 'Boukhari 1894') } },
                { hadith: { text: t('“Whoever does not give up false speech and acting on it, Allah has no need of his giving up his food and drink.”', '«مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ».', '« Celui qui ne délaisse pas la parole mensongère et sa pratique, Allah n’a nul besoin qu’il délaisse sa nourriture et sa boisson. »'), ref: t('Bukhari 1903', 'البخاري ١٩٠٣', 'Boukhari 1903') } }
            ]
        },
        {
            id: 'breaks', icon: 'rule', title: t('What breaks the fast, and what does not', 'المفطرات وما لا يفطر', 'Ce qui rompt le jeûne, et ce qui ne le rompt pas'),
            blocks: [
                { cards: [
                    { icon: 'block', title: t('Breaks it', 'يُفطر', 'Le rompt'), text: t('Eating and drinking on purpose, intimacy (which also requires an expiation, Bukhari 1936), making oneself vomit (Abu Dawud 2380), menstruation and postnatal bleeding.', 'الأكل والشرب عمداً، والجماع (وفيه الكفارة، البخاري ١٩٣٦)، والقيء عمداً (أبو داود ٢٣٨٠)، والحيض والنفاس.', 'Manger et boire volontairement, le rapport intime (qui impose aussi une expiation, Boukhari 1936), se faire vomir (Abou Daoud 2380), les règles et les lochies.') },
                    { icon: 'check_circle', title: t('Does not break it', 'لا يُفطر', 'Ne le rompt pas'), text: t('Eating or drinking by forgetting, vomiting without wanting to, swallowing one’s saliva, a bath, the siwak.', 'الأكل والشرب نسياناً، والقيء بغير قصد، وابتلاع الريق، والاغتسال، والسواك.', 'Manger ou boire par oubli, vomir sans le vouloir, avaler sa salive, le bain, le siwak.') }] },
                { hadith: { text: t('“If he forgets and eats or drinks, let him complete his fast, for it is Allah who fed him and gave him drink.”', '«إِذَا نَسِيَ فَأَكَلَ وَشَرِبَ فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ».', '« S’il oublie et mange ou boit, qu’il complète son jeûne, car c’est Allah qui l’a nourri et abreuvé. »'), ref: t('Bukhari 1933', 'البخاري ١٩٣٣', 'Boukhari 1933') } },
                { tip: t('Some medical treatments (drops, injections, inhalers) are discussed among scholars: ask a scholar you trust about your case.', 'بعض العلاجات (القطرات، والحقن، والبخّاخ) محلّ نظر عند العلماء، فاسأل من تثق بعلمه عن حالتك.', 'Certains traitements (gouttes, injections, inhalateurs) sont discutés par les savants : interrogez un savant de confiance sur votre cas.') }
            ]
        },
        {
            id: 'excused', icon: 'healing', title: t('Who is excused, and making up', 'أصحاب الأعذار والقضاء', 'Les excusés, et le rattrapage'),
            blocks: [
                { verse: [2, 184] },
                { list: [
                    t('The sick and the traveller may break the fast and make up the days later.', 'للمريض والمسافر أن يفطرا ويقضيا بعد ذلك.', 'Le malade et le voyageur peuvent rompre le jeûne et rattraper les jours plus tard.'),
                    t('The very old, and the chronically ill who cannot hope to fast, feed one poor person for each day.', 'الشيخ الكبير والمريض الذي لا يُرجى برؤه يطعمان عن كل يوم مسكيناً.', 'La personne très âgée, et le malade chronique qui ne peut espérer jeûner, nourrissent un pauvre par jour.'),
                    t('A woman in her period or after childbirth does not fast, and makes up the fast — not the prayer: “We were ordered to make up the fast, and not ordered to make up the prayer.” (Muslim 335)', 'الحائض والنفساء لا تصومان، وتقضيان الصوم دون الصلاة: «فَنُؤْمَرُ بِقَضَاءِ الصَّوْمِ وَلاَ نُؤْمَرُ بِقَضَاءِ الصَّلاَةِ» (مسلم ٣٣٥).', 'La femme en période de règles ou de lochies ne jeûne pas, et rattrape le jeûne — pas la prière : « On nous ordonnait de rattraper le jeûne, et non la prière. » (Mouslim 335)'),
                    t('A pregnant or nursing woman who fears for herself or her child may break the fast; she makes up the days, and scholars differ on adding the feeding of a poor person.', 'الحامل والمرضع إن خافتا على أنفسهما أو على الولد أفطرتا وقضتا، واختلف العلماء في إضافة الإطعام.', 'La femme enceinte ou allaitante qui craint pour elle-même ou pour son enfant peut rompre le jeûne ; elle rattrape les jours, et les savants divergent sur l’ajout de la nourriture d’un pauvre.')] }
            ]
        },
        {
            id: 'nights', icon: 'nights_stay', title: t('The nights and the last ten', 'القيام والعشر الأواخر', 'Les nuits et les dix dernières'),
            blocks: [
                { hadith: { text: t('“Whoever stands [in prayer] in Ramadan out of faith and seeking the reward, his past sins are forgiven.”', '«مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ».', '« Quiconque prie la nuit pendant Ramadan par foi et en espérant la récompense, ses péchés passés lui sont pardonnés. »'), ref: t('Bukhari 37', 'البخاري ٣٧', 'Boukhari 37') } },
                { hadith: { text: t('“When the last ten nights began, the Prophet ﷺ would tighten his waist-wrap, spend the night awake, and wake his family.”', '«كَانَ النَّبِيُّ ﷺ إِذَا دَخَلَ الْعَشْرُ شَدَّ مِئْزَرَهُ، وَأَحْيَا لَيْلَهُ، وَأَيْقَظَ أَهْلَهُ».', '« Quand entraient les dix dernières nuits, le Prophète ﷺ serrait son pagne, veillait la nuit et réveillait sa famille. »'), ref: t('Bukhari 2024', 'البخاري ٢٠٢٤', 'Boukhari 2024') } },
                { hadith: { text: t('“Seek Laylat al-Qadr in the odd nights of the last ten of Ramadan.”', '«تَحَرَّوْا لَيْلَةَ الْقَدْرِ فِي الْوِتْرِ مِنَ الْعَشْرِ الأَوَاخِرِ مِنْ رَمَضَانَ».', '« Cherchez Laylat al-Qadr dans les nuits impaires des dix dernières de Ramadan. »'), ref: t('Bukhari 2017', 'البخاري ٢٠١٧', 'Boukhari 2017') } },
                { verse: [97, 1, 5] },
                { hadith: { text: t('ʿAʾisha asked what to say if she knew it was Laylat al-Qadr. He said: “O Allah, You are Pardoning and Generous, You love to pardon, so pardon me.”', 'سألت عائشة: ماذا أقول إن علمتُ ليلة القدر؟ قال: «اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي».', 'ʿAʾicha demanda quoi dire si elle savait que c’était Laylat al-Qadr. Il dit : « Ô Allah, Tu es Celui qui pardonne, le Généreux, Tu aimes pardonner, alors pardonne-moi. »'), ref: t('Tirmidhi 3513 (hasan sahih)', 'الترمذي ٣٥١٣ (حسن صحيح)', 'Tirmidhi 3513 (hasan sahih)') } },
                { p: t('Iʿtikaf: the Prophet ﷺ would stay in the mosque in the last ten nights of Ramadan (Bukhari 2026).', 'الاعتكاف: كان النبي ﷺ يعتكف العشر الأواخر من رمضان (البخاري ٢٠٢٦).', 'L’iʿtikaf : le Prophète ﷺ restait à la mosquée les dix dernières nuits de Ramadan (Boukhari 2026).') }
            ]
        },
        {
            id: 'adab', icon: 'spa', title: t('The etiquette of the fasting person', 'آداب الصائم', 'Les règles du jeûneur'),
            blocks: [
                { cards: [
                    { icon: 'bakery_dining', title: t('A late suhur', 'تأخير السحور', 'Un souhour tardif'), text: t('“The difference between our fasting and that of the People of the Book is the meal of suhur” (Muslim 1096). Eat it, even a sip of water, close to dawn.', '«فَصْلُ مَا بَيْنَ صِيَامِنَا وَصِيَامِ أَهْلِ الْكِتَابِ أَكْلَةُ السَّحَرِ» (مسلم ١٠٩٦). ولو جرعة ماء، قريبًا من الفجر.', '« Ce qui distingue notre jeûne de celui des gens du Livre, c’est le repas du souhour » (Mouslim 1096). Même une gorgée d’eau, près de l’aube.') },
                    { icon: 'restaurant', title: t('An early iftar', 'تعجيل الفطر', 'Un iftar hâtif'), text: t('On dates or water, as soon as the sun has set, then the Maghrib prayer, then the meal.', 'على رطب أو تمر أو ماء ساعة الغروب، ثم صلاة المغرب، ثم الطعام.', 'Sur des dattes ou de l’eau dès le coucher du soleil, puis la prière du Maghrib, puis le repas.') },
                    { icon: 'front_hand', title: t('The duʿa that is not turned back', 'دعوة لا تُرد', 'L’invocation non rejetée'), text: t('“Three whose duʿa is not turned back”, the fasting person until he breaks his fast among them (al-Tirmidhi 3598). Ask before the iftar.', '«ثَلَاثَةٌ لَا تُرَدُّ دَعْوَتُهُمْ…» ومنهم الصائم حتى يفطر (الترمذي ٣٥٩٨). فادعُ قبل الإفطار.', '« Trois dont l’invocation n’est pas rejetée », dont le jeûneur jusqu’à ce qu’il rompe son jeûne (at-Tirmidhi 3598). Invoquez avant l’iftar.') },
                    { icon: 'voice_over_off', title: t('The tongue kept', 'حفظ اللسان', 'La langue gardée'), text: t('No obscenity, shouting or backbiting; to one who insults you, say twice: “I am fasting” (Bukhari 1894).', 'لا رفث ولا صخب ولا غيبة، ولمن شاتمك قل مرتين: «إني صائم» (البخاري ١٨٩٤).', 'Ni grossièreté, ni cris, ni médisance ; à qui vous insulte, dites deux fois : « Je jeûne » (Boukhari 1894).') },
                    { icon: 'volunteer_activism', title: t('Generosity and feeding', 'الجود وتفطير الصائم', 'Générosité et repas offerts'), text: t('He ﷺ was most generous in Ramadan (Bukhari 1902). “Whoever gives a fasting person his iftar has a reward like his” (al-Tirmidhi 807).', 'كان ﷺ أجود ما يكون في رمضان (البخاري ١٩٠٢). «مَنْ فَطَّرَ صَائِمًا كَانَ لَهُ مِثْلُ أَجْرِهِ» (الترمذي ٨٠٧).', 'Il ﷺ était le plus généreux en Ramadan (Boukhari 1902). « Celui qui offre l’iftar à un jeûneur a une récompense comme la sienne » (at-Tirmidhi 807).') },
                    { icon: 'menu_book', title: t('The Quran', 'القرآن', 'Le Coran'), text: t('Jibril reviewed the Quran with him every night of Ramadan (Bukhari 1902): read, and listen to it in the Tarawih.', 'كان جبريل يدارسه القرآن كل ليلة من رمضان (البخاري ١٩٠٢): فاقرأ، واستمع إليه في التراويح.', 'Jibril révisait le Coran avec lui chaque nuit de Ramadan (Boukhari 1902) : lisez-le, et écoutez-le dans les Tarawih.') }
                ] },
                { list: [
                    t('Eating or drinking by forgetting does not break the fast: “Let him complete his fast, for Allah fed him and gave him drink” (Bukhari 1933).', 'من أكل أو شرب ناسيًا فلا يفطر: «فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ» (البخاري ١٩٣٣).', 'Manger ou boire par oubli ne rompt pas le jeûne : « Qu’il complète son jeûne, car c’est Allah qui l’a nourri et abreuvé » (Boukhari 1933).'),
                    t('The siwak is allowed all day; take care with rinsing the mouth and nose, without going deep.', 'السواك جائز طوال النهار، ولا تبالغ في المضمضة والاستنشاق.', 'Le siwak est permis toute la journée ; rincez bouche et nez sans aller loin.'),
                    t('Do not overeat at iftar or stay up all night: the fast is meant to lighten the body for worship.', 'لا تُسرف في الفطور ولا تسهر الليل كله: الصيام ليخفّ البدن للعبادة.', 'Ne mangez pas trop à l’iftar et ne veillez pas toute la nuit : le jeûne allège le corps pour l’adoration.')
                ] },
                { links: [
                    { href: '/qiyam-al-layl/#tarawih', icon: 'mode_night', label: t('Tarawih and Tahajjud', 'التراويح والتهجد', 'Tarawih et Tahajjoud') },
                    { href: '/hifz-al-lisan/', icon: 'voice_over_off', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') }
                ] }
            ]
        },
        {
            id: 'mistakes', icon: 'report', title: t('Mistakes that can cost you the reward', 'أخطاء قد تُضيّع أجرك', 'Des erreurs qui peuvent vous coûter la récompense'),
            blocks: [
                { p: t('Small things, repeated every day of the month, before Ramadan comes in:', 'أشياء بسيطة تتكرر كل يوم من الشهر، فانتبه لها قبل دخول رمضان:', 'De petites choses, répétées chaque jour du mois, à corriger avant que Ramadan n’arrive :') },
                { steps: [
                    { title: t('The basmala of al-Fatiha', 'البسملة في الفاتحة', 'La basmala d’al-Fatiha'),
                        text: t('In the mushaf of Hafs it is the first verse of al-Fatiha, and al-Shafiʿi held that the prayer needs it; Abu Hanifa and Ahmad recite it silently; Malik held it is not a verse of al-Fatiha and does not recite it in the obligatory prayer. Follow your school, and know that it is a real difference among the scholars.',
                            'هي الآية الأولى من الفاتحة في مصحف حفص، وأوجبها الشافعي في الصلاة؛ ويقرؤها أبو حنيفة وأحمد سرًّا؛ ورأى مالك أنها ليست آية من الفاتحة فلا يقرؤها في الفريضة. اتبع مذهبك، واعلم أنها مسألة خلاف معتبر بين العلماء.',
                            'Dans le mushaf de Hafs c’est le premier verset d’al-Fatiha, et al-Chafiʿi la tenait pour nécessaire à la prière ; Abou Hanifa et Ahmad la récitent à voix basse ; Malik tenait qu’elle n’est pas un verset d’al-Fatiha et ne la récite pas dans la prière obligatoire. Suivez votre école : c’est une vraie divergence entre savants.') },
                    { title: t('Saying the intention aloud', 'التلفظ بالنية', 'Prononcer l’intention à voix haute'),
                        text: t('“O Allah, I intend to pray…” was never said by the Prophet ﷺ nor his Companions: the intention is in the heart (Bukhari 1).',
                            '«اللهم إني نويت أن أصلي…» لم يجهر بها النبي ﷺ ولا أصحابه؛ النية محلها القلب (البخاري ١).',
                            '« Ô Allah, j’ai l’intention de prier… » n’a jamais été dit par le Prophète ﷺ ni ses Compagnons : l’intention est dans le cœur (Boukhari 1).') },
                    { title: t('Waiting for “ashhadu” to break the fast', 'انتظار «أشهد أن لا إله إلا الله» للفطر', 'Attendre « ach-hadou » pour rompre le jeûne'),
                        text: t('The fast ends at sunset and begins at dawn, not at a sentence of the adhan: break it as soon as the time comes, hasten the iftar and delay the suhur (Bukhari 1957), and do not skip the suhur: “there is blessing in it” (Bukhari 1923).',
                            'الصيام ينتهي بغروب الشمس ويبدأ بطلوع الفجر، لا بجملة من الأذان: أفطر بمجرد دخول الوقت، وعجّل الفطر وأخّر السحور (البخاري ١٩٥٧)، ولا تترك السحور «فَإِنَّ فِي السَّحُورِ بَرَكَةً» (البخاري ١٩٢٣).',
                            'Le jeûne finit au coucher du soleil et commence à l’aube, pas à une phrase de l’adhan : rompez-le dès que l’heure arrive, hâtez l’iftar et retardez le suhur (Boukhari 1957), et ne sautez pas le suhur : « il y a en lui une bénédiction » (Boukhari 1923).') },
                    { title: t('Quarrelling because you are fasting', 'الخصام بحجة الصيام', 'Se disputer parce qu’on jeûne'),
                        text: t('The fast is not an excuse for insults and threats: “if someone fights him or insults him, let him say: I am fasting” (Bukhari 1904).',
                            'الصيام ليس عذرًا للسب والتهديد: «فَإِنْ سَابَّهُ أَحَدٌ أَوْ قَاتَلَهُ فَلْيَقُلْ: إِنِّي امْرُؤٌ صَائِمٌ» (البخاري ١٩٠٤).',
                            'Le jeûne n’excuse ni insultes ni menaces : « si quelqu’un l’insulte ou le combat, qu’il dise : je jeûne » (Boukhari 1904).') },
                    { title: t('Fasting without praying', 'الصيام بلا صلاة', 'Jeûner sans prier'),
                        text: t('The One who prescribed the fast prescribed the prayer, the greatest pillar after the two testimonies: “between a man and disbelief is abandoning the prayer” (Muslim 82). Whether a fast is accepted Allah alone knows; what is certain is that the greater duty was left.',
                            'الذي فرض الصيام فرض الصلاة، وهي أعظم الأركان بعد الشهادتين: «بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكُ الصَّلَاةِ» (مسلم ٨٢). وقبول الصيام علمه عند الله، لكن المؤكد أنك تركت ما هو أعظم.',
                            'Celui qui a prescrit le jeûne a prescrit la prière, le plus grand pilier après les deux attestations : « entre l’homme et la mécréance, il y a l’abandon de la prière » (Mouslim 82). L’acceptation du jeûne, Allah seul la connaît ; ce qui est sûr, c’est que le plus grand devoir a été délaissé.') },
                    { title: t('Sleeping through the day and joining the prayers', 'النوم طول النهار وجمع الصلوات', 'Dormir le jour et regrouper les prières'),
                        text: t('Sleeping through the fast and gathering the missed prayers at night without an excuse is a trick on worship, like the people of the Sabbath (7:163). “The prayer is prescribed for the believers at set times” (4:103).',
                            'النوم طول النهار ثم جمع الصلوات بالليل بلا عذر تحايلٌ على العبادة يشبه فعل أصحاب السبت (الأعراف ١٦٣)، و﴿إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا﴾ (النساء ١٠٣).',
                            'Dormir pendant le jeûne puis regrouper les prières la nuit sans excuse est une ruse avec l’adoration, comme les gens du Sabbat (7:163). « La prière est prescrite aux croyants à des heures fixes » (4:103).') },
                    { title: t('Cooking all day, praying late', 'المطبخ طول اليوم وتأخير الصلاة', 'Cuisiner toute la journée, prier en retard'),
                        text: t('The effort of whoever cooks for the family is great, may Allah reward it; but a long day in the kitchen does not allow joining the prayers. Let the family help, so that everyone keeps their share of worship.',
                            'جهد من تطبخ للأسرة عظيم، جزاها الله خيرًا، لكن طول الوقوف في المطبخ لا يبيح جمع الصلوات. وعلى الأسرة أن تعين، ليبقى لكل واحد نصيبه من العبادة.',
                            'L’effort de celle ou celui qui cuisine pour la famille est grand, qu’Allah le récompense ; mais une longue journée en cuisine ne permet pas de regrouper les prières. Que la famille aide, pour que chacun garde sa part d’adoration.') }
                ] },
                { tip: t('Ramadan is the month to fill your record with good deeds, not to gather weight: leave it healthier than you came in, with a record full of good.', 'رمضان شهر تجمع فيه الحسنات لا الوزن: اخرج منه بصحة أفضل مما دخلت، وبرصيد يملأ صحيفتك بالخير.', 'Ramadan est le mois pour remplir votre registre de bonnes actions, pas de kilos : sortez-en en meilleure santé, avec un registre plein de bien.') }
            ]
        },
        {
            id: 'plan', icon: 'checklist', title: t('A plan for the month', 'خطة للشهر', 'Un plan pour le mois'),
            blocks: [
                { hadith: { text: t('“The Messenger of Allah ﷺ was the most generous of people, and he was most generous in Ramadan when Jibril met him; he met him every night of Ramadan and they studied the Quran together.”', '«كَانَ رَسُولُ اللَّهِ ﷺ أَجْوَدَ النَّاسِ، وَكَانَ أَجْوَدُ مَا يَكُونُ فِي رَمَضَانَ حِينَ يَلْقَاهُ جِبْرِيلُ، وَكَانَ يَلْقَاهُ فِي كُلِّ لَيْلَةٍ مِنْ رَمَضَانَ فَيُدَارِسُهُ الْقُرْآنَ».', '« Le Messager d’Allah ﷺ était le plus généreux des hommes, et il l’était le plus en Ramadan quand Jibril le rencontrait ; il le rencontrait chaque nuit de Ramadan et ils étudiaient ensemble le Coran. »'), ref: t('Bukhari 6', 'البخاري ٦', 'Boukhari 6') } },
                { check: { id: 'sawm.plan', items: [
                    { text: t('Make up any days owed from last Ramadan', 'اقضِ ما عليك من رمضان الماضي', 'Rattrapez les jours dus du dernier Ramadan') },
                    { text: t('Plan a khatma: a daily portion of Quran', 'خطط لختمة: وِرد يومي من القرآن', 'Prévoyez une khatma : une portion quotidienne de Coran') },
                    { text: t('Pray the night prayer every night', 'صلِّ القيام كل ليلة', 'Priez la prière de nuit chaque soir') },
                    { text: t('Give charity, and feed someone at iftar', 'تصدّق، وفطّر صائماً', 'Donnez l’aumône, et nourrissez quelqu’un à l’iftar') },
                    { text: t('Guard the tongue: no lies, insults or backbiting', 'احفظ لسانك: لا كذب ولا سبّ ولا غيبة', 'Gardez la langue : ni mensonge, ni insulte, ni médisance') },
                    { text: t('Live the last ten nights, seek Laylat al-Qadr', 'أحيِ العشر الأواخر، وتحرَّ ليلة القدر', 'Vivez les dix dernières nuits, cherchez Laylat al-Qadr') },
                    { text: t('Give zakat al-fitr before the Eid prayer', 'أخرج زكاة الفطر قبل صلاة العيد', 'Donnez la zakat al-fitr avant la prière de l’Aïd') }] } },
                { links: [
                    { href: '/mukhattat-al-khatma/', icon: 'event_available', label: t('Khatma planner', 'مخطط الختمة', 'Planificateur de khatma') },
                    { href: '/mutabaat-al-ibadat/', icon: 'task_alt', label: t('Worship tracker', 'متابعة العبادات', 'Suivi des adorations') },
                    { href: '/salat-al-idayn/', icon: 'diversity_2', label: t('The Eid prayer', 'صلاة العيد', 'La prière de l’Aïd') }] }
            ]
        }
    ]
};

makeGuideApp('sawm', DOC, { ar: 'رمضان والصيام', en: 'Ramadan & fasting', fr: 'Ramadan et le jeûne' }, { saveProgress });
