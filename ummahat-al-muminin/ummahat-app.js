import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Mothers of the Believers: the eleven wives of the Prophet ﷺ, in the order he married them, each with what
// is known of her, and why they are our mothers. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const W = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('Allah called them “their mothers” (33:6): every believer owes them the respect of a son for his mother. Eleven women, each with her own story, who carried half of the Sunnah of the home to us.',
        'سمّاهنّ الله «أُمَّهَاتُهُمْ» (الأحزاب: ٦): فلهنّ على كل مؤمن برّ الابن بأمه. إحدى عشرة امرأة، لكل واحدة قصتها، حملن إلينا سنة البيت.',
        'Allah les a appelées « leurs mères » (33:6) : chaque croyant leur doit le respect d’un fils envers sa mère. Onze femmes, chacune avec son histoire, qui nous ont transmis la Sunna du foyer.'),
    sections: [
        {
            id: 'why', icon: 'favorite', title: t('Our mothers', 'أمهاتنا', 'Nos mères'),
            blocks: [
                { verse: [33, 6, 6] },
                { verse: [33, 32, 33] },
                { p: t('They chose Allah and His Messenger over the world when given the choice (33:28–29), and none of them could be married after him (33:53).', 'واخترن الله ورسوله على الدنيا حين خُيّرن (الأحزاب: ٢٨–٢٩)، ولا يحلّ نكاحهنّ من بعده (الأحزاب: ٥٣).', 'Elles choisirent Allah et Son Messager plutôt que ce monde quand on leur en donna le choix (33:28–29), et aucune ne pouvait être épousée après lui (33:53).') }
            ]
        },
        {
            id: 'khadija', icon: 'workspace_premium', title: t('Khadija bint Khuwaylid', 'خديجة بنت خويلد', 'Khadija bint Khouwaylid'),
            blocks: [
                { p: t('The first to believe in him, and his only wife for twenty-five years. She comforted him after the first revelation, spent her wealth for Islam, and was the mother of all his children except Ibrahim. She died three years before the Hijra, in the “year of grief”.', 'أول من آمن به، وزوجه الوحيدة خمسًا وعشرين سنة. ثبّتته بعد أول الوحي، وأنفقت مالها في الإسلام، وهي أم أولاده كلهم إلا إبراهيم. توفّيت قبل الهجرة بثلاث سنين، في «عام الحزن».', 'La première à croire en lui, et sa seule épouse pendant vingt-cinq ans. Elle le réconforta après la première révélation, dépensa ses biens pour l’islam, et fut la mère de tous ses enfants sauf Ibrahim. Elle mourut trois ans avant l’Hégire, l’« année de la tristesse ».') },
                H('ʿAʾisha said: “I was never jealous of any woman as I was of Khadija, because of how often the Prophet ﷺ mentioned her.” And he said of her: “I was granted her love.”',
                    'قالت عائشة: «مَا غِرْتُ عَلَى امْرَأَةٍ مَا غِرْتُ عَلَى خَدِيجَةَ، مِنْ كَثْرَةِ ذِكْرِ رَسُولِ اللَّهِ ﷺ إِيَّاهَا». وقال ﷺ عنها: «إِنِّي قَدْ رُزِقْتُ حُبَّهَا».',
                    'ʿAïcha dit : « Je n’ai jamais été jalouse d’une femme comme je le fus de Khadija, tant le Prophète ﷺ la mentionnait. » Et il dit d’elle : « J’ai reçu son amour en partage. »',
                    t('Bukhari 3818, Muslim 2435', 'البخاري ٣٨١٨، مسلم ٢٤٣٥', 'Boukhari 3818, Mouslim 2435')),
                { p: t('“The best of its women is Maryam daughter of ʿImran, and the best of its women is Khadija” (Bukhari 3432).', '«خَيْرُ نِسَائِهَا مَرْيَمُ ابْنَةُ عِمْرَانَ، وَخَيْرُ نِسَائِهَا خَدِيجَةُ» (البخاري ٣٤٣٢).', '« La meilleure de ses femmes est Maryam fille de ʿImran, et la meilleure de ses femmes est Khadija » (Boukhari 3432).') }
            ]
        },
        {
            id: 'after', icon: 'groups', title: t('After Khadija', 'بعد خديجة', 'Après Khadija'),
            blocks: [
                { steps: [
                    W('Sawda bint Zamʿa', 'سودة بنت زمعة', 'Sawda bint Zamʿa',
                        'Among the first emigrants to Abyssinia, a widow, married after Khadija’s death. Generous and light-hearted, she gave her day to ʿAʾisha in her old age (Bukhari 5212).',
                        'من المهاجرات الأوائل إلى الحبشة، أرملة، تزوّجها بعد وفاة خديجة. كريمة خفيفة الروح، وهبت يومها لعائشة لما كبرت (البخاري ٥٢١٢).',
                        'Parmi les premières émigrées en Abyssinie, veuve, épousée après la mort de Khadija. Généreuse et enjouée, elle donna son jour à ʿAïcha dans sa vieillesse (Boukhari 5212).'),
                    W('ʿAʾisha bint Abi Bakr', 'عائشة بنت أبي بكر', 'ʿAïcha bint Abi Bakr',
                        'The most learned woman of the Ummah: more than two thousand hadiths come through her, and the great Companions asked her. Asked who was dearest to him, he said: ʿAʾisha; and among men: her father (Bukhari 3662). “Her superiority over women is like that of tharid over other food” (Bukhari 3770).',
                        'أعلم نساء الأمة: روت أكثر من ألفي حديث، وكان كبار الصحابة يسألونها. سُئل ﷺ: أيّ الناس أحب إليك؟ قال: «عَائِشَةُ»، قيل: من الرجال؟ قال: «أَبُوهَا» (البخاري ٣٦٦٢). و«فَضْلُ عَائِشَةَ عَلَى النِّسَاءِ كَفَضْلِ الثَّرِيدِ عَلَى سَائِرِ الطَّعَامِ» (البخاري ٣٧٧٠).',
                        'La femme la plus savante de la Oumma : plus de deux mille hadiths passent par elle, et les grands Compagnons la consultaient. Interrogé sur la personne qu’il aimait le plus, il dit : ʿAïcha ; et parmi les hommes : son père (Boukhari 3662). « Sa supériorité sur les femmes est comme celle du tharid sur les autres mets » (Boukhari 3770).'),
                    W('Hafsa bint ʿUmar', 'حفصة بنت عمر', 'Hafsa bint ʿOmar',
                        'Widowed when her husband Khunays died of his wounds after Badr; a woman of fasting and night prayer. The sheets of the Quran gathered by Abu Bakr were kept with her, and ʿUthman copied the mushaf from them (Bukhari 4987).',
                        'تأيّمت بعد وفاة زوجها خنيس من جراحه بعد بدر، صوّامة قوّامة. وكانت عندها الصحف التي جمع فيها أبو بكر القرآن، ومنها نسخ عثمان المصاحف (البخاري ٤٩٨٧).',
                        'Devenue veuve quand son mari Khounays mourut de ses blessures après Badr ; femme de jeûne et de prière nocturne. Les feuillets du Coran réunis par Abou Bakr étaient gardés chez elle, et ʿOthman en copia le mushaf (Boukhari 4987).'),
                    W('Zaynab bint Khuzayma', 'زينب بنت خزيمة', 'Zaynab bint Khouzayma',
                        'Called “the mother of the poor” for her charity; she died a few months after the marriage, the only one besides Khadija to die in his lifetime.',
                        'لُقّبت «أم المساكين» لكثرة صدقتها، وتوفّيت بعد زواجها بأشهر قليلة، ولم تمت في حياته منهنّ غيرها وغير خديجة.',
                        'Surnommée « la mère des pauvres » pour sa charité ; elle mourut quelques mois après le mariage, la seule avec Khadija à mourir de son vivant.'),
                    W('Umm Salama, Hind bint Abi Umayya', 'أم سلمة هند بنت أبي أمية', 'Oumm Salama, Hind bint Abi Oumayya',
                        'When her husband Abu Salama died, she said the duʿa he ﷺ taught: «اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا», and Allah replaced him with the Messenger of Allah ﷺ (Muslim 918). Her advice at al-Hudaybiya ended the Companions’ hesitation.',
                        'لما مات زوجها أبو سلمة قالت ما علّمها ﷺ: «اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا»، فأخلف الله لها رسول الله ﷺ (مسلم ٩١٨). وبمشورتها يوم الحديبية زال تردّد الصحابة.',
                        'À la mort de son mari Abou Salama, elle dit l’invocation qu’il ﷺ enseigna : «اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي، وَأَخْلِفْ لِي خَيْرًا مِنْهَا», et Allah lui donna en échange le Messager d’Allah ﷺ (Mouslim 918). Son conseil à al-Houdaybiya mit fin à l’hésitation des Compagnons.'),
                    W('Zaynab bint Jahsh', 'زينب بنت جحش', 'Zaynab bint Jahch',
                        'His cousin, whom Allah Himself married to him (33:37). She worked with her hands and gave it away: “the one with the longest hand”, the first of them to join him (Muslim 2452).',
                        'ابنة عمّته، زوّجها الله إياه من فوق سبع سماوات (الأحزاب: ٣٧). كانت تعمل بيدها وتتصدّق، فكانت «أَطْوَلَكُنَّ يَدًا»، وأولهنّ لحوقًا به (مسلم ٢٤٥٢).',
                        'Sa cousine, qu’Allah Lui-même lui donna en mariage (33:37). Elle travaillait de ses mains et donnait : « celle qui a la plus longue main », la première d’entre elles à le rejoindre (Mouslim 2452).'),
                    W('Juwayriya bint al-Harith', 'جويرية بنت الحارث', 'Jouwayriya bint al-Harith',
                        'Daughter of the chief of Banu al-Mustaliq; when he married her, the Companions freed the captives of her people, “the in-laws of the Messenger of Allah”. He taught her the dhikr «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ» (Muslim 2726).',
                        'ابنة سيد بني المصطلق، لما تزوّجها أعتق الصحابة أسرى قومها وقالوا: أصهار رسول الله. وعلّمها ﷺ: «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ» (مسلم ٢٧٢٦).',
                        'Fille du chef des Banou al-Moustaliq ; quand il l’épousa, les Compagnons affranchirent les captifs de son peuple, « les beaux-parents du Messager d’Allah ». Il lui enseigna le dhikr «سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ» (Mouslim 2726).'),
                    W('Umm Habiba, Ramla bint Abi Sufyan', 'أم حبيبة رملة بنت أبي سفيان', 'Oumm Habiba, Ramla bint Abi Soufyan',
                        'She held to Islam in Abyssinia when her husband left it, and was married to the Prophet ﷺ there, while her father still led Quraysh against him.',
                        'ثبتت على الإسلام في الحبشة حين ارتدّ زوجها، وعُقد لها على النبي ﷺ هناك، وأبوها يومئذ يقود قريشًا في حربه.',
                        'Elle resta ferme dans l’islam en Abyssinie quand son mari l’abandonna, et fut mariée au Prophète ﷺ là-bas, alors que son père menait encore Qouraych contre lui.'),
                    W('Safiyya bint Huyayy', 'صفية بنت حيي', 'Safiyya bint Houyayy',
                        'Of the descendants of Harun, taken captive at Khaybar; he freed her and made her freedom her dowry. When she was mocked for her origin, he told her: “You are the daughter of a prophet, your uncle is a prophet, and you are married to a prophet” (al-Tirmidhi 3894, graded sahih).',
                        'من ذرية هارون، سُبيت يوم خيبر، فأعتقها وجعل عتقها صداقها. ولما عُيّرت بأصلها قال لها: «إِنَّكِ لَابْنَةُ نَبِيٍّ، وَإِنَّ عَمَّكِ لَنَبِيٌّ، وَإِنَّكِ لَتَحْتَ نَبِيٍّ» (الترمذي ٣٨٩٤، وصححه).',
                        'Descendante de Haroun, captive à Khaybar ; il l’affranchit et fit de sa liberté sa dot. Quand on se moqua de son origine, il lui dit : « Tu es fille de prophète, ton oncle est prophète, et tu es l’épouse d’un prophète » (at-Tirmidhi 3894, jugé authentique).'),
                    W('Maymuna bint al-Harith', 'ميمونة بنت الحارث', 'Maymouna bint al-Harith',
                        'The last he married, in the year 7 after the Umrah of al-Qada. Ibn ʿAbbas, her nephew, learned much of the Prophet’s night and home from her.',
                        'آخر من تزوّج، سنة سبع بعد عمرة القضاء. وكان ابن أختها ابن عباس يتعلّم عندها كثيرًا من ليل النبي ﷺ وبيته.',
                        'La dernière qu’il épousa, en l’an 7 après la ʿOmra al-Qada. Son neveu Ibn ʿAbbas apprit chez elle beaucoup des nuits et du foyer du Prophète ﷺ.')
                ] },
                { links: [
                    { href: '/as-sira-an-nabawiyya/', icon: 'auto_stories', label: t('The Sira', 'السيرة النبوية', 'La Sira') },
                    { href: '/al-mara-fil-islam/', icon: 'woman', label: t('Women in Islam', 'المرأة في الإسلام', 'La femme en islam') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ummahat', DOC, { ar: 'أمهات المؤمنين', en: 'The Mothers of the Believers', fr: 'Les Mères des croyants' }, { saveProgress });
