import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Women Companions: Fatima, then women of faith, of courage and of knowledge, each with what is known of her
// from authentic reports. The Mothers of the Believers have their own app (/ummahat-al-muminin/).
// Hadith numbers checked in /api/hadith.
const W = (en, ar, fr, ten, tar, tfr) => ({ title: t(en, ar, fr), text: t(ten, tar, tfr) });

const DOC = {
    lead: t('They believed when it was dangerous, emigrated, fought, nursed the wounded, taught and transmitted the religion. The women Companions are models for every Muslim, women and men.',
        'آمنّ حين كان الإيمان خطرًا، وهاجرن، وجاهدن، وداوين الجرحى، وعلّمن ونقلن الدين. الصحابيات قدوة لكل مسلم، رجالًا ونساءً.',
        'Elles crurent quand c’était dangereux, émigrèrent, combattirent, soignèrent les blessés, enseignèrent et transmirent la religion. Les femmes Compagnons sont des modèles pour tout musulman, femmes et hommes.'),
    sections: [
        {
            id: 'fatima', icon: 'favorite', title: t('Fatima al-Zahraʾ', 'فاطمة الزهراء', 'Fatima az-Zahraʾ'),
            blocks: [
                { p: t('His youngest daughter, wife of ʿAli and mother of al-Hasan and al-Husayn. “Fatima is a part of me: whoever angers her angers me” (Bukhari 3767). He told her she would be “the leader of the women of Paradise”, and the first of his family to join him (Bukhari 3624). She died six months after him.', 'أصغر بناته، زوج علي وأم الحسن والحسين. «فَاطِمَةُ بَضْعَةٌ مِنِّي، فَمَنْ أَغْضَبَهَا أَغْضَبَنِي» (البخاري ٣٧٦٧). وأخبرها أنها «سَيِّدَةُ نِسَاءِ أَهْلِ الْجَنَّةِ»، وأنها أول أهله لحوقًا به (البخاري ٣٦٢٤). توفّيت بعده بستة أشهر.', 'Sa fille cadette, épouse de ʿAli et mère d’al-Hasan et al-Housayn. « Fatima est une partie de moi : qui la met en colère me met en colère » (Boukhari 3767). Il lui dit qu’elle serait « la dame des femmes du Paradis » et la première de sa famille à le rejoindre (Boukhari 3624). Elle mourut six mois après lui.') }
            ]
        },
        {
            id: 'faith', icon: 'shield', title: t('Faith and courage', 'إيمان وشجاعة', 'Foi et courage'),
            blocks: [
                { steps: [
                    W('Sumayya bint Khayyat', 'سمية بنت خياط', 'Soumayya bint Khayyat', 'Mother of ʿAmmar, tortured in Makka with her family; she refused to give up her faith and was the first martyr of Islam.', 'أم عمار، عُذّبت في مكة مع أسرتها، فأبت أن تترك دينها، فكانت أول شهيدة في الإسلام.', 'Mère de ʿAmmar, torturée à La Mecque avec sa famille ; elle refusa de renier sa foi et fut la première martyre de l’islam.'),
                    W('Asmaʾ bint Abi Bakr', 'أسماء بنت أبي بكر', 'Asmaʾ bint Abi Bakr', 'During the Hijra she tore her waistband in two to tie the provisions, and was called “she of the two waistbands” (Bukhari 2979).', 'في الهجرة شقّت نطاقها نصفين لتربط به السفرة، فسُمّيت «ذات النطاقين» (البخاري ٢٩٧٩).', 'Lors de l’Hégire, elle déchira sa ceinture en deux pour attacher les provisions, et fut appelée « celle aux deux ceintures » (Boukhari 2979).'),
                    W('Umm Sulaym', 'أم سليم', 'Oumm Soulaym', 'When her little son died while her husband Abu Talha was away, she met him calmly and then told him gently; the Prophet ﷺ prayed for blessing on their night (Muslim 2144).', 'مات ابنها وزوجها أبو طلحة غائب، فلقيته بالسكينة ثم أخبرته برفق، فدعا النبي ﷺ لهما بالبركة في ليلتهما (مسلم ٢١٤٤).', 'Quand son petit garçon mourut en l’absence de son mari Abou Talha, elle l’accueillit avec calme puis le lui annonça doucement ; le Prophète ﷺ invoqua la bénédiction sur leur nuit (Mouslim 2144).'),
                    W('Umm Haram bint Milhan', 'أم حرام بنت ملحان', 'Oumm Haram bint Milhan', 'He told her she would be among those who ride the sea in Allah’s cause; she sailed years later and died on the way (Bukhari 2788).', 'أخبرها أنها من الذين يركبون البحر غزاةً في سبيل الله، فركبته بعد سنين وماتت في الطريق (البخاري ٢٧٨٨).', 'Il lui dit qu’elle serait de ceux qui prennent la mer pour la cause d’Allah ; elle embarqua des années plus tard et mourut en route (Boukhari 2788).'),
                    W('Nusayba bint Kaʿb, Umm ʿUmara', 'نسيبة بنت كعب، أم عمارة', 'Nousayba bint Kaʿb, Oumm ʿOumara', 'At Uhud, when the army broke, she stood defending the Prophet ﷺ and was wounded many times.', 'يوم أحد، لما انكشف الناس، ثبتت تذبّ عن النبي ﷺ حتى أُثخنت بالجراح.', 'À Ouhoud, quand l’armée se dispersa, elle resta à défendre le Prophète ﷺ et fut blessée maintes fois.')
                ] }
            ]
        },
        {
            id: 'knowledge', icon: 'school', title: t('Knowledge and service', 'علم وخدمة', 'Savoir et service'),
            blocks: [
                { steps: [
                    W('al-Shifaʾ bint ʿAbdillah', 'الشفاء بنت عبد الله', 'ash-Chifaʾ bint ʿAbdillah', 'She knew how to write and taught it; the Prophet ﷺ asked her to teach Hafsa (Abu Dawud 3887, graded sahih).', 'كانت تكتب وتعلّم الكتابة، وطلب منها النبي ﷺ أن تعلّم حفصة (أبو داود ٣٨٨٧، وصححه).', 'Elle savait écrire et l’enseignait ; le Prophète ﷺ lui demanda de l’apprendre à Hafsa (Abou Daoud 3887, jugé authentique).'),
                    W('Rufayda al-Aslamiyya', 'رفيدة الأسلمية', 'Roufayda al-Aslamiyya', 'She set up a tent by the mosque in Madina to treat the wounded, the first field hospital in Islam.', 'نصبت خيمة قرب المسجد بالمدينة تداوي فيها الجرحى، فكانت أول مستشفى ميداني في الإسلام.', 'Elle dressa une tente près de la mosquée de Médine pour soigner les blessés, le premier hôpital de campagne de l’islam.'),
                    W('Umm Ayman', 'أم أيمن', 'Oumm Ayman', 'She cared for the Prophet ﷺ as a child after his mother died, and he honoured her as a mother all his life.', 'حضنت النبي ﷺ صغيرًا بعد وفاة أمه، وظلّ يكرمها إكرام الأم طوال حياته.', 'Elle s’occupa du Prophète ﷺ enfant après la mort de sa mère, et il l’honora comme une mère toute sa vie.')
                ] },
                { links: [
                    { href: '/ummahat-al-muminin/', icon: 'diversity_2', label: t('The Mothers of the Believers', 'أمهات المؤمنين', 'Les Mères des croyants') },
                    { href: '/an-nisa-fil-quran/', icon: 'woman', label: t('Women in the Quran', 'النساء في القرآن', 'Les femmes dans le Coran') }
                ] }
            ]
        }
    ]
};

makeGuideApp('sahabiyat', DOC, { ar: 'الصحابيات', en: 'The women Companions', fr: 'Les femmes Compagnons' }, { saveProgress });
