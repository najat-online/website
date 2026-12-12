import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The signs of the Hour: its nearness, the minor signs (many already seen), the ten major signs, and what to do
// with this knowledge. Isa and the Dajjal have their own app. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('No one knows when the Hour will come, but its signs were told to us: some have passed, some we see, and some are still to come. They are told to wake us, not to busy us with dates.',
        'لا يعلم أحد متى تقوم الساعة، لكن أُخبرنا بعلاماتها: منها ما مضى، ومنها ما نراه، ومنها ما لم يأت بعد. وذُكرت لتوقظنا، لا لنشتغل بالتواريخ.',
        'Nul ne sait quand viendra l’Heure, mais ses signes nous ont été dits : certains sont passés, d’autres se voient, d’autres restent à venir. Ils sont dits pour nous éveiller, non pour nous occuper de dates.'),
    sections: [
        {
            id: 'near', icon: 'schedule', title: t('It is near', 'اقتربت الساعة', 'Elle est proche'),
            blocks: [
                { verse: [47, 18, 18] },
                H('“I was sent, and the Hour, like these two,” and he joined his index and middle fingers.',
                    '«بُعِثْتُ أَنَا وَالسَّاعَةَ كَهَاتَيْنِ»، ويقرن بين السبابة والوسطى.',
                    '« J’ai été envoyé, et l’Heure, comme ces deux-ci », et il joignit l’index et le majeur.',
                    t('Bukhari 6504', 'البخاري ٦٥٠٤', 'Boukhari 6504'))
            ]
        },
        {
            id: 'minor', icon: 'visibility', title: t('The minor signs', 'العلامات الصغرى', 'Les signes mineurs'),
            blocks: [
                H('Jibril asked: “Tell me of its signs.” He said: “That the slave woman gives birth to her mistress, and that you see the barefoot, naked, destitute shepherds competing in tall buildings.”',
                    'قال جبريل: فأخبرني عن أماراتها. قال: «أَنْ تَلِدَ الْأَمَةُ رَبَّتَهَا، وَأَنْ تَرَى الْحُفَاةَ الْعُرَاةَ الْعَالَةَ رِعَاءَ الشَّاءِ يَتَطَاوَلُونَ فِي الْبُنْيَانِ».',
                    'Jibril demanda : « Parle-moi de ses signes. » Il dit : « Que l’esclave donne naissance à sa maîtresse, et que tu voies les bergers va-nu-pieds, dénudés et démunis rivaliser dans la hauteur des bâtiments. »',
                    t('Muslim 8', 'مسلم ٨', 'Mouslim 8')),
                { list: [
                    t('Knowledge decreases, ignorance, zina and wine spread (Bukhari 81).', 'يقلّ العلم، ويظهر الجهل والزنا وشرب الخمر (البخاري ٨١).', 'La science diminue, l’ignorance, la fornication et le vin se répandent (Boukhari 81).'),
                    t('“When trust is lost, wait for the Hour”: when authority is given to those not fit for it (Bukhari 59).', '«إِذَا ضُيِّعَتِ الْأَمَانَةُ فَانْتَظِرِ السَّاعَةَ»، إذا وُسّد الأمر إلى غير أهله (البخاري ٥٩).', '« Quand la confiance est perdue, attends l’Heure » : quand l’autorité est confiée à qui n’en est pas digne (Boukhari 59).'),
                    t('Time draws close, earthquakes and killing increase (Bukhari 1036).', 'يتقارب الزمان، وتكثر الزلازل والهرج وهو القتل (البخاري ١٠٣٦).', 'Le temps se resserre, les séismes et les tueries se multiplient (Boukhari 1036).'),
                    t('The sending of the Prophet ﷺ himself was the first of them.', 'وبعثة النبي ﷺ نفسها أولها.', 'L’envoi du Prophète ﷺ lui-même en fut le premier.')
                ] }
            ]
        },
        {
            id: 'major', icon: 'warning', title: t('The ten major signs', 'العلامات الكبرى العشر', 'Les dix signes majeurs'),
            blocks: [
                { p: t('“The Hour will not come until you see ten signs before it” (Muslim 2901):', '«إِنَّهَا لَنْ تَقُومَ حَتَّى تَرَوْنَ قَبْلَهَا عَشْرَ آيَاتٍ» (مسلم ٢٩٠١):', '« L’Heure ne viendra pas avant que vous ne voyiez dix signes » (Mouslim 2901) :') },
                { steps: [
                    { title: t('The Smoke', 'الدخان', 'La Fumée'), text: t('(44:10–11)', '(الدخان: ١٠–١١)', '(44:10–11)') },
                    { title: t('The Dajjal', 'الدجال', 'Le Dajjal'), text: t('The greatest trial since Adam was created.', 'أعظم فتنة منذ خلق آدم.', 'La plus grande épreuve depuis la création d’Adam.') },
                    { title: t('The Beast', 'الدابة', 'La Bête'), text: t('It speaks to people (27:82).', 'تكلّم الناس (النمل: ٨٢).', 'Elle parle aux gens (27:82).') },
                    { title: t('The sun rising from the west', 'طلوع الشمس من مغربها', 'Le soleil se levant à l’ouest'), text: t('Then faith no longer benefits one who did not believe before (Bukhari 4635).', 'وحينئذ لا ينفع نفسًا إيمانها لم تكن آمنت من قبل (البخاري ٤٦٣٥).', 'Alors la foi ne profite plus à qui n’avait pas cru auparavant (Boukhari 4635).') },
                    { title: t('The descent of ʿIsa son of Maryam', 'نزول عيسى ابن مريم', 'La descente de ʿIssa fils de Maryam'), text: t('He kills the Dajjal and rules by justice.', 'يقتل الدجال ويحكم بالعدل.', 'Il tue le Dajjal et gouverne avec justice.') },
                    { title: t('Yajuj and Majuj', 'يأجوج ومأجوج', 'Yajouj et Majouj'), text: t('(21:96)', '(الأنبياء: ٩٦)', '(21:96)') },
                    { title: t('Three landslides', 'ثلاثة خسوف', 'Trois effondrements'), text: t('In the east, in the west and in the Arabian Peninsula.', 'خسف بالمشرق، وخسف بالمغرب، وخسف بجزيرة العرب.', 'À l’est, à l’ouest et dans la péninsule Arabique.') },
                    { title: t('A fire from Yemen', 'نار تخرج من اليمن', 'Un feu venant du Yémen'), text: t('It drives people to their gathering place: the last of them.', 'تطرد الناس إلى محشرهم، وهي آخرها.', 'Il pousse les gens vers leur lieu de rassemblement : c’est le dernier.') }
                ] },
                { links: [{ href: '/nuzul-isa-wa-qatl-ad-dajjal/', icon: 'flight_land', label: t('ʿIsa and the Dajjal', 'نزول عيسى وقتل الدجال', 'ʿIssa et le Dajjal') }] }
            ]
        },
        {
            id: 'what', icon: 'directions_run', title: t('What to do with it', 'ماذا نفعل؟', 'Qu’en faire ?'),
            blocks: [
                { list: [
                    t('Prepare for your own hour: death is the Hour of each of us.', 'استعدّ لساعتك أنت: فالموت قيامة كل إنسان.', 'Prépare-toi à ta propre heure : la mort est l’Heure de chacun.'),
                    t('Hurry to good deeds before trials come “like pieces of a dark night” (Muslim 118).', 'بادر بالأعمال قبل فتن «كَقِطَعِ اللَّيْلِ الْمُظْلِمِ» (مسلم ١١٨).', 'Hâte-toi aux bonnes œuvres avant des épreuves « comme des pans de nuit obscure » (Mouslim 118).'),
                    t('Do not apply the signs to people and dates by guesswork, and do not follow those who claim to know its time.', 'لا تُنزل العلامات على الأشخاص والتواريخ بالظن، ولا تتبع من يدّعي معرفة وقتها.', 'N’applique pas les signes aux personnes et aux dates par conjecture, et ne suis pas ceux qui prétendent en connaître le moment.'),
                    t('Seek refuge from the trial of the Dajjal in every prayer (Muslim 588).', 'استعذ من فتنة الدجال في كل صلاة (مسلم ٥٨٨).', 'Cherche refuge contre l’épreuve du Dajjal à chaque prière (Mouslim 588).')
                ] },
                { links: [{ href: '/yawm-al-qiyama/', icon: 'gavel', label: t('The Day of Resurrection', 'يوم القيامة', 'Le Jour de la Résurrection') }] }
            ]
        }
    ]
};

makeGuideApp('ashrat', DOC, { ar: 'علامات الساعة', en: 'The signs of the Hour', fr: 'Les signes de l’Heure' }, { saveProgress });
