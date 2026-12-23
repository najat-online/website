import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The prostrations of recitation: their merit, the fifteen places in the mushaf (with the ones scholars differ
// over), how to prostrate and what to say, and the main rulings. Verse numbers checked in /api/quran; hadith
// numbers in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const P = (n, ref, ar, en, fr, note) => ({ title: t(`${n}. ${en}`, `${n}. ${ar}`, `${n}. ${fr}`), text: t(`(${ref})${note ? ' ' + note[0] : ''}`, `(${ref})${note ? ' ' + note[1] : ''}`, `(${ref})${note ? ' ' + note[2] : ''}`) });

const DOC = {
    lead: t('Fifteen times the mushaf invites you to fall in prostration as you recite. Each one is a small meeting with Allah, and a defeat for Shaytan.',
        'خمس عشرة مرة يدعوك المصحف إلى السجود وأنت تقرأ. كل سجدة لقاء قصير مع الله، وهزيمة للشيطان.',
        'Quinze fois, le mushaf t’invite à te prosterner pendant la récitation. Chacune est une petite rencontre avec Allah, et une défaite pour Satan.'),
    sections: [
        {
            id: 'merit', icon: 'star', title: t('Its merit', 'فضلها', 'Son mérite'),
            blocks: [
                H('“When the son of Adam recites a verse of prostration and prostrates, Shaytan withdraws weeping, saying: Woe to me! The son of Adam was commanded to prostrate and he prostrated, so Paradise is his; I was commanded to prostrate and I refused, so the Fire is mine.”',
                    '«إِذَا قَرَأَ ابْنُ آدَمَ السَّجْدَةَ فَسَجَدَ اعْتَزَلَ الشَّيْطَانُ يَبْكِي، يَقُولُ: يَا وَيْلَهُ، أُمِرَ ابْنُ آدَمَ بِالسُّجُودِ فَسَجَدَ فَلَهُ الْجَنَّةُ، وَأُمِرْتُ بِالسُّجُودِ فَأَبَيْتُ فَلِيَ النَّارُ».',
                    '« Quand le fils d’Adam récite un verset de prosternation et se prosterne, Satan se retire en pleurant et dit : Malheur à moi ! Le fils d’Adam a reçu l’ordre de se prosterner, il s’est prosterné, le Paradis est à lui ; j’ai reçu l’ordre de me prosterner, j’ai refusé, le Feu est à moi. »',
                    t('Muslim 81', 'مسلم ٨١', 'Mouslim 81')),
                { p: t('The Prophet ﷺ recited al-Najm in Makka and prostrated, and everyone with him prostrated (Bukhari 1067).', 'قرأ النبي ﷺ سورة النجم بمكة فسجد، وسجد من كان معه (البخاري ١٠٦٧).', 'Le Prophète ﷺ récita an-Najm à La Mecque et se prosterna, et tous ceux qui étaient avec lui se prosternèrent (Boukhari 1067).') }
            ]
        },
        {
            id: 'places', icon: 'format_list_numbered', title: t('The fifteen places', 'المواضع الخمسة عشر', 'Les quinze endroits'),
            blocks: [
                { steps: [
                    P(1, '7:206', 'الأعراف', 'Al-Aʿraf', 'Al-Aʿraf'),
                    P(2, '13:15', 'الرعد', 'Al-Raʿd', 'Ar-Raʿd'),
                    P(3, '16:49–50', 'النحل', 'Al-Nahl', 'An-Nahl'),
                    P(4, '17:107–109', 'الإسراء', 'Al-Isra', 'Al-Isra'),
                    P(5, '19:58', 'مريم', 'Maryam', 'Maryam'),
                    P(6, '22:18', 'الحج، الأولى', 'Al-Hajj, the first', 'Al-Hajj, la première'),
                    P(7, '22:77', 'الحج، الثانية', 'Al-Hajj, the second', 'Al-Hajj, la seconde', ['Some scholars do not count it.', 'لم يعدّها بعض العلماء.', 'Certains savants ne la comptent pas.']),
                    P(8, '25:60', 'الفرقان', 'Al-Furqan', 'Al-Fourqan'),
                    P(9, '27:25–26', 'النمل', 'Al-Naml', 'An-Naml'),
                    P(10, '32:15', 'السجدة', 'Al-Sajda', 'As-Sajda'),
                    P(11, '38:24', 'ص', 'Sad', 'Sad', ['Ibn ʿAbbas said it is not one of the emphasised ones, yet he saw the Prophet ﷺ prostrate in it (Bukhari 1069).', 'قال ابن عباس: ليست من عزائم السجود، وقد رأيت النبي ﷺ يسجد فيها (البخاري ١٠٦٩).', 'Ibn ʿAbbas dit qu’elle n’est pas des plus appuyées, et pourtant il vit le Prophète ﷺ s’y prosterner (Boukhari 1069).']),
                    P(12, '41:37–38', 'فصلت', 'Fussilat', 'Foussilat'),
                    P(13, '53:62', 'النجم', 'Al-Najm', 'An-Najm'),
                    P(14, '84:20–21', 'الانشقاق', 'Al-Inshiqaq', 'Al-Inchiqaq'),
                    P(15, '96:19', 'العلق', 'Al-ʿAlaq', 'Al-ʿAlaq')
                ] },
                { tip: t('In the mushaf each place is marked with ۩ at the end of the verse.', 'وكل موضع معلَّم في المصحف بالعلامة ۩ في آخر الآية.', 'Dans le mushaf, chaque endroit est marqué du signe ۩ en fin de verset.') }
            ]
        },
        {
            id: 'how', icon: 'self_improvement', title: t('How to prostrate', 'كيفيتها', 'Comment se prosterner'),
            blocks: [
                { steps: [
                    { title: t('Say Allahu akbar and go down', 'كبّر واسجد', 'Dis Allahou akbar et descends'), text: t('One prostration, from where you are: standing, sitting, in prayer or outside it.', 'سجدة واحدة من حيث أنت: قائمًا أو جالسًا، في الصلاة أو خارجها.', 'Une seule prosternation, depuis où tu es : debout, assis, en prière ou en dehors.') },
                    { title: t('Say in it', 'قل فيها', 'Dis-y'), text: t('«سُبْحَانَ رَبِّيَ الْأَعْلَى», and «سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ، بِحَوْلِهِ وَقُوَّتِهِ» (Abu Dawud 1414, al-Tirmidhi 580, graded sahih).', '«سُبْحَانَ رَبِّيَ الْأَعْلَى»، و«سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ، بِحَوْلِهِ وَقُوَّتِهِ» (أبو داود ١٤١٤، الترمذي ٥٨٠، وصححه).', '«سُبْحَانَ رَبِّيَ الْأَعْلَى», et «سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ، بِحَوْلِهِ وَقُوَّتِهِ» (Abou Daoud 1414, at-Tirmidhi 580, jugé authentique).') },
                    { title: t('Rise', 'ارفع', 'Relève-toi'), text: t('Outside prayer, no tashahhud and no taslim; in prayer, say Allahu akbar as you rise and continue reciting.', 'خارج الصلاة لا تشهّد ولا تسليم، وفي الصلاة تكبّر عند الرفع وتكمل القراءة.', 'Hors de la prière, ni tachahhoud ni salam ; en prière, dis Allahou akbar en te relevant et poursuis la récitation.') }
                ] }
            ]
        },
        {
            id: 'rules', icon: 'gavel', title: t('Its rulings', 'أحكامها', 'Ses règles'),
            blocks: [
                { list: [
                    t('It is a confirmed Sunnah, not an obligation: ʿUmar recited al-Nahl on the minbar and prostrated, then the next Friday did not, and said: “Allah has not made it obligatory on us, unless we wish” (Bukhari 1077).', 'سنة مؤكدة لا واجبة: قرأ عمر سورة النحل على المنبر فسجد، ثم قرأها الجمعة التالية فلم يسجد، وقال: «إِنَّ اللَّهَ لَمْ يَفْرِضِ السُّجُودَ إِلَّا أَنْ نَشَاءَ» (البخاري ١٠٧٧).', 'C’est une Sunna appuyée, non une obligation : ʿOmar récita an-Nahl sur le minbar et se prosterna, puis le vendredi suivant ne le fit pas, et dit : « Allah ne nous l’a pas imposée, sauf si nous le voulons » (Boukhari 1077).'),
                    t('Zayd ibn Thabit recited al-Najm to the Prophet ﷺ and he did not prostrate (Bukhari 1072): leaving it is allowed.', 'وقرأ زيد بن ثابت النجم على النبي ﷺ فلم يسجد فيها (البخاري ١٠٧٢)، فتركها جائز.', 'Zayd ibn Thabit récita an-Najm au Prophète ﷺ et il ne se prosterna pas (Boukhari 1072) : la laisser est permis.'),
                    t('The listener prostrates with the reciter when the reciter prostrates.', 'ويسجد المستمع إذا سجد القارئ.', 'L’auditeur se prosterne avec le récitant quand celui-ci se prosterne.'),
                    t('Behind an imam, follow him: prostrate when he does.', 'وخلف الإمام تتابعه: تسجد إذا سجد.', 'Derrière un imam, suis-le : prosterne-toi quand il le fait.'),
                    t('Whether it requires wudu and facing the qibla: the majority say yes, as for prayer; others, like Ibn ʿUmar and Ibn Taymiyya, did not require it. Being in wudu is better.', 'واشتراط الطهارة واستقبال القبلة: الجمهور على اشتراطهما كالصلاة، ولم يشترطهما آخرون كابن عمر وابن تيمية، والأكمل أن تكون على طهارة.', 'Faut-il les ablutions et la qibla ? La majorité dit oui, comme pour la prière ; d’autres, comme Ibn ʿOmar et Ibn Taymiyya, ne l’exigeaient pas. Être en état d’ablution est préférable.')
                ] },
                { links: [{ href: '/adab-al-mushaf/', icon: 'bookmark', label: t('Etiquette of the mushaf', 'آداب المصحف', 'Les égards dus au mushaf') }, { href: '/as-sujud/', icon: 'self_improvement', label: t('Prostration', 'السجود', 'La prosternation') }] }
            ]
        }
    ]
};

makeGuideApp('tilawa', DOC, { ar: 'سجدات التلاوة', en: 'The prostrations of recitation', fr: 'Les prosternations de récitation' }, { saveProgress });
