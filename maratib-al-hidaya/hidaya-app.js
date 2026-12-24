import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The ten levels of guidance, after Ibn al-Qayyim (Madarij as-Salikin, the chapter on the levels of guidance): three
// that belong to the prophets, then seven that stay open to the believers, from the general explanation that
// establishes the proof to the true dream. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const L = (n, en, ar, fr) => t(`${n}. ${en}`, `${['', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠'][n]}. ${ar}`, `${n}. ${fr}`);

const DOC = {
    lead: t('Ibn al-Qayyim counts ten levels of guidance. The first three were for the prophets and ended with the last of them ﷺ; the other seven are still given, each servant according to his share. Where is your level?',
        'يقول ابن القيم: للهداية عشر مراتب. ثلاث منها للأنبياء وخُتمت بخاتمهم ﷺ، وسبع باقية يُعطاها العباد كلٌّ بحسب نصيبه. فأين درجتك منها؟',
        'Ibn al-Qayyim compte dix degrés de guidée. Les trois premiers étaient pour les prophètes et se sont clos avec le dernier d’entre eux ﷺ ; les sept autres sont toujours donnés, à chacun selon sa part. Où en es-tu ?'),
    sections: [
        {
            id: 'prophets', icon: 'auto_stories', title: t('Three for the prophets', 'ثلاث مراتب للأنبياء', 'Trois pour les prophètes'),
            blocks: [
                { verse: [42, 51, 51] },
                { steps: [
                    { title: L(1, 'Speech (at-taklim)', 'التكليم', 'La parole (at-taklim)'),
                      text: t('Allah speaks to His servant directly, awake, with no intermediary, as He spoke to Musa: “And Allah spoke to Musa directly” (an-Nisaʾ 164). It is the highest level.',
                        'أن يكلّم الله عبده يقظةً بلا واسطة، كما كلّم موسى: ﴿وَكَلَّمَ اللَّهُ مُوسَىٰ تَكْلِيمًا﴾ [النساء: ١٦٤]. وهي أعلى المراتب.',
                        'Allah parle à Son serviteur directement, éveillé, sans intermédiaire, comme Il parla à Moussa : « Et Allah a parlé à Moussa de vive voix » (an-Nisaʾ 164). C’est le plus haut degré.') },
                    { title: L(2, 'Revelation to the prophets (al-wahy)', 'الوحي المختص بالأنبياء', 'La révélation aux prophètes (al-wahy)'),
                      text: t('What Allah casts into a prophet’s heart, which he knows for certain comes from Him: “We have revealed to you as We revealed to Nuh and the prophets after him” (an-Nisaʾ 163).',
                        'ما يلقيه الله في قلب النبي فيعلم يقيناً أنه من عنده: ﴿إِنَّا أَوْحَيْنَا إِلَيْكَ كَمَا أَوْحَيْنَا إِلَىٰ نُوحٍ وَالنَّبِيِّينَ مِن بَعْدِهِ﴾ [النساء: ١٦٣].',
                        'Ce qu’Allah dépose dans le cœur d’un prophète, qui sait avec certitude que cela vient de Lui : « Nous t’avons fait une révélation comme Nous l’avons faite à Nouh et aux prophètes après lui » (an-Nisaʾ 163).') },
                    { title: L(3, 'The angel sent to the messenger', 'إرسال الرسول الملكي إلى الرسول البشري', 'L’ange envoyé au messager'),
                      text: t('Jibril brings the words of Allah to the human messenger: “The trustworthy Spirit brought it down upon your heart” (ash-Shuʿaraʾ 193–194).',
                        'يأتي جبريل بكلام الله إلى الرسول من البشر: ﴿نَزَلَ بِهِ الرُّوحُ الْأَمِينُ * عَلَىٰ قَلْبِكَ﴾ [الشعراء: ١٩٣–١٩٤].',
                        'Jibril apporte la parole d’Allah au messager humain : « L’Esprit digne de confiance l’a fait descendre sur ton cœur » (ach-Chouʿaraʾ 193–194).') }
                ] },
                { tip: t('These three ended with the Prophet ﷺ. Whoever claims that Allah speaks to him or reveals to him today has claimed what only prophets were given.',
                    'خُتمت هذه الثلاث بالنبي ﷺ؛ فمن ادّعى اليوم أن الله يكلّمه أو يوحي إليه فقد ادّعى ما لا يكون إلا للأنبياء.',
                    'Ces trois degrés se sont clos avec le Prophète ﷺ. Celui qui prétend aujourd’hui qu’Allah lui parle ou lui révèle prétend à ce qui n’est donné qu’aux prophètes.') }
            ]
        },
        {
            id: 'muhaddath', icon: 'lightbulb', title: t('4 and 5: the inspired and the one who understands', 'الرابعة والخامسة: التحديث والإفهام', '4 et 5 : l’inspiré et celui qui comprend'),
            blocks: [
                { steps: [
                    { title: L(4, 'Being spoken to inwardly (at-tahdith)', 'التحديث', 'L’inspiration intérieure (at-tahdith)'),
                      text: t('Your heart tells you something, and it turns out as it said. It is below revelation, and it was ʿUmar’s great share.',
                        'أن يحدّثك قلبك بأمر فيكون كما حدّثك. وهو دون الوحي، وكان لعمر منه الحظ الأوفر.',
                        'Ton cœur te dit une chose, et elle arrive comme il l’a dit. C’est en dessous de la révélation, et ʿOmar en avait la plus grande part.') }
                ] },
                H('“Among the nations before you there were people who were spoken to (muhaddathun); if there is one in my Ummah, it is ʿUmar.”',
                    '«لَقَدْ كَانَ فِيمَا قَبْلَكُمْ مِنَ الأُمَمِ مُحَدَّثُونَ، فَإِنْ يَكُ فِي أُمَّتِي أَحَدٌ فَإِنَّهُ عُمَرُ».',
                    '« Il y avait parmi les nations avant vous des gens à qui l’on parlait (mouhaddathoun) ; s’il y en a un dans ma communauté, c’est ʿOmar. »',
                    t('Bukhari 3689 (Abu Hurayra)', 'البخاري ٣٦٨٩ (أبو هريرة)', 'Boukhari 3689 (Abou Hourayra)')),
                { p: t('Even so, ʿUmar weighed what came to his heart against the Book and the Sunnah, and left it when they said otherwise. An inner voice is never a proof on its own.',
                    'ومع ذلك كان عمر يعرض ما يقع في قلبه على الكتاب والسنة، ويتركه إن خالفهما. فالإلهام وحده ليس حجة.',
                    'Malgré cela, ʿOmar pesait ce qui lui venait au cœur à l’aune du Livre et de la Sunna, et le laissait s’ils disaient autre chose. Une voix intérieure n’est jamais une preuve à elle seule.') },
                { steps: [
                    { title: L(5, 'Understanding given (al-ifham)', 'الإفهام', 'La compréhension donnée (al-ifham)'),
                      text: t('Allah opens a meaning in His words to one servant that others pass by: “We made Sulayman understand it, and to each We gave judgement and knowledge” (al-Anbiyaʾ 79).',
                        'أن يفتح الله لعبد في كلامه معنى يمرّ به غيره: ﴿فَفَهَّمْنَاهَا سُلَيْمَانَ وَكُلًّا آتَيْنَا حُكْمًا وَعِلْمًا﴾ [الأنبياء: ٧٩].',
                        'Allah ouvre à un serviteur un sens dans Sa parole devant lequel d’autres passent : « Nous l’avons fait comprendre à Soulayman, et à chacun Nous avons donné jugement et science » (al-Anbiyaʾ 79).') }
                ] },
                H('ʿAli was asked whether they had any writing from the Prophet ﷺ. He said: “No, only the Book of Allah, or an understanding given to a Muslim man, or what is in this sheet.”',
                    'سُئل عليّ: هل عندكم كتاب؟ قال: «لاَ، إِلاَّ كِتَابُ اللَّهِ، أَوْ فَهْمٌ أُعْطِيَهُ رَجُلٌ مُسْلِمٌ، أَوْ مَا فِي هَذِهِ الصَّحِيفَةِ».',
                    'On demanda à ʿAli s’ils avaient un écrit du Prophète ﷺ. Il dit : « Non, seulement le Livre d’Allah, ou une compréhension donnée à un musulman, ou ce qu’il y a dans cette feuille. »',
                    t('Bukhari 111', 'البخاري ١١١', 'Boukhari 111'))
            ]
        },
        {
            id: 'bayan', icon: 'signpost', title: t('6 and 7: the general and the special explanation', 'السادسة والسابعة: البيان العام والبيان الخاص', '6 et 7 : l’explication générale et l’explication particulière'),
            blocks: [
                { steps: [
                    { title: L(6, 'The general explanation (al-bayan al-ʿamm)', 'البيان العام', 'L’explication générale (al-bayan al-ʿamm)'),
                      text: t('Truth is made clear from falsehood to everyone, by the messengers, the Book and the signs. It establishes the proof, whether one follows it or not: “As for Thamud, We guided them, but they preferred blindness to guidance” (Fussilat 17).',
                        'تبيين الحق من الباطل للناس جميعاً بالرسل والكتاب والآيات، وبه تقوم الحجة، اهتدى العبد أم لم يهتدِ: ﴿وَأَمَّا ثَمُودُ فَهَدَيْنَاهُمْ فَاسْتَحَبُّوا الْعَمَىٰ عَلَى الْهُدَىٰ﴾ [فصلت: ١٧].',
                        'La vérité est rendue claire face au faux pour tous, par les messagers, le Livre et les signes. Elle établit la preuve, qu’on la suive ou non : « Quant aux Thamoud, Nous les avons guidés, mais ils ont préféré l’aveuglement à la guidée » (Foussilat 17).') },
                    { title: L(7, 'The special explanation (al-bayan al-khass)', 'البيان الخاص', 'L’explication particulière (al-bayan al-khass)'),
                      text: t('The explanation that comes with tawfiq: Allah makes the truth clear to the heart and makes it accept and love it. This is in Allah’s hand alone: “You do not guide whom you love, but Allah guides whom He wills” (al-Qasas 56).',
                        'البيان المستلزم للتوفيق: يبيّن الله الحق للقلب ويجعله يقبله ويحبه، وهذا بيد الله وحده: ﴿إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ وَلَٰكِنَّ اللَّهَ يَهْدِي مَن يَشَاءُ﴾ [القصص: ٥٦].',
                        'L’explication qui s’accompagne de la réussite (tawfiq) : Allah rend la vérité claire au cœur et le fait l’accepter et l’aimer. Cela n’appartient qu’à Allah : « Tu ne guides pas qui tu aimes, mais Allah guide qui Il veut » (al-Qasas 56).') }
                ] },
                { verse: [9, 115, 115] },
                { tip: t('The general explanation reaches everyone who hears the Quran. The special one is asked for: that is why you say “Guide us to the straight path” at least seventeen times a day.',
                    'البيان العام يبلغ كل من سمع القرآن، أما الخاص فيُسأل؛ ولهذا تقول ﴿اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ﴾ سبع عشرة مرة في اليوم على الأقل.',
                    'L’explication générale atteint tous ceux qui entendent le Coran. La particulière se demande : c’est pourquoi tu dis « Guide-nous sur le droit chemin » au moins dix-sept fois par jour.') }
            ]
        },
        {
            id: 'heart', icon: 'hearing', title: t('8, 9 and 10: hearing, inspiration and the true dream', 'الثامنة والتاسعة والعاشرة: الإسماع والإلهام والرؤيا الصادقة', '8, 9 et 10 : l’écoute, l’inspiration et le rêve véridique'),
            blocks: [
                { steps: [
                    { title: L(8, 'Making hear (al-ismaʿ)', 'الإسماع', 'Faire entendre (al-ismaʿ)'),
                      text: t('Not the hearing of the ears, which everyone has, but the hearing of the heart that responds: “Had Allah known any good in them, He would have made them hear” (al-Anfal 23).',
                        'ليس سماع الأذن الذي يشترك فيه الناس، بل سماع القلب الذي يستجيب: ﴿وَلَوْ عَلِمَ اللَّهُ فِيهِمْ خَيْرًا لَّأَسْمَعَهُمْ﴾ [الأنفال: ٢٣].',
                        'Non l’écoute des oreilles, que tout le monde a, mais celle du cœur qui répond : « Si Allah avait su quelque bien en eux, Il les aurait fait entendre » (al-Anfal 23).') },
                    { title: L(9, 'Inspiration (al-ilham)', 'الإلهام', 'L’inspiration (al-ilham)'),
                      text: t('Allah casts into the soul what is right and turns it towards good: “By the soul and the One who shaped it, then inspired it with its wickedness and its piety” (ash-Shams 7–8).',
                        'أن يلقي الله في النفس الرشد ويوجّهها إلى الخير: ﴿وَنَفْسٍ وَمَا سَوَّاهَا * فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا﴾ [الشمس: ٧–٨].',
                        'Allah dépose dans l’âme ce qui est juste et l’oriente vers le bien : « Par l’âme et Celui qui l’a harmonieusement façonnée, puis lui a inspiré son immoralité et sa piété » (ach-Chams 7–8).') },
                    { title: L(10, 'The true dream (ar-ruʾya as-sadiqa)', 'الرؤيا الصادقة', 'Le rêve véridique (ar-rouʾya as-sadiqa)'),
                      text: t('It was how the revelation began, and it stays for the believers after prophethood ended.',
                        'وبها بدأ الوحي، وهي باقية للمؤمنين بعد ختم النبوة.',
                        'C’est ainsi que la révélation a commencé, et il reste aux croyants après la fin de la prophétie.') }
                ] },
                H('“The good dream is one of forty-six parts of prophethood.”',
                    '«الرُّؤْيَا الصَّالِحَةُ جُزْءٌ مِنْ سِتَّةٍ وَأَرْبَعِينَ جُزْءًا مِنَ النُّبُوَّةِ».',
                    '« Le bon rêve est une part sur quarante-six de la prophétie. »',
                    t('Bukhari 6989', 'البخاري ٦٩٨٩', 'Boukhari 6989')),
                H('“When the time draws near, the dream of the Muslim will hardly be false, and the most truthful of you in dreams is the most truthful of you in speech.”',
                    '«إِذَا اقْتَرَبَ الزَّمَانُ لَمْ تَكَدْ رُؤْيَا الْمُسْلِمِ تَكْذِبُ، وَأَصْدَقُكُمْ رُؤْيَا أَصْدَقُكُمْ حَدِيثًا».',
                    '« Quand le temps approchera, le rêve du musulman ne sera presque jamais faux, et le plus véridique d’entre vous en rêve est le plus véridique en paroles. »',
                    t('Muslim 2263', 'مسلم ٢٢٦٣', 'Mouslim 2263')),
                { p: t('Inspiration and dreams give good news and encouragement; they never make anything lawful or forbidden. What agrees with the Book and the Sunnah is accepted, and what contradicts them is left, whoever saw it.',
                    'الإلهام والرؤيا بشارة وتثبيت، ولا يُحلّان حراماً ولا يحرّمان حلالاً؛ فما وافق الكتاب والسنة قُبل، وما خالفهما رُدّ كائناً من كان صاحبه.',
                    'L’inspiration et les rêves annoncent et affermissent ; ils ne rendent rien licite ni illicite. Ce qui s’accorde avec le Livre et la Sunna est accepté, et ce qui les contredit est laissé, quel que soit celui qui l’a vu.') }
            ]
        },
        {
            id: 'ask', icon: 'stairs', title: t('Climbing the levels', 'كيف ترتقي في مراتب الهداية', 'Monter les degrés'),
            blocks: [
                { p: t('Guidance is not reached once and kept: it is asked for every day, and each act of obedience opens the next. “Those who are guided, He increases them in guidance and gives them their piety” (Muhammad 17).',
                    'الهداية لا تُنال مرة وتُحفظ، بل تُسأل كل يوم، وكل طاعة تفتح ما بعدها: ﴿وَالَّذِينَ اهْتَدَوْا زَادَهُمْ هُدًى وَآتَاهُمْ تَقْوَاهُمْ﴾ [محمد: ١٧].',
                    'La guidée ne s’atteint pas une fois pour toutes : elle se demande chaque jour, et chaque obéissance ouvre la suivante. « Ceux qui se sont guidés, Il augmente leur guidée et leur donne leur piété » (Mouhammad 17).') },
                H('The Prophet ﷺ said to ʿAli: “Say: O Allah, guide me and set me right (Allahumma-hdini wa saddidni), and think of guidance as being guided on the road, and of being set right as setting an arrow straight.”',
                    'قال النبي ﷺ لعلي: «قُلِ: اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي، وَاذْكُرْ بِالْهُدَى هِدَايَتَكَ الطَّرِيقَ، وَالسَّدَادِ سَدَادَ السَّهْمِ».',
                    'Le Prophète ﷺ dit à ʿAli : « Dis : Ô Allah, guide-moi et redresse-moi (Allahoumma-hdini wa saddidni), et pense, par la guidée, à être guidé sur la route, et par le redressement, à redresser une flèche. »',
                    t('Muslim 2725', 'مسلم ٢٧٢٥', 'Mouslim 2725')),
                H('In his night prayer he ﷺ said: “…Guide me, by Your leave, to the truth in what they differed over; You guide whom You will to a straight path.”',
                    'وكان ﷺ يقول في صلاة الليل: «...اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ، إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقِيمٍ».',
                    'Dans sa prière de la nuit, il ﷺ disait : « …Guide-moi, par Ta permission, vers la vérité dans ce sur quoi ils ont divergé ; Tu guides qui Tu veux vers un chemin droit. »',
                    t('Muslim 770 (ʿAʾisha)', 'مسلم ٧٧٠ (عائشة)', 'Mouslim 770 (ʿAïcha)')),
                { check: { id: 'climb', items: [
                    t('I read al-Fatiha in each prayer knowing I am asking for guidance', 'أقرأ الفاتحة في كل صلاة وأنا أعلم أني أسأل الهداية', 'Je lis al-Fatiha à chaque prière en sachant que je demande la guidée'),
                    t('I say “Allahumma-hdini wa saddidni” every day', 'أقول «اللهم اهدني وسددني» كل يوم', 'Je dis « Allahoumma-hdini wa saddidni » chaque jour'),
                    t('I act on what I already know, so more is opened to me', 'أعمل بما أعلم ليُفتح لي ما لا أعلم', 'J’applique ce que je sais déjà, pour que plus me soit ouvert'),
                    t('I weigh what comes to my heart against the Quran and the Sunnah', 'أعرض ما يقع في قلبي على القرآن والسنة', 'Je pèse ce qui me vient au cœur à l’aune du Coran et de la Sunna'),
                    t('I keep away from sins that harden the heart and close its hearing', 'أبتعد عن المعاصي التي تقسّي القلب وتغلق سمعه', 'Je m’éloigne des péchés qui durcissent le cœur et ferment son écoute')
                ] } },
                { links: [
                    { href: '/tafsir-al-fatiha/', icon: 'menu_book', label: t('Al-Fatiha explained', 'تفسير الفاتحة', 'Al-Fatiha expliquée') },
                    { href: '/tazkiyat-an-nafs/', icon: 'spa', label: t('Purifying the soul', 'تزكية النفس', 'La purification de l’âme') },
                    { href: '/ar-ruya-fil-islam/', icon: 'bedtime', label: t('Dreams in Islam', 'الرؤيا في الإسلام', 'Les rêves en islam') },
                    { href: '/amal-al-qulub/', icon: 'favorite', label: t('Works of the heart', 'أعمال القلوب', 'Les œuvres du cœur') }
                ] }
            ]
        }
    ]
};

makeGuideApp('hidaya', DOC, { ar: 'مراتب الهداية العشر', en: 'The ten levels of guidance', fr: 'Les dix degrés de la guidée' }, { saveProgress });
