import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The day of Ashura (10 Muharram): why it is fasted, its reward, the ninth with it, the story of Musa, and what
// is not established. Split from the Muharram page. Hadith numbers checked in /api/hadith; Muslim by ʿAbd
// al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Ashura, the 10th of Muharram, is the day Allah saved Musa and the Children of Israel from Pharaoh. The Prophet ﷺ fasted it and told us to fast it: one day that expiates a year.',
        'عاشوراء، العاشر من محرم، يوم نجّى الله فيه موسى وبني إسرائيل من فرعون. صامه النبي ﷺ وأمر بصيامه: يوم واحد يكفّر سنة.',
        'ʿAchoura, le 10 de Mouharram, est le jour où Allah sauva Moussa et les fils d’Israël de Pharaon. Le Prophète ﷺ l’a jeûné et nous a dit de le jeûner : un jour qui expie une année.'),
    sections: [
        {
            id: 'fast', icon: 'sailing', title: t('Fasting Ashura', 'صيام عاشوراء', 'Le jeûne de ʿAchoura'),
            blocks: [
                H('He ﷺ came to Medina and found the Jews fasting the day of Ashura. They said: “It is a good day, on which Allah saved the Children of Israel from their enemy, and Musa fasted it.” He said: “I am closer to Musa than you,” and he fasted it and told others to fast it.',
                    'قدم ﷺ المدينة فرأى اليهود تصوم يوم عاشوراء، فقالوا: هذا يوم صالح، نجّى الله فيه بني إسرائيل من عدوهم، فصامه موسى. قال: «فَأَنَا أَحَقُّ بِمُوسَى مِنْكُمْ»، فصامه وأمر بصيامه.',
                    'Il ﷺ arriva à Médine et trouva les juifs jeûnant le jour de ʿAchoura. Ils dirent : « C’est un jour bon, où Allah a sauvé les fils d’Israël de leur ennemi, et Moussa l’a jeûné. » Il dit : « J’ai plus de droit sur Moussa que vous », et il le jeûna et ordonna de le jeûner.',
                    t('Bukhari 2004', 'البخاري ٢٠٠٤', 'Boukhari 2004')),
                H('“Fasting the day of Ashura, I hope from Allah, expiates the year before it.”',
                    '«وَصِيَامُ يَوْمِ عَاشُورَاءَ أَحْتَسِبُ عَلَى اللَّهِ أَنْ يُكَفِّرَ السَّنَةَ الَّتِي قَبْلَهُ».',
                    '« Le jeûne du jour de ʿAchoura, j’espère d’Allah qu’il expie l’année d’avant. »',
                    t('Muslim 1162', 'مسلم ١١٦٢', 'Mouslim 1162')),
                H('“If I live until next year, I will surely fast the ninth.”',
                    '«لَئِنْ بَقِيتُ إِلَى قَابِلٍ لَأَصُومَنَّ التَّاسِعَ».',
                    '« Si je vis jusqu’à l’an prochain, je jeûnerai certes le neuvième. »',
                    t('Muslim 1134', 'مسلم ١١٣٤', 'Mouslim 1134')),
                { p: t('Ibn ʿAbbas never saw him keener to fast a day for its merit than this day, Ashura, and this month, Ramadan (Bukhari 2006).', 'وقال ابن عباس: ما رأيت النبي ﷺ يتحرّى صيام يوم فضّله على غيره إلا هذا اليوم يوم عاشوراء، وهذا الشهر يعني رمضان (البخاري ٢٠٠٦).', 'Ibn ʿAbbas ne l’a jamais vu plus soucieux de jeûner un jour pour son mérite que ce jour, ʿAchoura, et ce mois, le Ramadan (Boukhari 2006).') },
                { steps: [
                    { title: t('The best', 'الأكمل', 'Le mieux'), text: t('The 9th and the 10th.', 'التاسع والعاشر.', 'Le 9 et le 10.') },
                    { title: t('Also good', 'وحسن أيضًا', 'Bien aussi'), text: t('The 10th and the 11th, if the 9th was missed.', 'العاشر والحادي عشر، لمن فاته التاسع.', 'Le 10 et le 11, si le 9 a été manqué.') },
                    { title: t('At the least', 'وأقلّه', 'Au moins'), text: t('The 10th alone: its reward is not lost.', 'العاشر وحده، ولا يضيع أجره.', 'Le 10 seul : sa récompense n’est pas perdue.') }
                ] }
            ]
        },
        {
            id: 'musa', icon: 'waves', title: t('The day the sea parted', 'يوم انفلق البحر', 'Le jour où la mer s’ouvrit'),
            blocks: [
                { verse: [26, 61, 67] },
                { p: t('When the two hosts saw each other, Musa’s companions said: “We are overtaken!” He said: “No! My Lord is with me; He will guide me.” Thank Allah on this day for every rescue, as Musa did, and trust Him when the sea is in front of you.', 'لما تراءى الجمعان قال أصحاب موسى: إنا لمدركون، قال: كلا إن معي ربي سيهدين. فاشكر الله في هذا اليوم على كل نجاة كما شكر موسى، وثق به حين يكون البحر أمامك.', 'Quand les deux troupes se virent, les compagnons de Moussa dirent : « Nous allons être rattrapés ! » Il dit : « Non ! Mon Seigneur est avec moi ; Il me guidera. » Remercie Allah ce jour-là pour chaque délivrance, comme Moussa, et fais-Lui confiance quand la mer est devant toi.') }
            ]
        },
        {
            id: 'not', icon: 'block', title: t('What is not established', 'ما لم يثبت', 'Ce qui n’est pas établi'),
            blocks: [
                { list: [
                    t('Special prayers or a special duʿa for Ashura night.', 'صلاة مخصوصة أو دعاء مخصوص ليلة عاشوراء.', 'Des prières ou une invocation particulières la nuit de ʿAchoura.'),
                    t('Kohl, bathing, dyeing or cooking special food on Ashura for its reward: the reports about them are not authentic.', 'الاكتحال والاغتسال والخضاب وطبخ أطعمة مخصوصة يوم عاشوراء طلبًا للأجر: أحاديثها لا تصح.', 'Le khôl, le bain, la teinture ou des plats particuliers le jour de ʿAchoura pour la récompense : les récits à leur sujet ne sont pas authentiques.'),
                    t('Making it a day of mourning and self-harm: patience at a calamity is what the Sunnah asks.', 'جعله يوم مأتم ولطم: والسنة الصبر عند المصيبة.', 'En faire un jour de deuil et de coups : la Sunna demande la patience dans l’épreuve.')
                ] }
            ]
        },
        {
            id: 'more', icon: 'link', title: t('Around it', 'حوله', 'Autour'),
            blocks: [
                { links: [
                    { href: '/shahr-muharram/', icon: 'shield_moon', label: t('The month of Muharram', 'شهر محرم', 'Le mois de Mouharram') },
                    { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('Voluntary fasting', 'صيام التطوع', 'Le jeûne surérogatoire') },
                    { href: '/as-sabr-war-rida/', icon: 'self_improvement', label: t('Patience', 'الصبر والرضا', 'La patience') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ashura', DOC, { ar: 'يوم عاشوراء', en: 'The day of Ashura', fr: 'Le jour de ʿAchoura' }, { saveProgress });
