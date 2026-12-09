import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Truthfulness and cheating in dealings (الصدق والغش): hiding a defect, false oaths, bidding up a price, cheating
// in the forms it takes today, and setting it right. Opens with a short, anonymous story. Hadith numbers checked
// in /api/hadith.
const H = (text, ref) => ({ hadith: { text, ref } });

const DOC = {
    lead: t('A man sold his car, which leaked oil. A driver later asked him: “Did you tell the buyer?” He had not. The driver said quietly: “That is cheating — tell him the truth.” A sale is blessed by honesty and stripped of blessing by a hidden defect.',
        'باع رجل سيارته وفيها تسريب زيت، فسأله سائق بعد ذلك: «هل أخبرت المشتري؟» قال: لا، فقال له بهدوء: «هذا غش، فأخبره بالحقيقة». فالبيع يُبارك بالصدق، وتُمحق بركته بكتمان العيب.',
        'Un homme vendit sa voiture, qui perdait de l’huile. Un chauffeur lui demanda plus tard : « L’as-tu dit à l’acheteur ? » Il ne l’avait pas fait. Le chauffeur dit doucement : « C’est de la tromperie — dis-lui la vérité. » Une vente est bénie par l’honnêteté et privée de bénédiction par un défaut caché.'),
    sections: [
        {
            id: 'texts', icon: 'menu_book', title: t('The texts', 'النصوص', 'Les textes'),
            blocks: [
                H(t('He ﷺ passed a pile of grain, put his hand into it and his fingers felt wet. “What is this, O seller of grain?” He said: “The rain struck it.” He said: “Why not put it on top, so people can see it? Whoever cheats is not of me.”', 'مرّ ﷺ على صُبرة طعام فأدخل يده فيها، فنالت أصابعه بللاً، فقال: «مَا هَذَا يَا صَاحِبَ الطَّعَامِ؟» قال: أصابته السماء يا رسول الله، قال: «أَفَلَا جَعَلْتَهُ فَوْقَ الطَّعَامِ كَيْ يَرَاهُ النَّاسُ؟ مَنْ غَشَّ فَلَيْسَ مِنِّي».', 'Il ﷺ passa près d’un tas de grain, y plongea la main et ses doigts furent mouillés. « Qu’est-ce que cela, ô vendeur ? » Il dit : « La pluie l’a atteint. » Il dit : « Pourquoi ne l’as-tu pas mis dessus, pour que les gens le voient ? Celui qui trompe n’est pas des miens. »'), t('Muslim 102 (Abu Hurayra)', 'مسلم ١٠٢ (أبو هريرة)', 'Mouslim 102 (Abou Hourayra)')),
                H(t('“The buyer and seller have the choice until they part. If they are truthful and make things clear, their sale is blessed; if they hide and lie, the blessing of their sale is wiped out.”', '«الْبَيِّعَانِ بِالْخِيَارِ مَا لَمْ يَتَفَرَّقَا، فَإِنْ صَدَقَا وَبَيَّنَا بُورِكَ لَهُمَا فِي بَيْعِهِمَا، وَإِنْ كَتَمَا وَكَذَبَا مُحِقَتْ بَرَكَةُ بَيْعِهِمَا».', '« L’acheteur et le vendeur ont le choix tant qu’ils ne se sont pas séparés. S’ils sont véridiques et clairs, leur vente est bénie ; s’ils cachent et mentent, la bénédiction de leur vente est effacée. »'), t('Bukhari 2079, Muslim 1532 (Hakim ibn Hizam)', 'البخاري ٢٠٧٩، مسلم ١٥٣٢ (حكيم بن حزام)', 'Boukhari 2079, Mouslim 1532 (Hakim ibn Hizam)')),
                H(t('“A Muslim is the brother of a Muslim: it is not lawful for a Muslim to sell his brother something with a defect without making it clear to him.”', '«الْمُسْلِمُ أَخُو الْمُسْلِمِ، وَلَا يَحِلُّ لِمُسْلِمٍ بَاعَ مِنْ أَخِيهِ بَيْعًا فِيهِ عَيْبٌ إِلَّا بَيَّنَهُ لَهُ».', '« Le musulman est le frère du musulman : il n’est pas permis à un musulman de vendre à son frère une chose défectueuse sans le lui préciser. »'), t('Ibn Majah 2246 (ʿUqba ibn ʿAmir)', 'ابن ماجه ٢٢٤٦ (عقبة بن عامر)', 'Ibn Maja 2246 (ʿOuqba ibn ʿAmir)')),
                { verse: [83, 1, 3] }
            ]
        },
        {
            id: 'forms', icon: 'report', title: t('Cheating today', 'صور الغش اليوم', 'La tromperie aujourd’hui'),
            blocks: [
                { list: [
                    t('Selling a car, a phone or a house with a hidden defect — a leak, an accident, damp — or turning back the mileage.', 'بيع سيارة أو هاتف أو بيت فيه عيب مخفي — تسريب أو حادث أو رطوبة — أو التلاعب بعدّاد المسافات.', 'Vendre une voiture, un téléphone ou une maison avec un défaut caché — une fuite, un accident, de l’humidité — ou trafiquer le compteur.'),
                    t('Photos and descriptions online that hide the flaws, fake reviews, and the old price crossed out to look like a discount.', 'الصور والأوصاف على الإنترنت التي تخفي العيوب، والتقييمات المزيفة، والسعر القديم المشطوب ليبدو تخفيضاً.', 'Photos et descriptions en ligne qui cachent les défauts, faux avis, et l’ancien prix barré pour faire croire à une remise.'),
                    t('False oaths to sell: “The oath makes goods sell but wipes out the blessing” (Bukhari 2087); the one who sells his goods with a false oath is among the three Allah will not look at on the Day of Resurrection (Muslim 106).', 'الحلف الكاذب لترويج السلعة: «الْحَلِفُ مُنَفِّقَةٌ لِلسِّلْعَةِ، مُمْحِقَةٌ لِلْبَرَكَةِ» (البخاري ٢٠٨٧)، والمنفق سلعته بالحلف الكاذب من الثلاثة الذين لا ينظر الله إليهم يوم القيامة (مسلم ١٠٦).', 'Les faux serments pour vendre : « Le serment fait vendre la marchandise mais efface la bénédiction » (Boukhari 2087) ; celui qui écoule sa marchandise par un faux serment est parmi les trois qu’Allah ne regardera pas au Jour de la Résurrection (Mouslim 106).'),
                    t('Bidding up a price you do not mean to pay, to fool the buyer: “Do not bid against one another to raise prices” (Bukhari 2140).', 'المزايدة في السعر لمن لا يريد الشراء ليخدع المشتري: «وَلَا تَنَاجَشُوا» (البخاري ٢١٤٠).', 'Faire monter un prix sans vouloir acheter, pour tromper l’acheteur : « Ne surenchérissez pas les uns contre les autres » (Boukhari 2140).'),
                    t('Cheating in exams, a CV, a certificate, a report or a timesheet: “whoever cheats is not of me” is general.', 'الغش في الامتحان أو السيرة الذاتية أو الشهادة أو التقرير أو ساعات العمل، فـ«مَنْ غَشَّ فَلَيْسَ مِنِّي» عام.', 'Tricher à un examen, dans un CV, un diplôme, un rapport ou une feuille d’heures : « celui qui trompe n’est pas des miens » est général.')] }
            ]
        },
        {
            id: 'truth', icon: 'verified', title: t('Truthfulness pays', 'الصدق يربح', 'La vérité est payante'),
            blocks: [
                H(t('“Truthfulness leads to righteousness, and righteousness leads to Paradise… Lying leads to wickedness, and wickedness leads to the Fire.”', '«إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ… وَإِنَّ الْكَذِبَ يَهْدِي إِلَى الْفُجُورِ، وَإِنَّ الْفُجُورَ يَهْدِي إِلَى النَّارِ».', '« La véracité mène à la piété, et la piété mène au Paradis… Le mensonge mène à la perversion, et la perversion mène au Feu. »'), t('Bukhari 6094, Muslim 2607 (Ibn Masʿud)', 'البخاري ٦٠٩٤، مسلم ٢٦٠٧ (ابن مسعود)', 'Boukhari 6094, Mouslim 2607 (Ibn Masʿoud)')),
                { p: t('Telling a buyer about a defect may lower the price a little; hiding it takes the blessing out of the whole price, and leaves a debt to settle before the Day when there is no dinar and no dirham. An honest seller is trusted, recommended and sought out.', 'إخبار المشتري بالعيب قد ينقص الثمن قليلاً، وكتمانه يمحق بركة الثمن كله، ويُبقي حقاً يُقضى يوم لا دينار ولا درهم. والبائع الصادق يُؤتمن ويُدلّ عليه ويُقصد.', 'Signaler un défaut à l’acheteur peut baisser un peu le prix ; le cacher ôte la bénédiction du prix entier, et laisse une dette à régler avant le Jour où il n’y aura ni dinar ni dirham. Un vendeur honnête inspire confiance, est recommandé et recherché.') }
            ]
        },
        {
            id: 'fix', icon: 'restart_alt', title: t('If you hid a defect', 'إن كتمت عيباً', 'Si vous avez caché un défaut'),
            blocks: [
                { steps: [
                    { title: t('Tell the buyer now', 'أخبر المشتري الآن', 'Prévenez l’acheteur maintenant'), text: t('It is not too late: call, write, or go to see him.', 'لم يفت الأوان: اتصل أو اكتب أو اذهب إليه.', 'Il n’est pas trop tard : appelez, écrivez, ou allez le voir.') },
                    { title: t('Offer to set it right', 'اعرض الإصلاح', 'Proposez de réparer'), text: t('He has the right to return it for his money, or to keep it and be paid the difference the defect makes; or pay the repair — whatever you agree on.', 'له حق الرد واسترداد الثمن، أو الإمساك مع أخذ فرق العيب، أو أن تتحمل الإصلاح، بحسب ما تتفقان عليه.', 'Il a le droit de rendre l’objet contre son argent, ou de le garder en recevant la différence due au défaut ; ou vous payez la réparation — selon votre accord.') },
                    { title: t('Repent', 'تُب', 'Repentez-vous'), text: t('Regret, resolve not to return, and ask Allah’s forgiveness; then sell the next time as you would like to be sold to.', 'اندم واعزم ألا تعود واستغفر الله، ثم بِع في المرة القادمة كما تحب أن يُباع لك.', 'Regrettez, décidez de ne pas recommencer et demandez pardon à Allah ; puis vendez la prochaine fois comme vous aimeriez qu’on vous vende.') }] },
                { links: [{ href: '/az-zulm/', icon: 'pan_tool', label: t('Injustice', 'الظلم', 'L’injustice') }, { href: '/al-muharramat/', icon: 'block', label: t('The forbidden', 'المحرّمات', 'Les interdits') }, { href: '/hifz-al-lisan/', icon: 'voice_over_off', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') }] }
            ]
        }
    ]
};

makeGuideApp('sidq', DOC, { ar: 'الصدق والغش في المعاملات', en: 'Honesty and cheating in dealings', fr: 'Honnêteté et tromperie dans les transactions' }, { saveProgress });
