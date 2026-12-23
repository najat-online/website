import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The five pillars of Islam (أركان الإسلام): the hadith «Islam is built on five» (Bukhari 8, Muslim 16) and the
// hadith of Jibril (Muslim 8), then each pillar in a card leading to its own apps.
const DOC = {
    lead: t('“Islam is built on five: testifying that there is no god but Allah and that Muhammad is the Messenger of Allah, establishing the prayer, giving the zakat, the Hajj, and fasting Ramadan” (Bukhari 8, Muslim 16).',
        '«بُنِيَ الإِسْلَامُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلَاةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ» (البخاري ٨، مسلم ١٦).',
        '« L’islam est bâti sur cinq : attester qu’il n’y a de dieu qu’Allah et que Mouhammad est le Messager d’Allah, accomplir la prière, donner la zakat, le Hajj et jeûner le Ramadan » (Boukhari 8, Mouslim 16).'),
    sections: [
        {
            id: 'pillars', icon: 'view_week', title: t('The five pillars', 'الأركان الخمسة', 'Les cinq piliers'),
            blocks: [
                { cards: [
                    { icon: 'record_voice_over', title: t('1. The two testimonies', '١. الشهادتان', '1. Les deux attestations'),
                        text: t('There is no god worthy of worship but Allah, and Muhammad is His Messenger: the door of Islam and its foundation.', 'لا معبود بحق إلا الله، ومحمد رسول الله: باب الإسلام وأساسه.', 'Nulle divinité digne d’adoration sauf Allah, et Mouhammad est Son Messager : la porte de l’islam et son fondement.'),
                        go: [{ href: '/ash-shahadatan/', label: t('The two testimonies', 'الشهادتان', 'Les deux attestations') }] },
                    { icon: 'mosque', title: t('2. The prayer', '٢. الصلاة', '2. La prière'),
                        text: t('Five prayers a day and night, on time: the first thing a servant is asked about on the Day of Judgement.', 'خمس صلوات في اليوم والليلة في أوقاتها، وهي أول ما يُحاسب عليه العبد يوم القيامة.', 'Cinq prières par jour et par nuit, à l’heure : la première chose sur laquelle le serviteur sera interrogé au Jour du Jugement.'),
                        go: [{ href: '/as-salat-imad-ad-din/', label: t('The prayer, pillar of the religion', 'الصلاة عماد الدين', 'La prière, pilier de la religion') }, { href: '/taallum-as-salat/', label: t('Learn the prayer', 'تعلّم الصلاة', 'Apprendre la prière') }] },
                    { icon: 'payments', title: t('3. Zakat', '٣. الزكاة', '3. La zakat'),
                        text: t('A due share of wealth, once a year, given to those Allah named (9:60): it purifies the giver and the wealth.', 'حق معلوم في المال كل عام، يُعطى لمن سمّاهم الله (التوبة: ٦٠)، يطهّر المعطي والمال.', 'Une part due de la richesse, une fois l’an, donnée à ceux qu’Allah a nommés (9:60) : elle purifie le donateur et la richesse.'),
                        go: [{ href: '/az-zakat/', label: t('Zakat', 'الزكاة', 'La zakat') }] },
                    { icon: 'nightlight', title: t('4. Fasting Ramadan', '٤. صوم رمضان', '4. Le jeûne du Ramadan'),
                        text: t('From dawn to sunset, every day of the month: “that you may attain taqwa” (2:183).', 'من الفجر إلى الغروب كل يوم من الشهر: ﴿لَعَلَّكُمْ تَتَّقُونَ﴾ (البقرة: ١٨٣).', 'De l’aube au coucher du soleil, chaque jour du mois : « afin que vous atteigniez la piété » (2:183).'),
                        go: [{ href: '/ramadan-was-siyam/', label: t('Ramadan & fasting', 'رمضان والصيام', 'Ramadan et jeûne') }] },
                    { icon: 'landscape', title: t('5. The Hajj', '٥. الحج', '5. Le Hajj'),
                        text: t('Once in a lifetime, for whoever is able to make the journey to the House (3:97).', 'مرة في العمر لمن استطاع إليه سبيلاً (آل عمران: ٩٧).', 'Une fois dans la vie, pour qui en a la possibilité (3:97).'),
                        go: [{ href: '/al-hajj/', label: t('Hajj', 'الحج', 'Le Hajj') }] }
                ] }
            ]
        },
        {
            id: 'jibril', icon: 'question_answer', title: t('Islam, faith and excellence', 'الإسلام والإيمان والإحسان', 'L’islam, la foi et l’excellence'),
            blocks: [
                { p: t('Jibril came as a man in white and asked the Prophet ﷺ about Islam. He answered with the five pillars; then about faith: to believe in Allah, His angels, His books, His messengers, the Last Day and destiny, its good and its bad; then about excellence: to worship Allah as if you see Him, for if you do not see Him, He sees you. Then he said: “That was Jibril, who came to teach you your religion” (Muslim 8).',
                    'جاء جبريل في صورة رجل شديد بياض الثياب، فسأل النبي ﷺ عن الإسلام، فأجابه بالأركان الخمسة، ثم عن الإيمان: أن تؤمن بالله وملائكته وكتبه ورسله واليوم الآخر وتؤمن بالقدر خيره وشره، ثم عن الإحسان: أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك. ثم قال: «فإنه جبريل أتاكم يعلّمكم دينكم» (مسلم ٨).',
                    'Jibril vint sous l’aspect d’un homme aux vêtements très blancs et interrogea le Prophète ﷺ sur l’islam. Il répondit par les cinq piliers ; puis sur la foi : croire en Allah, Ses anges, Ses livres, Ses messagers, le Jour dernier et le destin, son bien et son mal ; puis sur l’excellence : adorer Allah comme si tu Le voyais, car si tu ne Le vois pas, Lui te voit. Puis il dit : « C’était Jibril, venu vous enseigner votre religion » (Mouslim 8).') },
                { h: t('Three levels, one above the other', 'ثلاث مراتب بعضها فوق بعض', 'Trois degrés, l’un au-dessus de l’autre') },
                { steps: [
                    { title: t('Islam', 'الإسلام', 'L’islam'), text: t('Submission in deeds: the five pillars, done outwardly. Every believer is a Muslim, not every Muslim has yet reached full faith: “Say: we have submitted, for faith has not yet entered your hearts” (49:14).', 'الاستسلام بالعمل الظاهر: الأركان الخمسة. فكل مؤمن مسلم، وليس كل مسلم قد بلغ كمال الإيمان: ﴿قُولُوا أَسْلَمْنَا وَلَمَّا يَدْخُلِ الْإِيمَانُ فِي قُلُوبِكُمْ﴾ (الحجرات ١٤).', 'La soumission par les actes : les cinq piliers, accomplis extérieurement. Tout croyant est musulman, mais tout musulman n’a pas encore atteint la pleine foi : « Dites : nous nous sommes soumis, car la foi n’est pas encore entrée dans vos cœurs » (49:14).') },
                    { title: t('Iman, faith', 'الإيمان', 'L’iman, la foi'), text: t('The six pillars believed in the heart, which then show in the deeds. It grows with obedience and weakens with sin.', 'أركان الإيمان الستة يصدّق بها القلب فتظهر في العمل، يزيد بالطاعة وينقص بالمعصية.', 'Les six piliers crus par le cœur, qui se voient ensuite dans les actes. Elle croît par l’obéissance et faiblit par le péché.') },
                    { title: t('Ihsan, excellence', 'الإحسان', 'L’ihsan, l’excellence'), text: t('“To worship Allah as though you see Him, and if you do not see Him, He sees you”: the highest level, where every act is done under His gaze.', '«أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ»: أعلى المراتب، يعمل فيها العبد كل عمل وهو يستحضر نظر الله إليه.', '« Adorer Allah comme si tu Le voyais, et si tu ne Le vois pas, Lui te voit » : le plus haut degré, où chaque acte se fait sous Son regard.') }
                ] },
                { verse: [35, 32, 32] },
                { tip: t('The verse names three kinds among those who inherit the Book: the one who wrongs himself (leaves duties or does sins), the moderate (does the duties, leaves the forbidden), and the foremost in good deeds (adds the recommended, leaves even the doubtful). Ask yourself where you are today, and take one step up.', 'ذكرت الآية ثلاثة أصناف ممن ورثوا الكتاب: الظالم لنفسه (يترك واجبًا أو يرتكب محرّمًا)، والمقتصد (يؤدي الواجب ويترك المحرّم)، والسابق بالخيرات (يزيد المستحب ويترك حتى المشتبه). سل نفسك أين أنت اليوم، واصعد درجة.', 'Le verset nomme trois sortes parmi ceux qui héritent du Livre : celui qui se fait du tort (délaisse des devoirs ou commet des péchés), le modéré (accomplit les devoirs, délaisse l’interdit), et le devancier dans le bien (ajoute le recommandé, délaisse même le douteux). Demande-toi où tu en es aujourd’hui, et monte d’un degré.') },
                { links: [
                    { href: '/arkan-al-islam-wal-iman/', icon: 'foundation', label: t('Pillars for children', 'الأركان للأطفال', 'Les piliers pour les enfants') },
                    { href: '/taarraf-ala-al-islam/', icon: 'public', label: t('Discover Islam', 'تعرّف على الإسلام', 'Découvrir l’islam') },
                    { href: '/al-muslim-al-jadid/', icon: 'emoji_people', label: t('New Muslims', 'المسلم الجديد', 'Nouveaux musulmans') }
                ] }
            ]
        }
    ]
};

makeGuideApp('arkan', DOC, { ar: 'أركان الإسلام', en: 'The five pillars of Islam', fr: 'Les cinq piliers de l’islam' }, { saveProgress });
