import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon } from '../lib/ui.js';
import { saveProgress } from '../lib/store.js';
import { t } from '../lib/guide.js';
import { calcStyles } from '../lib/calc.js';
import { linkVerses, loadSurahs, verseStyles } from '../lib/verse-links.js';
import { linkHadith, hadithStyles } from '../lib/hadith-links.js';
import { DAY, utcDay, hijri, monthStart, fromHijri } from '../lib/hijri.js';
import '../lib/verse-modal.js';

// Missed fasts: whether you owe make-up days, fidya (feeding a poor person per day) or kaffara
// (60 days in a row, or feeding 60 poor), by reason. Illness and travel, the common cases, get their own
// rules, the days left before the next Ramadan (Eid days taken out) and a pace to finish in time; travel
// also a distance check. 2:184–185; Bukhari 1936, 1943, 1946, 1950, 1952, 4505; Muslim 335, 1116.
// The inputs are kept on this device ("bb.fidya": { days, done, reason, meal, meals, km }).
const REASONS = {
    sick: t('Illness I will recover from', 'مرض يُرجى برؤه', 'Maladie dont je guérirai'),
    travel: t('Travel', 'السفر', 'Le voyage'),
    period: t('Period or postpartum bleeding', 'الحيض أو النفاس', 'Règles ou lochies'),
    pregnant: t('Pregnancy or breastfeeding', 'الحمل أو الرضاع', 'Grossesse ou allaitement'),
    old: t('Old age, or illness with no hope of recovery', 'كبر السن أو مرض لا يُرجى برؤه', 'Grand âge, ou maladie sans espoir de guérison'),
    delayed: t('Make-up fasts delayed past the next Ramadan', 'تأخير القضاء حتى دخل رمضان التالي', 'Rattrapage repoussé après le Ramadan suivant'),
    broke: t('Broke a Ramadan fast on purpose', 'أفطرت في رمضان عمداً', 'Rupture volontaire d’un jeûne de Ramadan')
};
// The reasons whose days are made up before the next Ramadan, with no payment.
const MAKEUP_ONLY = new Set(['sick', 'travel', 'period']);
const KEY = 'bb.fidya';
const TRAVEL_KM = 80;

const S = {
    days: t('Number of fasts missed', 'عدد الأيام', 'Nombre de jeûnes manqués'),
    done: t('Already made up', 'قضيت منها', 'Déjà rattrapés'),
    reason: t('Why?', 'السبب', 'Pourquoi ?'),
    meal: t('Cost of one meal', 'ثمن وجبة واحدة', 'Prix d’un repas'),
    per: t('Fidya per day', 'الفدية عن اليوم', 'Fidya par jour'),
    one: t('1 meal — one mudd (Maliki, Shafiʿi, Hanbali)', 'وجبة — مُدّ (المالكية والشافعية والحنابلة)', '1 repas — un mudd (malikites, chafiʿites, hanbalites)'),
    two: t('2 meals — half a saʿ (Hanafi)', 'وجبتان — نصف صاع (الحنفية)', '2 repas — un demi-saʿ (hanafites)'),
    km: t('Length of the journey (km)', 'مسافة السفر (كم)', 'Longueur du trajet (km)'),
    makeup: t('Days to make up', 'أيام القضاء', 'Jours à rattraper'),
    left: t('Still to make up', 'المتبقي', 'Reste à rattraper'),
    fidya: t('Fidya to give', 'الفدية', 'Fidya à donner'),
    kaffara: t('Kaffara', 'الكفارة', 'Kaffara'),
    how: t('How it is counted', 'طريقة الحساب', 'Le calcul'),
    dayW: t('days', 'يوم', 'jours'), mealW: t('meal(s)', 'وجبة', 'repas'), poorW: t('poor', 'مسكين', 'pauvres'),
    none: t('none', 'لا شيء', 'aucune'),
    k60: t('60 days of fasting in a row for each day broken; if you cannot, feed 60 poor people', 'صيام شهرين متتابعين عن كل يوم، فإن لم تستطع فإطعام ستين مسكيناً', '60 jours de jeûne consécutifs par jour rompu ; sinon, nourrir 60 pauvres'),
    deadline: t('Make them up before', 'اقضِها قبل', 'À rattraper avant'),
    ramadanOf: t('Ramadan {y} AH', 'رمضان {y}هـ', 'Ramadan {y} H'),
    avail: t('Days you can fast until then', 'الأيام المتاحة للصيام', 'Jours où vous pouvez jeûner d’ici là'),
    availNote: t('Eid days, when fasting is forbidden, are taken out.', 'بعد استبعاد أيام العيد التي يحرم صومها.', 'Les jours de l’Aïd, où jeûner est interdit, sont retirés.'),
    pace: t('To finish in time', 'لتنتهي في الوقت', 'Pour finir à temps'),
    paceEvery: t('one day every {n} days', 'يومًا كل {n} أيام', 'un jour tous les {n} jours'),
    paceDaily: t('every day, from now', 'كل يوم من الآن', 'chaque jour, dès maintenant'),
    paceWeek: t('or Mondays and Thursdays: {w} weeks — the Sunnah days, with the make-up intention', 'أو الاثنين والخميس: {w} أسابيع — بنية القضاء', 'ou lundis et jeudis : {w} semaines — avec l’intention du rattrapage'),
    late: t('Not enough days are left before Ramadan: fast what you can, then make up the rest after it. Without an excuse for the delay, a fidya per day is added (not Hanafi).', 'لم يبقَ قبل رمضان ما يكفي: صم ما استطعت ثم اقضِ الباقي بعده، وإن كان التأخير بلا عذر أطعمت عن كل يوم (إلا عند الحنفية).', 'Il ne reste pas assez de jours avant Ramadan : jeûnez ce que vous pouvez, puis le reste après. Sans excuse pour le retard, une fidya par jour s’ajoute (sauf hanafites).'),
    allDone: t('All made up. May Allah accept it from you.', 'أتممت القضاء، تقبّل الله منك.', 'Tout est rattrapé. Qu’Allah l’accepte de vous.'),
    afterEid: t('Make-up may begin the day after Eid al-Fitr.', 'يبدأ القضاء من اليوم التالي للعيد.', 'Le rattrapage peut commencer le lendemain de l’Aïd al-Fitr.'),
    isTravel: t('Counts as travel?', 'هل هو سفر يُفطر فيه؟', 'Est-ce un voyage ?'),
    yesTravel: t('Yes: you may break the fast once you have left your town', 'نعم: لك الفطر إذا فارقت عمران بلدك', 'Oui : vous pouvez rompre une fois sorti de votre ville'),
    noTravel: t('Under about 80 km: for most scholars this is not travel, so you fast', 'أقل من نحو ٨٠ كم: ليس سفرًا عند الجمهور فتصوم', 'Moins de 80 km environ : pas un voyage pour la majorité, vous jeûnez'),
    notes: {
        sick: t('Make up the days when you are well (2:185). No fidya. You may break the fast when fasting would harm you, make the illness worse, slow your recovery, or be very hard; a slight ailment does not allow it. If the illness turns lasting with no hope of recovery, feed one poor person per day instead (choose “old age” above).', 'تقضي الأيام إذا شُفيت (البقرة ١٨٥) ولا فدية. ولك الفطر إذا كان الصوم يضرك أو يزيد المرض أو يؤخر البرء أو يشق عليك مشقة شديدة، أما العارض اليسير فلا يبيحه. وإن صار المرض مزمنًا لا يُرجى برؤه أطعمت عن كل يوم مسكينًا (اختر «كبر السن» أعلاه).', 'Rattrapez les jours une fois guéri (2:185). Pas de fidya. Vous pouvez rompre si jeûner vous nuirait, aggraverait la maladie, retarderait la guérison ou serait très pénible ; un léger malaise ne le permet pas. Si la maladie devient durable sans espoir de guérison, nourrissez un pauvre par jour (choisissez « grand âge » ci-dessus).'),
        travel: t('Make up the days after (2:185). No fidya. Fasting or not is your choice (Bukhari 1943); if it is hard, breaking is better (Bukhari 1946). Break once you have left your town, not before; if you settle somewhere for more than four days (Maliki, Shafiʿi, Hanbali; fifteen for the Hanafi), you are resident there and fast.', 'تقضي الأيام بعد ذلك (البقرة ١٨٥) ولا فدية. والصوم والفطر في السفر لك الخيار فيهما (البخاري ١٩٤٣)، فإن شقّ عليك فالفطر أفضل (البخاري ١٩٤٦). وتفطر إذا فارقت بلدك لا قبله، وإن نويت الإقامة أكثر من أربعة أيام (المالكية والشافعية والحنابلة، وخمسة عشر عند الحنفية) فأنت مقيم تصوم.', 'Rattrapez les jours après (2:185). Pas de fidya. Jeûner ou non est votre choix (Boukhari 1943) ; si c’est pénible, rompre est mieux (Boukhari 1946). Rompez une fois sorti de votre ville, pas avant ; si vous vous établissez plus de quatre jours (malikites, chafiʿites, hanbalites ; quinze pour les hanafites), vous êtes résident et jeûnez.'),
        period: t('Make up the days, no fidya. Fasting during them is not allowed, and the fast is made up while the prayer is not (Muslim 335).', 'تقضين الأيام ولا فدية، ولا يصح الصوم فيها، ويُقضى الصوم دون الصلاة (مسلم ٣٣٥).', 'Rattrapez les jours, sans fidya. Jeûner pendant ces jours n’est pas permis, et l’on rattrape le jeûne, non la prière (Mouslim 335).'),
        old: t('You do not make up the days: feed one poor person for each day (2:184).', 'لا قضاء عليك، وتُطعم عن كل يوم مسكيناً (البقرة ١٨٤).', 'Pas de rattrapage : nourrissez un pauvre par jour (2:184).'),
        pregnant: t('Make up the days. Fidya as well if you fasted not for yourself but feared for the child (Shafiʿi, Hanbali), or if breastfeeding (Maliki). Hanafi: make up only.', 'تقضي الأيام. وتزيد الفدية إن أفطرتِ خوفاً على الولد (الشافعية والحنابلة)، أو للمرضع (المالكية). وعند الحنفية القضاء فقط.', 'Rattrapez les jours. La fidya s’ajoute si vous avez rompu par crainte pour l’enfant (chafiʿites, hanbalites), ou en allaitant (malikites). Hanafites : rattrapage seulement.'),
        delayed: t('Make up the days, and add one fidya per day for the delay without excuse (Maliki, Shafiʿi, Hanbali). Hanafi: make up only.', 'تقضي الأيام، وتُطعم عن كل يوم لتأخيره بلا عذر (المالكية والشافعية والحنابلة). وعند الحنفية القضاء فقط.', 'Rattrapez les jours, plus une fidya par jour pour le retard sans excuse (malikites, chafiʿites, hanbalites). Hanafites : rattrapage seulement.'),
        broke: t('Repent, make up each day, and owe kaffara. For intercourse all schools agree; for eating or drinking on purpose, the Maliki and Hanafi schools require it too.', 'تتوب وتقضي كل يوم وعليك الكفارة: بالجماع باتفاق، وبالأكل والشرب عمداً عند المالكية والحنفية.', 'Repentez-vous, rattrapez chaque jour, et la kaffara est due : pour un rapport, de l’avis de toutes les écoles ; pour avoir mangé ou bu exprès, aussi chez les malikites et hanafites.')
    }
};

const GUIDE = {
    sections: [{
        id: 'excuse', icon: 'healing', title: t('Illness and travel', 'المرض والسفر', 'La maladie et le voyage'),
        blocks: [
            { verse: [2, 185] },
            { h: t('The sick', 'المريض', 'Le malade') },
            { list: [
                t('Illness that fasting would worsen, slow to heal, or make very hard: break the fast and make up the days later.', 'مرض يزيده الصوم أو يؤخر شفاءه أو يشق معه مشقة شديدة: يفطر ويقضي.', 'Une maladie que le jeûne aggraverait, retarderait ou rendrait très pénible : rompre et rattraper plus tard.'),
                t('A slight ailment (a light cold, a small headache) that fasting does not affect: fast.', 'العارض اليسير كالزكام الخفيف والصداع اليسير الذي لا يتأثر بالصوم: يصوم.', 'Un léger malaise (petit rhume, léger mal de tête) que le jeûne n’affecte pas : jeûner.'),
                t('If a trusted doctor says fasting will harm you, his word counts.', 'وإذا قرر طبيب ثقة أن الصوم يضرك أخذت بقوله.', 'Si un médecin de confiance dit que le jeûne vous nuira, son avis compte.'),
                t('Illness with no hope of recovery: no make-up; feed one poor person per day (2:184).', 'المرض الذي لا يُرجى برؤه: لا قضاء، ويُطعم عن كل يوم مسكينًا (البقرة ١٨٤).', 'Maladie sans espoir de guérison : pas de rattrapage ; nourrir un pauvre par jour (2:184).'),
                t('Whoever stays ill until death owes nothing. Whoever recovered, could have made the days up and died first: his heir may fast for him (Bukhari 1952), or feed for each day.', 'ومن استمر مرضه حتى مات فلا شيء عليه، ومن شُفي وتمكّن من القضاء ثم مات قبله صام عنه وليّه (البخاري ١٩٥٢) أو أطعم عن كل يوم.', 'Qui reste malade jusqu’à sa mort ne doit rien. Qui a guéri, pouvait rattraper et est mort avant : son proche peut jeûner pour lui (Boukhari 1952), ou nourrir pour chaque jour.')] },
            { h: t('The traveller', 'المسافر', 'Le voyageur') },
            { list: [
                t('A journey of about 80 km or more (four burud) for most scholars; some count whatever people call travel.', 'سفر نحو ٨٠ كم فأكثر (أربعة بُرُد) عند الجمهور، ومن العلماء من جعله ما عدّه الناس سفرًا.', 'Un trajet d’environ 80 km ou plus (quatre burud) pour la majorité ; certains retiennent ce que les gens appellent un voyage.'),
                t('Break once you have left the houses of your town. Whoever begins the day fasting at home and then sets out: the schools differ on breaking that day.', 'تفطر إذا فارقت عمران بلدك، ومن أصبح صائمًا ثم سافر ففي فطره ذلك اليوم خلاف.', 'Rompre une fois sorti des habitations de la ville. Qui commence la journée en jeûnant chez lui puis part : les écoles divergent sur la rupture ce jour-là.'),
                t('Easy travel: you choose; many prefer fasting so as to fast with the people. Hard travel: breaking is better (Bukhari 1946).', 'السفر اليسير: لك الخيار، ويفضّل كثير الصوم ليصوم مع الناس. والسفر الشاق: الفطر أفضل (البخاري ١٩٤٦).', 'Voyage facile : au choix ; beaucoup préfèrent jeûner pour jeûner avec les gens. Voyage pénible : rompre est mieux (Boukhari 1946).'),
                t('Staying more than four days (fifteen for the Hanafi) makes you resident: fast.', 'ونية الإقامة أكثر من أربعة أيام (وخمسة عشر عند الحنفية) تجعلك مقيمًا فتصوم.', 'Rester plus de quatre jours (quinze pour les hanafites) fait de vous un résident : jeûnez.')] },
            { hadith: { text: t('“We travelled with the Messenger of Allah ﷺ in Ramadan: some of us fasted and some did not, and neither blamed the other.”', '«غَزَوْنَا مَعَ رَسُولِ اللَّهِ ﷺ لِسِتَّ عَشْرَةَ مَضَتْ مِنْ رَمَضَانَ، فَمِنَّا مَنْ صَامَ وَمِنَّا مَنْ أَفْطَرَ، فَلَمْ يَعِبِ الصَّائِمُ عَلَى الْمُفْطِرِ وَلَا الْمُفْطِرُ عَلَى الصَّائِمِ».', '« Nous partîmes avec le Messager d’Allah ﷺ en Ramadan : certains jeûnaient, d’autres non, et aucun ne blâmait l’autre. »'), ref: t('Muslim 1116 (Abu Saʿid)', 'مسلم ١١١٦ (أبو سعيد)', 'Mouslim 1116 (Abou Saʿid)') } },
            { hadith: { text: t('He ﷺ saw a crowd shading a man who was fasting on a journey, and said: “It is not righteousness to fast while travelling.”', 'رأى ﷺ زحامًا ورجلًا قد ظُلّل عليه وهو صائم في سفر، فقال: «لَيْسَ مِنَ الْبِرِّ الصَّوْمُ فِي السَّفَرِ».', 'Il ﷺ vit une foule ombrageant un homme qui jeûnait en voyage, et dit : « Ce n’est pas de la piété que de jeûner en voyage. »'), ref: t('Bukhari 1946 (Jabir)', 'البخاري ١٩٤٦ (جابر)', 'Boukhari 1946 (Jabir)') } },
            { h: t('Making the days up', 'قضاء الأيام', 'Rattraper les jours') },
            { list: [
                t('Any time between the day after Eid and the next Ramadan; ʿAʾisha made hers up in Shaʿban (Bukhari 1950). Sooner is better: no one knows what comes.', 'في أي وقت بين اليوم التالي للعيد ورمضان القادم، وكانت عائشة تقضي في شعبان (البخاري ١٩٥٠). والمبادرة أفضل، فلا يدري المرء ما يعرض له.', 'À tout moment entre le lendemain de l’Aïd et le Ramadan suivant ; ʿAïcha rattrapait en Chaʿban (Boukhari 1950). Le plus tôt est le mieux : nul ne sait ce qui arrivera.'),
                t('The days need not be in a row: “a number of other days” (2:185).', 'ولا يلزم التتابع: ﴿فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ﴾.', 'Pas besoin de jours consécutifs : « un nombre égal d’autres jours » (2:185).'),
                t('Make the intention the night before, as for Ramadan.', 'وتبيّت النية من الليل كصيام رمضان.', 'Formulez l’intention la veille, comme pour Ramadan.'),
                t('Not on the two Eids or the three days after Eid al-Adha.', 'ولا تصوم يومي العيد ولا أيام التشريق الثلاثة.', 'Pas les deux jours d’Aïd ni les trois jours qui suivent l’Aïd al-Adha.')] }
        ]
    }, {
        id: 'how', icon: 'calculate', title: t('How each case is calculated', 'كيف يُحسب كل حال', 'Le calcul de chaque cas'),
        blocks: [
            { p: t('Example: 10 days missed, one meal costs 5. One meal per day (Maliki, Shafiʿi, Hanbali) or two (Hanafi: half a saʿ, about 1.6–2 kg of wheat, the same as zakat al-fitr).', 'مثال: فاتتك ١٠ أيام، وثمن الوجبة ٥. وجبة عن كل يوم (المالكية والشافعية والحنابلة) أو وجبتان (الحنفية: نصف صاع، نحو ١٫٦–٢ كغ من القمح، كزكاة الفطر).', 'Exemple : 10 jours manqués, un repas coûte 5. Un repas par jour (malikites, chafiʿites, hanbalites) ou deux (hanafites : un demi-saʿ, environ 1,6 à 2 kg de blé, comme la zakat al-fitr).') },
            { steps: [
                { title: t('Illness that passes, travel, period, postpartum', 'مرض عارض، سفر، حيض، نفاس', 'Maladie passagère, voyage, règles, lochies'), text: t('Make up the 10 days, nothing to pay (2:185) (Muslim 335). The calculator counts the days you can fast before the next Ramadan and the pace that finishes them.', 'تقضي ١٠ أيام ولا شيء عليك غيرها (البقرة ١٨٥) (مسلم ٣٣٥). وتحسب لك الحاسبة الأيام المتاحة قبل رمضان القادم والوتيرة التي تُتمّها.', 'Rattrapez les 10 jours, rien à payer (2:185) (Mouslim 335). Le calculateur compte les jours disponibles avant le prochain Ramadan et le rythme pour les finir.') },
                { title: t('Old age or lasting illness', 'كبر السن أو مرض مزمن', 'Grand âge ou maladie durable'), text: t('Fidya only, no make-up: days × meals × price = 10 × 1 × 5 = 50 (Hanafi 10 × 2 × 5 = 100). Based on (2:184) and Ibn ʿAbbas (Bukhari 4505).', 'فدية بلا قضاء: الأيام × الوجبات × الثمن = ١٠ × ١ × ٥ = ٥٠ (الحنفية ١٠ × ٢ × ٥ = ١٠٠). دليله (البقرة ١٨٤) وقول ابن عباس (البخاري ٤٥٠٥).', 'Fidya seule, sans rattrapage : jours × repas × prix = 10 × 1 × 5 = 50 (hanafites 10 × 2 × 5 = 100). D’après (2:184) et Ibn ʿAbbas (Boukhari 4505).') },
                { title: t('Pregnancy or breastfeeding', 'الحمل والرضاع', 'Grossesse ou allaitement'), text: t('Make up the 10 days; if fidya is also due in your school (see the note), add 10 × 1 × 5 = 50.', 'تقضي ١٠ أيام، وإن وجبت الفدية في مذهبك (انظر الملاحظة) أضفت ١٠ × ١ × ٥ = ٥٠.', 'Rattrapez les 10 jours ; si la fidya est aussi due dans votre école (voir la note), ajoutez 10 × 1 × 5 = 50.') },
                { title: t('Make-up delayed past the next Ramadan', 'تأخير القضاء إلى رمضان التالي', 'Rattrapage repoussé au Ramadan suivant'), text: t('Make up the 10 days and pay 10 × 1 × 5 = 50 for the delay (not Hanafi). It is not multiplied by the number of years late.', 'تقضي ١٠ أيام وتُطعم ١٠ × ١ × ٥ = ٥٠ للتأخير (إلا عند الحنفية)، ولا تتكرر بتكرر السنين.', 'Rattrapez les 10 jours et payez 10 × 1 × 5 = 50 pour le retard (sauf hanafites). Elle ne se multiplie pas par les années de retard.') },
                { title: t('A fast broken on purpose', 'إفطار متعمد', 'Jeûne rompu exprès'), text: t('Make up each day, plus kaffara for each day broken: 60 days of fasting in a row, or if unable, feed 60 poor: days × 60 × meals × price = 1 × 60 × 1 × 5 = 300 per day (Bukhari 1936).', 'تقضي كل يوم، وعليك كفارة عن كل يوم: صيام شهرين متتابعين، فإن عجزت فإطعام ستين مسكيناً: الأيام × ٦٠ × الوجبات × الثمن = ١ × ٦٠ × ١ × ٥ = ٣٠٠ عن اليوم (البخاري ١٩٣٦).', 'Rattrapez chaque jour, plus une kaffara par jour rompu : 60 jours de jeûne consécutifs, ou à défaut nourrir 60 pauvres : jours × 60 × repas × prix = 1 × 60 × 1 × 5 = 300 par jour (Boukhari 1936).') }] }
        ]
    }, {
        id: 'evidence', icon: 'menu_book', title: t('The evidence', 'الأدلة', 'Les preuves'),
        blocks: [
            { verse: [2, 184] },
            { hadith: { text: t('A man said: I am ruined, I had relations with my wife in Ramadan. He ﷺ said: “Can you free a slave?” No. “Can you fast two months in a row?” No. “Can you feed sixty poor people?”', 'قال رجل: هلكت، وقعت على امرأتي في رمضان. قال ﷺ: «هَلْ تَجِدُ رَقَبَةً تُعْتِقُهَا؟» قال: لا. قال: «فَهَلْ تَسْتَطِيعُ أَنْ تَصُومَ شَهْرَيْنِ مُتَتَابِعَيْنِ؟» قال: لا. قال: «فَهَلْ تَجِدُ إِطْعَامَ سِتِّينَ مِسْكِينًا؟»', 'Un homme dit : je suis perdu, j’ai eu un rapport avec ma femme en Ramadan. Il ﷺ dit : « Peux-tu affranchir un esclave ? » Non. « Peux-tu jeûner deux mois consécutifs ? » Non. « Peux-tu nourrir soixante pauvres ? »'), ref: t('Bukhari 1936 (Abu Hurayra)', 'البخاري ١٩٣٦ (أبو هريرة)', 'Boukhari 1936 (Abou Hourayra)') } },
            { p: t('Ibn ʿAbbas said the verse on feeding applies to the old man and old woman who cannot fast: they feed one poor person for each day (Bukhari 4505). ʿAʾisha said: “We were ordered to make up the fast, not the prayer” (Muslim 335).', 'قال ابن عباس: هي للشيخ الكبير والمرأة الكبيرة لا يستطيعان أن يصوما فيُطعمان مكان كل يوم مسكيناً (البخاري ٤٥٠٥). وقالت عائشة: «فنؤمر بقضاء الصوم ولا نؤمر بقضاء الصلاة» (مسلم ٣٣٥).', 'Ibn ʿAbbas dit que le verset de la nourriture concerne le vieil homme et la vieille femme incapables de jeûner : ils nourrissent un pauvre par jour (Boukhari 4505). ʿAïcha dit : « On nous ordonnait de rattraper le jeûne, pas la prière » (Mouslim 335).') },
            { tip: t('Fidya may be given as food or, in the Hanafi school and for many today, its value in money. Several days’ fidya can go to one poor person. Missed prayers? See the qada calculator.', 'تُخرج الفدية طعاماً، ويجيز الحنفية وكثير من المعاصرين قيمتها نقداً، ويجوز دفع فدية أيام عدة لمسكين واحد. فاتتك صلوات؟ انظر حاسبة القضاء.', 'La fidya se donne en nourriture ou, chez les hanafites et beaucoup de contemporains, en argent. Plusieurs jours peuvent aller au même pauvre. Des prières manquées ? Voir le calculateur de qada.') },
            { links: [{ href: '/hasibat-qada-as-salawat/', icon: 'restore', label: t('Missed prayers calculator', 'حاسبة قضاء الصلوات', 'Calculateur des prières manquées') }, { href: '/ramadan-was-siyam/', icon: 'dark_mode', label: t('Fasting', 'الصيام', 'Le jeûne') }, { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('Voluntary fasts', 'صيام التطوع', 'Jeûnes surérogatoires') }] }
        ]
    }]
};

// Typed numbers may use Arabic-Indic digits and a decimal comma.
const num = v => Number(String(v ?? '').replace(/[٠-٩]/g, x => '٠١٢٣٤٥٦٧٨٩'.indexOf(x)).replace(/[٫,]/, '.'));

/**
 * The window for making up this year's fasts: from today (or the day after Eid al-Fitr) to the eve of the
 * next Ramadan, without the days when fasting is forbidden (Eid al-Fitr, Eid al-Adha and the tashriq days).
 */
export function makeupWindow(today = utcDay()) {
    const h = hijri(today);
    const year = h.m >= 9 ? h.y + 1 : h.y;
    const end = monthStart(year, 9);
    const fitr = fromHijri(year - 1, 10, 1);
    let start = today, afterEid = false;
    if (h.m === 9 || today.getTime() === fitr.getTime()) { start = fromHijri(year - 1, 10, 2); afterEid = true; }
    const forbidden = [fitr, ...[10, 11, 12, 13].map(d => fromHijri(year - 1, 12, d))];
    const days = Math.round((end - start) / DAY) - forbidden.filter(d => d >= start && d < end).length;
    return { year, end, days: Math.max(0, days), afterEid };
}

export class FidyaApp extends I18nElement {
    static properties = { days: { state: true }, done: { state: true }, reason: { state: true }, meal: { state: true }, meals: { state: true }, km: { state: true } };
    static styles = [base, calcStyles, verseStyles, hadithStyles, css`
        :host { --c: #9e3a74; }
        .sum { font-variant-numeric: tabular-nums; }
        .line small { display: block; font-weight: 400; color: var(--bb-muted); font-size: .8rem; }
        .ok { color: var(--bb-success); } .warn { color: var(--bb-danger); }
        .plan { display: grid; gap: 10px; padding-top: 10px; border-top: 1px solid var(--bb-border); }
        .bar { height: 8px; border-radius: 99px; background: var(--bb-border); overflow: hidden; }
        .bar i { display: block; height: 100%; background: var(--c); border-radius: inherit; }
        .flag { display: flex; gap: 8px; align-items: flex-start; font-size: .9rem; margin: 0; }
        .flag .material-symbols-rounded { font-size: 20px; }
    `];

    constructor() {
        super();
        const s = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
        this.days = s.days || 0; this.done = s.done || 0; this.reason = REASONS[s.reason] ? s.reason : 'sick';
        this.meal = s.meal || 0; this.meals = s.meals === 2 ? 2 : 1; this.km = s.km || '';
    }
    connectedCallback() { super.connectedCallback(); loadSurahs().then(() => this.requestUpdate(), () => {}); saveProgress('fidya', { ar: 'حاسبة الفدية', en: 'Fidya calculator', fr: 'Calculateur de fidya' }); }
    updated() {
        const { days, done, reason, meal, meals, km } = this;
        try { localStorage.setItem(KEY, JSON.stringify({ days, done, reason, meal, meals, km })); } catch { /* private mode */ }
    }

    renderPlan(d) {
        const p = o => pick(o), done = Math.min(d, Math.max(0, Math.floor(num(this.done)) || 0)), left = d - done;
        const w = makeupWindow();
        const date = w.end.toLocaleDateString(this.locale(), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
        const every = left ? Math.floor(w.days / left) : 0;
        return html`
            <div class="plan">
                <div class="line"><span>${p(S.left)}</span><b>${left} / ${d}</b></div>
                <div class="bar"><i style="width:${d ? (done / d) * 100 : 0}%"></i></div>
                ${!left ? html`<p class="flag ok">${icon('check_circle', 'fill')}${p(S.allDone)}</p>` : html`
                    <div class="line"><span>${p(S.deadline)}</span><b>${p(S.ramadanOf).replace('{y}', w.year)}<small>${date}</small></b></div>
                    <div class="line"><span>${p(S.avail)}</span><b>${w.days}<small>${p(S.availNote)}</small></b></div>
                    ${left > w.days ? html`<p class="flag warn">${icon('warning')}${p(S.late)}</p>` : html`
                        <div class="line"><span>${p(S.pace)}</span><b>${every <= 1 ? p(S.paceDaily) : p(S.paceEvery).replace('{n}', every)}
                            ${w.days >= Math.ceil(left / 2) * 7 ? html`<small>${p(S.paceWeek).replace('{w}', Math.ceil(left / 2))}</small>` : ''}</b></div>`}
                    ${w.afterEid ? html`<p class="note">${p(S.afterEid)}</p>` : ''}`}
            </div>`;
    }

    render() {
        const p = o => pick(o), d = Math.max(0, Math.floor(num(this.days)) || 0), r = this.reason;
        const price = Math.max(0, num(this.meal) || 0);
        const money = n => n.toLocaleString(this.locale(), { maximumFractionDigits: 2 });
        const makeup = r === 'old' ? 0 : d;
        // Two meals is the Hanafi choice, and the Hanafi school asks only make-up for a delay or a pregnancy.
        const hanafi = this.meals === 2;
        const fidya = r === 'old' || ((r === 'delayed' || r === 'pregnant') && !hanafi) ? d * this.meals * price : 0;
        const kaff = 60 * this.meals * price * d;
        const sum = !d || !price ? '' : r === 'broke'
            ? `${d} × 60 ${p(S.poorW)} × ${this.meals} ${p(S.mealW)} × ${money(price)} = ${money(kaff)}`
            : fidya ? `${d} ${p(S.dayW)} × ${this.meals} ${p(S.mealW)} × ${money(price)} = ${money(fidya)}` : '';
        const rich = x => linkHadith(linkVerses(p(x), (s, a, b) => this.renderRoot.querySelector('bb-verse-modal').open(s, a, b)));
        const only = MAKEUP_ONLY.has(r), km = num(this.km);
        return html`
            <bb-app-bar app="fidya"></bb-app-bar>
            <main>
                <section class="card form">
                    <label class="field"><span>${p(S.reason)}</span><select @change=${e => this.reason = e.target.value}>
                        ${Object.entries(REASONS).map(([k, v]) => html`<option value=${k} ?selected=${k === r}>${p(v)}</option>`)}</select></label>
                    <div class="pair">
                        <label class="field"><span>${p(S.days)}</span><input inputmode="numeric" .value=${String(this.days || '')} placeholder="0" @input=${e => this.days = e.target.value}></label>
                        ${only ? html`<label class="field"><span>${p(S.done)}</span><input inputmode="numeric" .value=${String(this.done || '')} placeholder="0" @input=${e => this.done = e.target.value}></label>`
                            : html`<label class="field"><span>${p(S.meal)}</span><input inputmode="decimal" .value=${String(this.meal || '')} placeholder="0" @input=${e => this.meal = e.target.value}></label>`}
                    </div>
                    ${r === 'travel' ? html`<label class="field"><span>${p(S.km)}</span><input inputmode="decimal" .value=${String(this.km || '')} placeholder="80" @input=${e => this.km = e.target.value}></label>` : ''}
                    ${only ? '' : html`<label class="field"><span>${p(S.per)}</span><select @change=${e => this.meals = Number(e.target.value)}>
                        <option value="1" ?selected=${this.meals === 1}>${p(S.one)}</option><option value="2" ?selected=${this.meals === 2}>${p(S.two)}</option></select></label>`}
                </section>
                <section class="card result">
                    ${r === 'travel' && km > 0 ? html`<p class="flag ${km >= TRAVEL_KM ? 'ok' : 'warn'}">${icon(km >= TRAVEL_KM ? 'check_circle' : 'info', 'fill')}<span><b>${p(S.isTravel)}</b> ${p(km >= TRAVEL_KM ? S.yesTravel : S.noTravel)}</span></p>` : ''}
                    <div class="line"><span>${p(S.makeup)}</span><b>${makeup}</b></div>
                    <div class="line"><span>${p(S.fidya)}</span><b class="due">${fidya ? money(fidya) : p(S.none)}</b></div>
                    ${r === 'broke' ? html`<div class="line"><span>${p(S.kaffara)}</span><b>${p(S.k60)}${kaff ? ` (${money(kaff)})` : ''}</b></div>` : ''}
                    ${sum ? html`<div class="line"><span>${p(S.how)}</span><b class="sum">${sum}</b></div>` : ''}
                    ${only && d ? this.renderPlan(d) : ''}
                    <p class="note">${rich(S.notes[r])}</p>
                </section>
                <bb-guide .doc=${GUIDE} key="fidya"></bb-guide>
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('fidya-app') || customElements.define('fidya-app', FidyaApp);
