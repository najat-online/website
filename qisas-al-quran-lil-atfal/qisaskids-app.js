import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Stories of the Quran told for children: each short, with its verses and “what we learn”. Verse references
// checked in /api/quran. The prophets' full stories are in /qisas-al-anbiya/, for older readers in /qisas-al-quran/.
const S = (pic, ref, en, ar, fr, ten, tar, tfr, len, lar, lfr) => ({
    title: t(`${pic} ${en}`, `${pic} ${ar}`, `${pic} ${fr}`),
    text: t(`${ten} (${ref}) — What we learn: ${len}`, `${tar} (${ref}) — نتعلّم: ${lar}`, `${tfr} (${ref}) — Ce qu’on apprend : ${lfr}`)
});

const DOC = {
    lead: t('Long ago, Allah sent prophets and helped good people in amazing ways. These true stories are in the Quran, so we can learn from them.',
        'منذ زمن بعيد أرسل الله الأنبياء، ونصر الصالحين بطرق عجيبة. هذه قصص حقيقية في القرآن، لنتعلّم منها.',
        'Il y a longtemps, Allah envoya des prophètes et aida les gens bons de façon merveilleuse. Ces histoires vraies sont dans le Coran, pour qu’on en apprenne.'),
    sections: [
        {
            id: 'prophets', icon: 'auto_stories', title: t('Prophets', 'الأنبياء', 'Les prophètes'),
            blocks: [
                { steps: [
                    S('🚢', '11:36–48', 'Nuh and the ark', 'نوح والسفينة', 'Nouh et l’arche',
                        'Nuh called his people for many years, but few believed. Allah told him to build a great ship and take the believers and a pair of every animal. Then the flood came, and the ship floated safely.',
                        'دعا نوح قومه سنين طويلة فلم يؤمن إلا قليل، فأمره الله أن يصنع سفينة كبيرة ويحمل فيها المؤمنين ومن كل حيوان زوجين، ثم جاء الطوفان فجرت السفينة بأمان.',
                        'Nouh appela son peuple pendant de longues années, mais peu crurent. Allah lui ordonna de construire un grand bateau et d’y prendre les croyants et un couple de chaque animal. Puis vint le déluge, et le bateau flotta en sécurité.',
                        'keep doing good, even when others laugh.', 'نستمر في الخير ولو سخر منا الناس.', 'continuer à faire le bien, même quand les autres se moquent.'),
                    S('🔥', '21:51–70', 'Ibrahim and the fire', 'إبراهيم والنار', 'Ibrahim et le feu',
                        'Ibrahim showed his people that idols cannot help anyone. They threw him into a huge fire, and Allah said: “O fire, be cool and safe for Ibrahim.”',
                        'بيّن إبراهيم لقومه أن الأصنام لا تنفع أحدًا، فألقوه في نار عظيمة، فقال الله: «يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ».',
                        'Ibrahim montra à son peuple que les idoles ne peuvent aider personne. Ils le jetèrent dans un immense feu, et Allah dit : « Ô feu, sois fraîcheur et paix pour Ibrahim. »',
                        'Allah protects those who trust Him.', 'الله يحفظ من توكّل عليه.', 'Allah protège ceux qui se fient à Lui.'),
                    S('⭐', '12:4–100', 'Yusuf’s dream', 'رؤيا يوسف', 'Le rêve de Youssouf',
                        'Young Yusuf dreamt of eleven stars, the sun and the moon bowing to him. His jealous brothers threw him in a well, but Allah raised him to look after all of Egypt, and he forgave them.',
                        'رأى يوسف الصغير أحد عشر كوكبًا والشمس والقمر له ساجدين. ألقاه إخوته الحاسدون في البئر، فرفعه الله حتى صار على خزائن مصر، فعفا عنهم.',
                        'Le petit Youssouf rêva de onze étoiles, du soleil et de la lune se prosternant devant lui. Ses frères jaloux le jetèrent dans un puits, mais Allah l’éleva jusqu’à veiller sur toute l’Égypte, et il leur pardonna.',
                        'be patient, and forgive.', 'الصبر والعفو.', 'être patient, et pardonner.'),
                    S('🌊', '26:61–66', 'Musa and the sea', 'موسى والبحر', 'Moussa et la mer',
                        'Pharaoh’s army chased Musa and his people to the sea. Musa said: “My Lord is with me.” Allah told him to strike the sea with his staff, and it opened into a dry path.',
                        'لحق جيش فرعون بموسى وقومه إلى البحر، فقال موسى: «كَلَّا إِنَّ مَعِيَ رَبِّي». فأمره الله أن يضرب البحر بعصاه، فانفلق طريقًا يابسًا.',
                        'L’armée de Pharaon poursuivit Moussa et son peuple jusqu’à la mer. Moussa dit : « Mon Seigneur est avec moi. » Allah lui dit de frapper la mer de son bâton, et elle s’ouvrit en un chemin sec.',
                        'Allah always has a way out.', 'عند الله دائمًا مخرج.', 'Allah a toujours une issue.'),
                    S('🐋', '21:87–88', 'Yunus and the whale', 'يونس والحوت', 'Younous et la baleine',
                        'Yunus left his people too soon and was swallowed by a big fish. In the darkness he prayed: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ», and Allah saved him.',
                        'ترك يونس قومه قبل الإذن فالتقمه الحوت. وفي الظلمات دعا: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ»، فنجّاه الله.',
                        'Younous quitta son peuple trop tôt et fut avalé par un grand poisson. Dans l’obscurité il pria : «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ», et Allah le sauva.',
                        'say sorry to Allah; He always listens.', 'نعتذر إلى الله ونستغفره، فهو يسمعنا دائمًا.', 'demander pardon à Allah ; Il écoute toujours.'),
                    S('🐜', '27:18–19', 'Sulayman and the ant', 'سليمان والنملة', 'Soulayman et la fourmi',
                        'An ant saw Sulayman’s army coming and told the other ants: “Enter your homes so you are not crushed.” Sulayman understood her, smiled, and thanked Allah.',
                        'رأت نملة جيش سليمان فقالت: «يَا أَيُّهَا النَّمْلُ ادْخُلُوا مَسَاكِنَكُمْ». ففهم سليمان قولها، فتبسّم وشكر الله.',
                        'Une fourmi vit venir l’armée de Soulayman et dit aux autres : « Entrez dans vos demeures pour ne pas être écrasées. » Soulayman la comprit, sourit, et remercia Allah.',
                        'care for others, even the smallest creatures.', 'نهتم بغيرنا، حتى بأصغر المخلوقات.', 'prendre soin des autres, même des plus petites créatures.')
                ] }
            ]
        },
        {
            id: 'good', icon: 'favorite', title: t('Good people', 'صالحون', 'Des gens bons'),
            blocks: [
                { steps: [
                    S('🌴', '19:23–26', 'Maryam and the palm tree', 'مريم والنخلة', 'Maryam et le palmier',
                        'Alone and tired, Maryam leaned on a palm tree. Allah told her to shake it, and fresh dates fell, and a stream flowed below her. Then she had her baby, ʿIsa.',
                        'كانت مريم وحيدة متعبة عند جذع نخلة، فأمرها الله أن تهزّه، فتساقط عليها رطب جني، وجرى تحتها جدول ماء، ثم وُلد عيسى.',
                        'Seule et fatiguée, Maryam s’appuya contre un palmier. Allah lui dit de le secouer, et des dattes fraîches tombèrent, et un ruisseau coula sous elle. Puis naquit son bébé, ʿIssa.',
                        'Allah takes care of us when we are weak.', 'الله يرعانا حين نضعف.', 'Allah prend soin de nous quand nous sommes faibles.'),
                    S('🏔️', '18:9–26', 'The young men of the cave', 'أصحاب الكهف', 'Les jeunes de la caverne',
                        'Some young believers hid in a cave from a bad king and prayed: “Our Lord, give us mercy.” Allah made them sleep for 309 years, and they woke up in a new, believing time.',
                        'اختبأ فتية مؤمنون في كهف من ملك ظالم ودعوا: «رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً». فأنامهم الله ثلاثمئة سنة وتسعًا، ثم استيقظوا في زمن مؤمن.',
                        'Des jeunes croyants se cachèrent dans une caverne loin d’un roi injuste et prièrent : « Seigneur, donne-nous une miséricorde. » Allah les fit dormir 309 ans, et ils se réveillèrent à une époque croyante.',
                        'good friends help us keep our faith.', 'الصحبة الصالحة تعين على الإيمان.', 'les bons amis aident à garder la foi.'),
                    S('🐘', '105:1–5', 'The army of the elephant', 'أصحاب الفيل', 'L’armée de l’éléphant',
                        'A king came with elephants to destroy the Kaʿba. Allah sent flocks of birds carrying little stones, and the army was defeated. That year, our Prophet ﷺ was born.',
                        'جاء ملك بالفيلة ليهدم الكعبة، فأرسل الله طيرًا أبابيل تحمل حجارة صغيرة، فهُزم الجيش. وفي ذلك العام وُلد نبينا ﷺ.',
                        'Un roi vint avec des éléphants pour détruire la Kaʿba. Allah envoya des nuées d’oiseaux portant de petites pierres, et l’armée fut vaincue. Cette année-là naquit notre Prophète ﷺ.',
                        'Allah protects His House.', 'الله يحمي بيته.', 'Allah protège Sa Maison.'),
                    S('🗡️', '2:249–251', 'Dawud and Jalut', 'داود وجالوت', 'Daoud et Jalout',
                        'A giant named Jalut frightened everyone. Dawud trusted Allah, faced him, and won. Later Allah made him a prophet and a king.',
                        'كان جالوت عملاقًا يخيف الجميع، فتوكّل داود على الله وواجهه فقتله، ثم جعله الله نبيًّا وملكًا.',
                        'Un géant nommé Jalout effrayait tout le monde. Daoud se fia à Allah, l’affronta, et gagna. Plus tard Allah fit de lui un prophète et un roi.',
                        'with Allah, the small can win.', 'مع الله ينتصر الصغير.', 'avec Allah, le petit peut gagner.'),
                    S('👨‍👦', '31:12–19', 'Luqman’s advice to his son', 'وصايا لقمان لابنه', 'Les conseils de Louqman à son fils',
                        'Wise Luqman told his son: worship Allah alone, thank your parents, pray, be patient, do not be proud, and walk and speak gently.',
                        'قال لقمان الحكيم لابنه: اعبد الله وحده، واشكر لوالديك، وأقم الصلاة، واصبر، ولا تتكبّر، واقصد في مشيك واخفض صوتك.',
                        'Le sage Louqman dit à son fils : adore Allah seul, remercie tes parents, prie, sois patient, ne sois pas orgueilleux, marche et parle avec douceur.',
                        'listen to good advice.', 'نسمع النصيحة الطيبة.', 'écouter les bons conseils.')
                ] },
                { links: [
                    { href: '/qisas-al-anbiya/', icon: 'auto_stories', label: t('Stories of the prophets', 'قصص الأنبياء', 'Histoires des prophètes') },
                    { href: '/as-sira-lil-atfal/', icon: 'child_care', label: t('The Sira for kids', 'السيرة للأطفال', 'La Sira pour les enfants') }
                ] }
            ]
        }
    ]
};

makeGuideApp('qisaskids', DOC, { ar: 'قصص القرآن للأطفال', en: 'Quran stories for kids', fr: 'Histoires du Coran pour enfants' }, { saveProgress });
