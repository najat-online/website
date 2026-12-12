import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Travel in the Sunnah: before leaving, the duʿas of the road, on the way, stopping, and coming home, with a
// checklist. The prayer of the traveller has its own app (/salat-al-musafir/). Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Travel is a piece of torment”: it keeps you from your food, drink and sleep (Bukhari 1804). The Sunnah turns it into worship, from the farewell at the door to the two rakʿas on your return.',
        '«السَّفَرُ قِطْعَةٌ مِنَ الْعَذَابِ»، يمنع أحدكم طعامه وشرابه ونومه (البخاري ١٨٠٤). والسنة تجعله عبادة، من الوداع عند الباب إلى ركعتين عند العودة.',
        '« Le voyage est un morceau de tourment » : il te prive de ta nourriture, de ta boisson et de ton sommeil (Boukhari 1804). La Sunna en fait une adoration, de l’adieu à la porte aux deux rakʿas du retour.'),
    sections: [
        {
            id: 'before', icon: 'luggage', title: t('Before leaving', 'قبل السفر', 'Avant de partir'),
            blocks: [
                { list: [
                    t('Settle debts and trusts, write your will if you have one to make, and ask forgiveness of those you wronged.', 'ردّ الديون والأمانات، واكتب وصيتك إن كان لك ما توصي به، واستسمح من ظلمت.', 'Règle tes dettes et dépôts, écris ton testament si tu en as un à faire, et demande pardon à ceux que tu as lésés.'),
                    t('Pray istikhara if you are unsure of the journey.', 'صلِّ الاستخارة إن تردّدت في السفر.', 'Fais la prière de l’istikhara si tu hésites sur le voyage.'),
                    t('Leave on a Thursday if you can: he ﷺ liked to (Bukhari 2950).', 'اخرج يوم الخميس إن تيسّر، فقد كان ﷺ يحبّ ذلك (البخاري ٢٩٥٠).', 'Pars un jeudi si tu peux : il ﷺ l’aimait (Boukhari 2950).'),
                    t('Do not travel alone if you can avoid it: “If people knew what I know of being alone, no rider would travel alone at night” (Bukhari 2998).', 'لا تسافر وحدك إن استطعت: «لَوْ يَعْلَمُ النَّاسُ مَا فِي الْوَحْدَةِ مَا أَعْلَمُ، مَا سَارَ رَاكِبٌ بِلَيْلٍ وَحْدَهُ» (البخاري ٢٩٩٨).', 'Ne voyage pas seul si tu peux l’éviter : « Si les gens savaient ce que je sais de la solitude, aucun cavalier ne voyagerait seul la nuit » (Boukhari 2998).'),
                    t('Three or more choose one of them to lead (Abu Dawud 2608).', 'وإذا خرج ثلاثة فليؤمّروا أحدهم (أبو داود ٢٦٠٨).', 'À trois ou plus, ils désignent l’un d’eux pour les guider (Abou Daoud 2608).'),
                    t('A woman travels with a mahram (Muslim 1339).', 'وتسافر المرأة مع ذي محرم (مسلم ١٣٣٩).', 'Une femme voyage avec un mahram (Mouslim 1339).')
                ] }
            ]
        },
        {
            id: 'farewell', icon: 'waving_hand', title: t('The farewell', 'الوداع', 'L’adieu'),
            blocks: [
                H('Ibn ʿUmar would say to one leaving on a journey, as the Prophet ﷺ said when bidding farewell: “I entrust to Allah your religion, your trust and the last of your deeds.”',
                    'كان ابن عمر يقول لمن أراد سفرًا، كما كان النبي ﷺ يودّع: «أَسْتَوْدِعُ اللَّهَ دِينَكَ، وَأَمَانَتَكَ، وَخَوَاتِيمَ عَمَلِكَ».',
                    'Ibn ʿOmar disait à qui partait en voyage, comme le Prophète ﷺ disait en faisant ses adieux : « Je confie à Allah ta religion, ton dépôt et la fin de tes œuvres. »',
                    t('al-Tirmidhi 3443, Abu Dawud 2600, graded sahih by al-Albani', 'الترمذي ٣٤٤٣، أبو داود ٢٦٠٠، وصححه الألباني', 'at-Tirmidhi 3443, Abou Daoud 2600, jugé authentique par al-Albani'))
            ]
        },
        {
            id: 'dua', icon: 'directions_car', title: t('The duʿa of travel', 'دعاء السفر', 'L’invocation du voyage'),
            blocks: [
                H('When he ﷺ mounted his camel to travel, he said «الله أكبر» three times, then: “Glory be to the One who subjected this to us, and we could not have done it ourselves; and to our Lord we shall return. O Allah, we ask You in this journey of ours for righteousness and piety, and for deeds that please You. O Allah, make this journey easy for us and fold up its distance for us. O Allah, You are the Companion on the journey and the One left in charge of the family. O Allah, I seek refuge in You from the hardship of travel, from a sad sight, and from an evil return in wealth and family.” And on his return he said the same, adding: “Returning, repenting, worshipping, and praising our Lord.”',
                    'كان ﷺ إذا استوى على بعيره خارجًا إلى سفر كبّر ثلاثًا، ثم قال: «سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ، اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ»، وإذا رجع قالهن وزاد فيهن: «آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ».',
                    'Quand il ﷺ montait sur son chameau pour voyager, il disait «الله أكبر» trois fois, puis : « Gloire à Celui qui nous a soumis ceci, alors que nous n’en étions pas capables ; et c’est vers notre Seigneur que nous retournerons. Ô Allah, nous Te demandons en ce voyage la bonté et la piété, et des œuvres qui Te plaisent. Ô Allah, facilite-nous ce voyage et raccourcis-en la distance. Ô Allah, Tu es le Compagnon du voyage et le Gardien de la famille. Ô Allah, je cherche refuge auprès de Toi contre la fatigue du voyage, une vue affligeante, et un mauvais retour dans les biens et la famille. » Et au retour, il les disait en ajoutant : « De retour, repentants, adorant, et louant notre Seigneur. »',
                    t('Muslim 1342', 'مسلم ١٣٤٢', 'Mouslim 1342'))
            ]
        },
        {
            id: 'road', icon: 'route', title: t('On the way', 'في الطريق', 'En chemin'),
            blocks: [
                H('Jabir said: “When we went up, we said Allahu akbar, and when we went down, we said subhan Allah.”',
                    'قال جابر: «كُنَّا إِذَا صَعِدْنَا كَبَّرْنَا، وَإِذَا نَزَلْنَا سَبَّحْنَا».',
                    'Jabir dit : « Quand nous montions, nous disions Allahou akbar, et quand nous descendions, nous disions soubhan Allah. »',
                    t('Bukhari 2993', 'البخاري ٢٩٩٣', 'Boukhari 2993')),
                H('“Three supplications are answered without doubt: the supplication of the wronged, the supplication of the traveller, and the supplication of a father for his child.”',
                    '«ثَلَاثُ دَعَوَاتٍ مُسْتَجَابَاتٌ لَا شَكَّ فِيهِنَّ: دَعْوَةُ الْمَظْلُومِ، وَدَعْوَةُ الْمُسَافِرِ، وَدَعْوَةُ الْوَالِدِ عَلَى وَلَدِهِ».',
                    '« Trois invocations sont exaucées sans aucun doute : celle de l’opprimé, celle du voyageur, et celle du père pour son enfant. »',
                    t('Abu Dawud 1536, al-Tirmidhi 1905, graded hasan by al-Albani', 'أبو داود ١٥٣٦، الترمذي ١٩٠٥، وحسّنه الألباني', 'Abou Daoud 1536, at-Tirmidhi 1905, jugé hasan par al-Albani')),
                { tip: t('Your journey is a time of answered duʿa: keep a list, and use the hours on the road.', 'سفرك وقت إجابة: اكتب قائمة بحاجاتك، واغتنم ساعات الطريق.', 'Ton voyage est un temps d’invocation exaucée : fais une liste, et profite des heures de route.') }
            ]
        },
        {
            id: 'stop', icon: 'hotel', title: t('Stopping somewhere', 'إذا نزلت منزلًا', 'En faisant halte'),
            blocks: [
                H('“Whoever stops at a place and says: I seek refuge in the perfect words of Allah from the evil of what He created, nothing will harm him until he leaves that place.”',
                    '«مَنْ نَزَلَ مَنْزِلًا ثُمَّ قَالَ: أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ، لَمْ يَضُرَّهُ شَيْءٌ حَتَّى يَرْتَحِلَ مِنْ مَنْزِلِهِ ذَلِكَ».',
                    '« Celui qui fait halte en un lieu et dit : je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé, rien ne lui nuira jusqu’à ce qu’il quitte ce lieu. »',
                    t('Muslim 2708', 'مسلم ٢٧٠٨', 'Mouslim 2708')),
                { p: t('A hotel room, a friend’s house, a rest area: say it each time you arrive.', 'غرفة فندق، أو بيت صديق، أو استراحة: قلها كلما وصلت.', 'Une chambre d’hôtel, la maison d’un ami, une aire de repos : dis-la à chaque arrivée.') },
                { links: [{ href: '/salat-al-musafir/', icon: 'flight', label: t('The traveller’s prayer', 'صلاة المسافر', 'La prière du voyageur') }] }
            ]
        },
        {
            id: 'return', icon: 'home', title: t('Coming home', 'العودة', 'Le retour'),
            blocks: [
                { list: [
                    t('Come back as soon as your need is done (Bukhari 1804).', 'عجّل بالرجوع إذا قضيت حاجتك (البخاري ١٨٠٤).', 'Reviens dès que ton besoin est accompli (Boukhari 1804).'),
                    t('Say on the way back: «آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ» (Bukhari 1797).', 'وقل في رجوعك: «آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ» (البخاري ١٧٩٧).', 'Dis au retour : «آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ» (Boukhari 1797).'),
                    t('Do not surprise your family at night after a long absence: let them know (Bukhari 1801).', 'لا تطرق أهلك ليلًا بعد غيبة طويلة، بل أعلمهم (البخاري ١٨٠١).', 'Ne surprends pas ta famille la nuit après une longue absence : préviens-les (Boukhari 1801).'),
                    t('Start at the mosque with two rakʿas, as he ﷺ did (Bukhari 3088).', 'ابدأ بالمسجد فصلِّ فيه ركعتين، كما كان ﷺ يفعل (البخاري ٣٠٨٨).', 'Commence par la mosquée avec deux rakʿas, comme il ﷺ le faisait (Boukhari 3088).')
                ] }
            ]
        },
        {
            id: 'check', icon: 'checklist', title: t('My trip', 'رحلتي', 'Mon voyage'),
            blocks: [
                { check: { id: 'safaradab.trip', items: [
                    { text: t('Debts and trusts settled', 'رددت الديون والأمانات', 'Dettes et dépôts réglés') },
                    { text: t('Said goodbye with «أستودع الله دينك…»', 'ودّعت أهلي بـ«أستودع الله دينك…»', 'Fait mes adieux avec «أستودع الله دينك…»') },
                    { text: t('Said the duʿa of travel', 'قلت دعاء السفر', 'Dit l’invocation du voyage') },
                    { text: t('Takbir going up, tasbih going down', 'كبّرت في الصعود وسبّحت في النزول', 'Takbir en montant, tasbih en descendant') },
                    { text: t('«أعوذ بكلمات الله التامات» where I stopped', '«أعوذ بكلمات الله التامات» حيث نزلت', '«أعوذ بكلمات الله التامات» à chaque halte') },
                    { text: t('Made duʿa on the road', 'دعوت في الطريق', 'Invoqué en chemin') },
                    { text: t('Two rakʿas on my return', 'صلّيت ركعتين عند عودتي', 'Deux rakʿas à mon retour') }
                ] } }
            ]
        }
    ]
};

makeGuideApp('safaradab', DOC, { ar: 'آداب السفر وأدعيته', en: 'Travel: etiquette and duʿas', fr: 'Le voyage : bienséances et invocations' }, { saveProgress });
