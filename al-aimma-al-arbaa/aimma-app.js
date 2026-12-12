import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The four imams of fiqh (الأئمة الأربعة), the bond between them, how to live with their differences, and the great
// books of hadith and tafsir with their authors. Written for the app; hadith numbers checked in /api/hadith.
const DOC = {
    lead: t('Four scholars whose schools most Sunni Muslims follow: one chain of teachers and students, one Quran and Sunnah, and differences held with respect.',
        'أربعة علماء يتّبع مذاهبَهم أكثرُ أهل السنة: سلسلة واحدة من الشيوخ والتلاميذ، وقرآن واحد وسنة واحدة، وخلاف يُحفظ فيه الأدب.',
        'Quatre savants dont la plupart des musulmans sunnites suivent les écoles : une seule chaîne de maîtres et d’élèves, un seul Coran et une seule Sunna, et des divergences tenues avec respect.'),
    sections: [
        {
            id: 'fiqh', icon: 'school', title: t('Why schools of fiqh', 'لماذا المذاهب الفقهية', 'Pourquoi des écoles de fiqh'),
            blocks: [
                { hadith: { text: t('“When Allah wants good for someone, He gives him understanding of the religion.”', '«مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ».', '« Quand Allah veut du bien à quelqu’un, Il lui donne la compréhension de la religion. »'), ref: t('Bukhari 71 (Muʿawiya)', 'البخاري ٧١ (معاوية)', 'Boukhari 71 (Mouʿawiya)') } },
                { p: t('A school (madhhab) is a method for drawing rulings from the Quran and the Sunnah, built by an imam and refined by his students over centuries. The schools agree on the pillars and most rulings; they differ on details where the texts allow more than one reading.', 'المذهب منهج في استنباط الأحكام من القرآن والسنة، أسّسه إمام وهذّبه تلاميذه عبر القرون. وتتفق المذاهب في الأركان وأكثر الأحكام، وتختلف في تفاصيل تحتمل النصوص فيها أكثر من فهم.', 'Une école (madhhab) est une méthode pour tirer les règles du Coran et de la Sunna, fondée par un imam et affinée par ses élèves au fil des siècles. Les écoles s’accordent sur les piliers et la plupart des règles ; elles divergent sur des détails où les textes admettent plusieurs lectures.') },
                { hadith: { text: t('“When a judge strives and is right, he has two rewards; when he strives and errs, he has one reward.”', '«إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ».', '« Quand le juge fait l’effort et voit juste, il a deux récompenses ; quand il fait l’effort et se trompe, il a une récompense. »'), ref: t('Bukhari 7352, Muslim 1716 (ʿAmr ibn al-ʿAs)', 'البخاري ٧٣٥٢، مسلم ١٧١٦ (عمرو بن العاص)', 'Boukhari 7352, Mouslim 1716 (ʿAmr ibn al-ʿAs)') } }
            ]
        },
        {
            id: 'four', icon: 'groups', title: t('The four imams', 'الأئمة الأربعة', 'Les quatre imams'),
            blocks: [
                { cards: [
                    { icon: 'person_book', title: t('Abu Hanifa (80–150 AH)', 'أبو حنيفة (٨٠–١٥٠ هـ)', 'Abou Hanifa (80–150 H)'), text: t('al-Nuʿman ibn Thabit, of Kufa: a merchant and a jurist of reasoning, who taught by discussion with his students Abu Yusuf and Muhammad al-Shaybani. The Hanafi school spread with the Abbasid and Ottoman states: Turkey, Central and South Asia, much of the Levant.', 'النعمان بن ثابت الكوفي: تاجر وفقيه أهل الرأي، علّم بالمناقشة مع تلاميذه أبي يوسف ومحمد بن الحسن الشيباني. انتشر المذهب الحنفي مع الدولتين العباسية والعثمانية: تركيا وآسيا الوسطى وجنوبها وكثير من الشام.', 'al-Nouʿman ibn Thabit, de Koufa : marchand et juriste du raisonnement, qui enseignait en débattant avec ses élèves Abou Youssouf et Mouhammad ach-Chaybani. L’école hanafite s’est répandue avec les États abbasside et ottoman : Turquie, Asie centrale et du Sud, une grande partie du Levant.') },
                    { icon: 'person_book', title: t('Malik (93–179 AH)', 'مالك (٩٣–١٧٩ هـ)', 'Malik (93–179 H)'), text: t('Malik ibn Anas, the imam of Medina, who hardly left the city of the Prophet ﷺ. His al-Muwattaʾ is among the first written books of hadith and fiqh; he gave weight to the practice of the people of Medina. The Maliki school: North and West Africa, Upper Egypt, parts of the Gulf.', 'مالك بن أنس إمام دار الهجرة، قلّما خرج من مدينة النبي ﷺ. موطّؤه من أوائل ما دُوّن في الحديث والفقه، واعتدّ بعمل أهل المدينة. والمذهب المالكي في شمال أفريقيا وغربها وصعيد مصر وبعض الخليج.', 'Malik ibn Anas, l’imam de Médine, qui quitta rarement la ville du Prophète ﷺ. Son al-Mouwattaʾ est parmi les premiers livres écrits de hadith et de fiqh ; il donnait du poids à la pratique des gens de Médine. L’école malikite : Afrique du Nord et de l’Ouest, Haute-Égypte, une partie du Golfe.') },
                    { icon: 'person_book', title: t('al-Shafiʿi (150–204 AH)', 'الشافعي (١٥٠–٢٠٤ هـ)', 'ach-Chafiʿi (150–204 H)'), text: t('Muhammad ibn Idris, of Quraysh, born in Gaza and buried in Cairo. A student of Malik, he met the Hanafi scholars of Iraq and joined both ways; his al-Risala is the first book of usul al-fiqh. The Shafiʿi school: Egypt, Yemen, East Africa, Southeast Asia, Kurdistan.', 'محمد بن إدريس القرشي، وُلد بغزة ودُفن بالقاهرة. تتلمذ على مالك ولقي فقهاء العراق الحنفية فجمع بين الطريقتين، ورسالته أول كتاب في أصول الفقه. والمذهب الشافعي في مصر واليمن وشرق أفريقيا وجنوب شرق آسيا وكردستان.', 'Mouhammad ibn Idris, de Qouraych, né à Gaza et enterré au Caire. Élève de Malik, il rencontra les hanafites d’Irak et réunit les deux voies ; sa ar-Risala est le premier livre d’oussoul al-fiqh. L’école chafiʿite : Égypte, Yémen, Afrique de l’Est, Asie du Sud-Est, Kurdistan.') },
                    { icon: 'person_book', title: t('Ahmad ibn Hanbal (164–241 AH)', 'أحمد بن حنبل (١٦٤–٢٤١ هـ)', 'Ahmad ibn Hanbal (164–241 H)'), text: t('The imam of Baghdad and of the people of hadith, a student of al-Shafiʿi. His al-Musnad gathers some thirty thousand hadiths. He stood firm through the trial (mihna) over the Quran being created, and was imprisoned and beaten for it. The Hanbali school: the Arabian Peninsula.', 'إمام بغداد وأهل الحديث، تلميذ الشافعي. جمع مسنده نحو ثلاثين ألف حديث، وثبت في محنة القول بخلق القرآن فسُجن وضُرب. والمذهب الحنبلي في جزيرة العرب.', 'L’imam de Bagdad et des gens du hadith, élève d’ach-Chafiʿi. Son al-Mousnad réunit quelque trente mille hadiths. Il tint bon dans l’épreuve (mihna) sur le Coran créé, et fut emprisonné et battu pour cela. L’école hanbalite : la péninsule Arabique.') }] },
                { tip: t('One chain: al-Shafiʿi studied under Malik and learnt from al-Shaybani, the student of Abu Hanifa; Ahmad studied under al-Shafiʿi.', 'سلسلة واحدة: تتلمذ الشافعي على مالك وأخذ عن الشيباني تلميذ أبي حنيفة، وتتلمذ أحمد على الشافعي.', 'Une seule chaîne : ach-Chafiʿi étudia auprès de Malik et apprit d’ach-Chaybani, l’élève d’Abou Hanifa ; Ahmad étudia auprès d’ach-Chafiʿi.', ), icon: 'link' }
            ]
        },
        {
            id: 'adab', icon: 'handshake', title: t('Living with their differences', 'أدب الخلاف', 'Vivre avec leurs divergences'),
            blocks: [
                { list: [
                    t('Each imam pointed back to the evidence. Words reported from al-Shafiʿi: “If a hadith is authentic, it is my school.”', 'كلٌّ منهم ردّ إلى الدليل، ومما نُقل عن الشافعي: «إذا صحّ الحديث فهو مذهبي».', 'Chaque imam renvoyait à la preuve. Paroles rapportées d’ach-Chafiʿi : « Si un hadith est authentique, il est mon école. »'),
                    t('And from Malik, pointing at the Prophet’s ﷺ grave: “Everyone’s word may be taken or left, except the one in this grave.”', 'ونُقل عن مالك مشيرًا إلى قبر النبي ﷺ: «كلٌّ يؤخذ من قوله ويُردّ إلا صاحب هذا القبر».', 'Et de Malik, montrant la tombe du Prophète ﷺ : « La parole de chacun peut être prise ou laissée, sauf celle de l’occupant de cette tombe. »'),
                    t('They prayed behind one another and praised one another; differences in details never broke their brotherhood.', 'صلّى بعضهم خلف بعض وأثنى بعضهم على بعض، ولم يفسد الخلاف في الفروع أخوّتهم.', 'Ils priaient les uns derrière les autres et se louaient mutuellement ; les divergences de détail n’ont jamais rompu leur fraternité.'),
                    t('For you: learn your religion from one school or from a trusted scholar, do not pick the easiest opinion of each school for your desires, and do not condemn a Muslim for following another valid opinion.', 'ولك: تعلّم دينك على مذهب أو عن عالم ثقة، ولا تتتبّع رخص المذاهب لهواك، ولا تُنكر على مسلم اتبع قولًا معتبرًا آخر.', 'Pour toi : apprends ta religion selon une école ou auprès d’un savant de confiance, ne cherche pas l’avis le plus facile de chaque école par caprice, et ne condamne pas un musulman qui suit un autre avis valable.')] }
            ]
        },
        {
            id: 'books', icon: 'library_books', title: t('The great books', 'أمّهات الكتب', 'Les grands livres'),
            blocks: [
                { h: t('The six books of hadith', 'الكتب الستة', 'Les six livres de hadith') },
                { cards: [
                    { icon: 'menu_book', title: t('Sahih al-Bukhari', 'صحيح البخاري', 'Sahih al-Boukhari'), text: t('Muhammad ibn Ismaʿil al-Bukhari (d. 256 AH): the most authentic book after the Quran.', 'محمد بن إسماعيل البخاري (ت ٢٥٦ هـ): أصح كتاب بعد القرآن.', 'Mouhammad ibn Ismaʿil al-Boukhari (m. 256 H) : le livre le plus authentique après le Coran.') },
                    { icon: 'menu_book', title: t('Sahih Muslim', 'صحيح مسلم', 'Sahih Mouslim'), text: t('Muslim ibn al-Hajjaj (d. 261 AH), the student of al-Bukhari; praised for its order.', 'مسلم بن الحجاج (ت ٢٦١ هـ) تلميذ البخاري، ويُمدح بحسن ترتيبه.', 'Mouslim ibn al-Hajjaj (m. 261 H), l’élève d’al-Boukhari ; loué pour son ordre.') },
                    { icon: 'menu_book', title: t('The four Sunan', 'السنن الأربع', 'Les quatre Sounan'), text: t('Abu Dawud (d. 275), al-Tirmidhi (d. 279), al-Nasaʾi (d. 303) and Ibn Majah (d. 273 AH): hadiths of rulings, most authentic, some weak, graded by the scholars.', 'أبو داود (ت ٢٧٥) والترمذي (ت ٢٧٩) والنسائي (ت ٣٠٣) وابن ماجه (ت ٢٧٣ هـ): أحاديث الأحكام، أكثرها صحيح وبعضها ضعيف بيّنه العلماء.', 'Abou Daoud (m. 275), at-Tirmidhi (m. 279), an-Nasaʾi (m. 303) et Ibn Maja (m. 273 H) : hadiths des règles, la plupart authentiques, certains faibles, classés par les savants.') }] },
                { h: t('Books of tafsir', 'كتب التفسير', 'Livres de tafsir') },
                { cards: [
                    { icon: 'auto_stories', title: t('al-Tabari (d. 310 AH)', 'الطبري (ت ٣١٠ هـ)', 'at-Tabari (m. 310 H)'), text: t('Jamiʿ al-Bayan: the reports of the Companions and their students, verse by verse.', 'جامع البيان: أقوال الصحابة والتابعين آية آية.', 'Jamiʿ al-Bayan : les avis des Compagnons et de leurs élèves, verset par verset.') },
                    { icon: 'auto_stories', title: t('al-Qurtubi (d. 671 AH)', 'القرطبي (ت ٦٧١ هـ)', 'al-Qourtoubi (m. 671 H)'), text: t('al-Jamiʿ li-Ahkam al-Quran: the rulings drawn from the verses.', 'الجامع لأحكام القرآن: الأحكام المستنبطة من الآيات.', 'al-Jamiʿ li-Ahkam al-Qourʾan : les règles tirées des versets.') },
                    { icon: 'auto_stories', title: t('Ibn Kathir (d. 774 AH)', 'ابن كثير (ت ٧٧٤ هـ)', 'Ibn Kathir (m. 774 H)'), text: t('Explaining the Quran by the Quran, then the Sunnah, then the Companions.', 'تفسير القرآن بالقرآن ثم بالسنة ثم بأقوال الصحابة.', 'Expliquer le Coran par le Coran, puis par la Sunna, puis par les Compagnons.') },
                    { icon: 'auto_stories', title: t('al-Saʿdi (d. 1376 AH)', 'السعدي (ت ١٣٧٦ هـ)', 'as-Saʿdi (m. 1376 H)'), text: t('Taysir al-Karim al-Rahman: short, clear and close to the heart.', 'تيسير الكريم الرحمن: مختصر واضح قريب من القلب.', 'Taysir al-Karim ar-Rahman : court, clair et proche du cœur.') }] },
                { h: t('And for every Muslim', 'ولكل مسلم', 'Et pour tout musulman') },
                { list: [
                    t('al-Nawawi (d. 676 AH): Riyad al-Salihin and the Forty Hadiths.', 'النووي (ت ٦٧٦ هـ): رياض الصالحين والأربعون النووية.', 'an-Nawawi (m. 676 H) : Riyad as-Salihin et les Quarante hadiths.'),
                    t('Ibn Hajar al-ʿAsqalani (d. 852 AH): Fath al-Bari, the great commentary on al-Bukhari.', 'ابن حجر العسقلاني (ت ٨٥٢ هـ): فتح الباري شرح صحيح البخاري.', 'Ibn Hajar al-ʿAsqalani (m. 852 H) : Fath al-Bari, le grand commentaire d’al-Boukhari.'),
                    t('Ibn al-Qayyim (d. 751 AH): Zad al-Maʿad on the guidance of the Prophet ﷺ.', 'ابن القيم (ت ٧٥١ هـ): زاد المعاد في هدي خير العباد.', 'Ibn al-Qayyim (m. 751 H) : Zad al-Maʿad sur la guidance du Prophète ﷺ.')] },
                { links: [{ href: '/al-hadith-an-nabawi/', icon: 'history_edu', label: t('Read the hadith', 'اقرأ الحديث', 'Lire le hadith') }, { href: '/at-tafsir/', icon: 'auto_stories', label: t('Read a tafsir', 'اقرأ التفسير', 'Lire un tafsir') }] }
            ]
        }
    ]
};

makeGuideApp('aimma', DOC, { ar: 'الأئمة الأربعة', en: 'The four imams', fr: 'Les quatre imams' }, { saveProgress });
