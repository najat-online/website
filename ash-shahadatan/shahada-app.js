import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The two testimonies (الشهادتان), the first pillar: the words, the meaning of «la ilaha illa Allah» and its two
// pillars (2:256), the seven conditions as the scholars gathered them from the Quran and Sunnah, the meaning of
// «Muhammadun rasul Allah», and its virtue (Muslim 26, 27; Bukhari 99, 128).
const DOC = {
    lead: t('The first pillar and the door of Islam: whoever says it sincerely from the heart has entered the religion.',
        'الركن الأول وباب الإسلام: من قالها صادقاً من قلبه دخل في الدين.',
        'Le premier pilier et la porte de l’islam : qui la prononce sincèrement, du fond du cœur, entre dans la religion.'),
    sections: [
        {
            id: 'words', icon: 'record_voice_over', title: t('The words', 'نص الشهادتين', 'Les mots'),
            blocks: [
                { hadith: { text: t('“I bear witness that there is no god but Allah, and I bear witness that Muhammad is the Messenger of Allah.”', '«أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ».', '« J’atteste qu’il n’y a de dieu qu’Allah, et j’atteste que Mouhammad est le Messager d’Allah. »'),
                    ref: t('Ashhadu an la ilaha illa Allah, wa ashhadu anna Muhammadan rasulu Allah', 'الشهادتان', 'Achhadou an la ilaha illa Allah, wa achhadou anna Mouhammadan rasoulou Allah') } },
                { hadith: { text: t('“Whoever dies knowing that there is no god but Allah will enter Paradise.”', '«مَنْ مَاتَ وَهُوَ يَعْلَمُ أَنَّهُ لَا إِلَهَ إِلَّا اللَّهُ دَخَلَ الْجَنَّةَ».', '« Qui meurt en sachant qu’il n’y a de dieu qu’Allah entrera au Paradis. »'), ref: t('Muslim 26 (ʿUthman)', 'مسلم ٢٦ (عثمان)', 'Mouslim 26 (ʿOuthman)') } },
                { hadith: { text: t('“The happiest of people with my intercession on the Day of Resurrection is the one who said “la ilaha illa Allah” sincerely from his heart.”', '«أَسْعَدُ النَّاسِ بِشَفَاعَتِي يَوْمَ الْقِيَامَةِ مَنْ قَالَ: لَا إِلَهَ إِلَّا اللَّهُ، خَالِصًا مِنْ قَلْبِهِ».', '« Le plus heureux des gens par mon intercession au Jour de la Résurrection est celui qui a dit « la ilaha illa Allah » sincèrement, du fond du cœur. »'), ref: t('Bukhari 99 (Abu Hurayra)', 'البخاري ٩٩ (أبو هريرة)', 'Boukhari 99 (Abou Hourayra)') } }
            ]
        },
        {
            id: 'meaning', icon: 'lightbulb', title: t('La ilaha illa Allah: its meaning', 'معنى لا إله إلا الله', 'La ilaha illa Allah : son sens'),
            blocks: [
                { p: t('It means: nothing is worthy of worship in truth except Allah. Every act of worship — prayer, duʿa, vows, sacrifice, reliance, fear and hope — is for Him alone.',
                    'معناها: لا معبود بحق إلا الله، فكل عبادة — من صلاة ودعاء ونذر وذبح وتوكل وخوف ورجاء — له وحده.',
                    'Elle signifie : rien n’est digne d’adoration en vérité sauf Allah. Tout acte d’adoration — prière, invocation, vœu, sacrifice, confiance, crainte et espoir — est pour Lui Seul.') },
                { cards: [
                    { icon: 'block', title: t('Negation: «la ilaha»', 'النفي: «لا إله»', 'La négation : « la ilaha »'), text: t('Rejecting the worship of everything other than Allah.', 'نفي العبادة عن كل ما سوى الله.', 'Rejeter l’adoration de tout ce qui est autre qu’Allah.') },
                    { icon: 'check_circle', title: t('Affirmation: «illa Allah»', 'الإثبات: «إلا الله»', 'L’affirmation : « illa Allah »'), text: t('Affirming worship for Allah alone, with no partner.', 'إثبات العبادة لله وحده لا شريك له.', 'Affirmer l’adoration pour Allah Seul, sans associé.') }
                ] },
                { verse: [2, 256] }
            ]
        },
        {
            id: 'conditions', icon: 'checklist', title: t('Its seven conditions', 'شروطها السبعة', 'Ses sept conditions'),
            blocks: [
                { p: t('The scholars gathered from the Quran and the Sunnah seven conditions for the testimony to benefit the one who says it:',
                    'جمع العلماء من الكتاب والسنة سبعة شروط لتنفع الشهادةُ قائلَها:',
                    'Les savants ont réuni, à partir du Coran et de la Sunna, sept conditions pour que l’attestation profite à celui qui la prononce :') },
                { steps: [
                    { title: t('Knowledge', 'العلم', 'La connaissance'), text: t('Of its meaning, what it denies and affirms: “Know that there is no god but Allah” (47:19).', 'بمعناها نفياً وإثباتاً: ﴿فَاعْلَمْ أَنَّهُ لَا إِلَهَ إِلَّا اللَّهُ﴾ (محمد: ١٩).', 'De son sens, ce qu’elle nie et affirme : « Sache qu’il n’y a de dieu qu’Allah » (47:19).') },
                    { title: t('Certainty', 'اليقين', 'La certitude'), text: t('With no doubt: “No servant meets Allah with them, not doubting them, but he enters Paradise” (Muslim 27).', 'بلا شك: «لا يلقى اللهَ بهما عبدٌ غيرَ شاكٍّ فيهما إلا دخل الجنة» (مسلم ٢٧).', 'Sans doute : « Aucun serviteur ne rencontre Allah avec elles, sans en douter, sans entrer au Paradis » (Mouslim 27).') },
                    { title: t('Acceptance', 'القبول', 'L’acceptation'), text: t('Not rejecting it out of pride, as those of whom it was said: “When it was said to them, “There is no god but Allah”, they were arrogant” (37:35).', 'دون ردّ ولا استكبار: ﴿إِنَّهُمْ كَانُوا إِذَا قِيلَ لَهُمْ لَا إِلَهَ إِلَّا اللَّهُ يَسْتَكْبِرُونَ﴾ (الصافات: ٣٥).', 'Sans la rejeter par orgueil, comme ceux dont il est dit : « Quand on leur disait : « Il n’y a de dieu qu’Allah », ils s’enflaient d’orgueil » (37:35).') },
                    { title: t('Submission', 'الانقياد', 'La soumission'), text: t('Acting on it: “Whoever submits his face to Allah while doing good has grasped the firmest handhold” (31:22).', 'العمل بمقتضاها: ﴿وَمَنْ يُسْلِمْ وَجْهَهُ إِلَى اللَّهِ وَهُوَ مُحْسِنٌ فَقَدِ اسْتَمْسَكَ بِالْعُرْوَةِ الْوُثْقَى﴾ (لقمان: ٢٢).', 'L’appliquer : « Quiconque soumet son visage à Allah, tout en faisant le bien, s’est saisi de l’anse la plus ferme » (31:22).') },
                    { title: t('Truthfulness', 'الصدق', 'La véracité'), text: t('The heart agreeing with the tongue: “No one testifies… truthfully from his heart but Allah forbids him to the Fire” (Bukhari 128).', 'يواطئ القلبُ اللسان: «ما من أحد يشهد أن لا إله إلا الله وأن محمداً رسول الله صدقاً من قلبه إلا حرّمه الله على النار» (البخاري ١٢٨).', 'Que le cœur s’accorde avec la langue : « Nul n’atteste… sincèrement de son cœur sans qu’Allah ne l’interdise au Feu » (Boukhari 128).') },
                    { title: t('Sincerity', 'الإخلاص', 'La sincérité'), text: t('For Allah alone: “They were commanded only to worship Allah, sincere to Him in religion” (98:5); “sincerely from his heart” (Bukhari 99).', 'لله وحده: ﴿وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ﴾ (البينة: ٥)، «خالصاً من قلبه» (البخاري ٩٩).', 'Pour Allah Seul : « Il ne leur a été commandé que d’adorer Allah en Lui vouant un culte sincère » (98:5) ; « sincèrement de son cœur » (Boukhari 99).') },
                    { title: t('Love', 'المحبة', 'L’amour'), text: t('Of it, of what it means and of its people: “Those who believe are stronger in love for Allah” (2:165).', 'لها ولما دلّت عليه ولأهلها: ﴿وَالَّذِينَ آمَنُوا أَشَدُّ حُبًّا لِلَّهِ﴾ (البقرة: ١٦٥).', 'D’elle, de ce qu’elle signifie et de ses gens : « Ceux qui croient sont les plus ardents en l’amour d’Allah » (2:165).') }
                ] }
            ]
        },
        {
            id: 'rasul', icon: 'person', title: t('Muhammad is the Messenger of Allah', 'معنى محمد رسول الله', 'Mouhammad est le Messager d’Allah'),
            blocks: [
                { list: [
                    t('Obeying him in what he commanded: “Whoever obeys the Messenger has obeyed Allah” (4:80).', 'طاعته فيما أمر: ﴿مَنْ يُطِعِ الرَّسُولَ فَقَدْ أَطَاعَ اللَّهَ﴾ (النساء: ٨٠).', 'Lui obéir dans ce qu’il a ordonné : « Quiconque obéit au Messager obéit à Allah » (4:80).'),
                    t('Believing him in what he told.', 'تصديقه فيما أخبر.', 'Le croire dans ce qu’il a annoncé.'),
                    t('Avoiding what he forbade: “Whatever the Messenger gives you, take it, and whatever he forbids you, refrain” (59:7).', 'اجتناب ما نهى عنه وزجر: ﴿وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانْتَهُوا﴾ (الحشر: ٧).', 'S’abstenir de ce qu’il a interdit : « Ce que le Messager vous donne, prenez-le, et ce qu’il vous interdit, abstenez-vous-en » (59:7).'),
                    t('Worshipping Allah only as he taught: “Follow me, Allah will love you” (3:31).', 'ألّا يُعبد الله إلا بما شرع: ﴿قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ﴾ (آل عمران: ٣١).', 'N’adorer Allah que comme il l’a enseigné : « Suivez-moi, Allah vous aimera » (3:31).')
                ] },
                { links: [
                    { href: '/as-sira-an-nabawiyya/', icon: 'history', label: t('The Seerah', 'السيرة النبوية', 'La Sîra') },
                    { href: '/arkan-al-islam-al-khamsa/', icon: 'view_week', label: t('The five pillars', 'أركان الإسلام', 'Les cinq piliers') },
                    { href: '/al-muslim-al-jadid/', icon: 'emoji_people', label: t('New Muslims', 'المسلم الجديد', 'Nouveaux musulmans') }
                ] }
            ]
        }
    ]
};

makeGuideApp('shahada', DOC, { ar: 'الشهادتان', en: 'The two testimonies', fr: 'Les deux attestations' }, { saveProgress });
