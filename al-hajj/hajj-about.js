import { t } from '../lib/guide.js';

// "What is Hajj": its meaning, Ibrahim, the lessons, Arafah, the sacrifice and preparing — and the rites
// as two checklists (Umrah, Hajj) to tick during the journey. Rendered by <bb-guide>.
export const ABOUT = {
    sections: [
        {
            id: 'what', icon: 'landscape', title: t('Hajj in simple terms', 'الحج بكلمات بسيطة', 'Le Hajj en quelques mots'),
            blocks: [
                { p: t('Hajj is the pilgrimage to Mecca to perform set acts of worship at set times. It is one of the five pillars of Islam, due once in a lifetime from every Muslim who is able to make the journey. It is not tourism: it is worship — obedience, remembrance, humility and repentance, following the rites the Prophet ﷺ taught.',
                    'الحج قصد مكة لأداء عبادات مخصوصة في أوقات مخصوصة. وهو ركن من أركان الإسلام، يجب مرة في العمر على كل مسلم مستطيع. وليس سياحة، بل عبادة: طاعة وذكر وتواضع وتوبة، على ما علّمه النبي ﷺ من المناسك.',
                    'Le Hajj est le pèlerinage à La Mecque pour accomplir des actes d’adoration précis à des moments précis. C’est un pilier de l’islam, dû une fois dans la vie par tout musulman qui en a les moyens. Ce n’est pas du tourisme : c’est une adoration — obéissance, rappel, humilité et repentir, selon les rites enseignés par le Prophète ﷺ.') },
                { verse: [3, 97] }
            ]
        },
        {
            id: 'ibrahim', icon: 'foundation', title: t('The House of Ibrahim', 'بيت إبراهيم', 'La Maison d’Ibrahim'),
            blocks: [
                { p: t('Ibrahim and his son Ismaʿil raised the foundations of the House in Mecca, and the rites keep the memory of their family: Hajar running between al-Safa and al-Marwa, the sacrifice, the call to worship Allah alone. Over the centuries idols filled the Kaʿba; Islam restored the pilgrimage to pure tawhid.',
                    'رفع إبراهيم وابنه إسماعيل القواعد من البيت، والمناسك تحفظ ذكرى أسرتهما: سعي هاجر بين الصفا والمروة، والفداء، والدعوة إلى عبادة الله وحده. ثم ملأت الأصنام الكعبة قروناً، فأعاد الإسلام الحج إلى التوحيد الخالص.',
                    'Ibrahim et son fils Ismaʿil élevèrent les fondations de la Maison à La Mecque, et les rites gardent le souvenir de leur famille : la course de Hajar entre as-Safa et al-Marwa, le sacrifice, l’appel à adorer Allah seul. Au fil des siècles, les idoles envahirent la Kaʿba ; l’islam rendit le pèlerinage au pur monothéisme.') },
                { verse: [2, 127] }
            ]
        },
        {
            id: 'lessons', icon: 'school', title: t('What Hajj teaches', 'ما يعلّمه الحج', 'Ce qu’enseigne le Hajj'),
            blocks: [
                { cards: [
                    { icon: 'looks_one', title: t('Tawhid', 'التوحيد', 'L’unicité'), text: t('Every rite is for Allah alone.', 'كل منسك لله وحده.', 'Chaque rite est pour Allah seul.') },
                    { icon: 'diversity_3', title: t('Equality', 'المساواة', 'L’égalité'), text: t('Pilgrims stand together whatever their wealth, race or nation.', 'يقف الحجاج معاً مهما اختلف غناهم وألوانهم وبلدانهم.', 'Les pèlerins se tiennent ensemble, quels que soient leur richesse, leur race ou leur pays.') },
                    { icon: 'checkroom', title: t('Humility', 'التواضع', 'L’humilité'), text: t('Two plain cloths erase the signs of status.', 'ثوبان بسيطان يمحوان علامات المكانة.', 'Deux simples pièces de tissu effacent les signes de rang.') },
                    { icon: 'hourglass_top', title: t('Patience', 'الصبر', 'La patience'), text: t('Crowds, heat and delays call for restraint and good character.', 'الزحام والحر والتأخير تحتاج إلى حلم وحسن خلق.', 'La foule, la chaleur et les attentes demandent retenue et bon caractère.') },
                    { icon: 'undo', title: t('Repentance', 'التوبة', 'Le repentir'), text: t('A great chance to return sincerely to Allah.', 'فرصة عظيمة للرجوع الصادق إلى الله.', 'Une grande occasion de revenir sincèrement à Allah.') },
                    { icon: 'record_voice_over', title: t('Remembrance', 'الذكر', 'Le rappel'), text: t('The rites are filled with talbiya, dhikr and dua.', 'المناسك مليئة بالتلبية والذكر والدعاء.', 'Les rites sont remplis de talbiya, de dhikr et d’invocations.') }] },
                { verse: [2, 197] }
            ]
        },
        {
            id: 'arafah', icon: 'wb_sunny', title: t('Arafah, the heart of Hajj', 'عرفة قلب الحج', 'Arafat, le cœur du Hajj'),
            blocks: [
                { p: t('On the 9th of Dhu al-Hijja the pilgrims gather at Arafah in remembrance, repentance and supplication until sunset. Whoever misses it has missed the Hajj. The gathering is also a reminder of the Day when all people will stand before Allah.',
                    'في التاسع من ذي الحجة يجتمع الحجاج في عرفة بالذكر والتوبة والدعاء حتى الغروب، ومن فاته الوقوف بعرفة فاته الحج. وهذا الجمع يذكّر بيوم يقوم فيه الناس لرب العالمين.',
                    'Le 9 Dhou al-Hijja, les pèlerins se rassemblent à Arafat dans le rappel, le repentir et l’invocation jusqu’au coucher du soleil. Qui le manque a manqué le Hajj. Ce rassemblement rappelle aussi le Jour où tous se tiendront devant Allah.') },
                { hadith: { text: t('“Hajj is Arafah.”', '«الْحَجُّ عَرَفَةُ»', '« Le Hajj, c’est Arafat. »'), ref: t('Tirmidhi 889 (sahih)', 'سنن الترمذي ٨٨٩ (صحيح)', 'Tirmidhi 889 (authentique)') } }
            ]
        },
        {
            id: 'sacrifice', icon: 'volunteer_activism', title: t('Sacrifice and taqwa', 'الهدي والتقوى', 'Le sacrifice et la piété'),
            blocks: [
                { p: t('The sacrifice is not about blood or show: what reaches Allah is the piety of the one who offers it.', 'ليس الهدي دماً ولا مظهراً، وإنما يصل إلى الله تقوى صاحبه.', 'Le sacrifice n’est pas affaire de sang ni d’apparence : ce qui atteint Allah, c’est la piété de celui qui l’offre.') },
                { verse: [22, 37] }
            ]
        },
        {
            id: 'prepare', icon: 'luggage', title: t('Prepare before you travel', 'استعد قبل السفر', 'Préparez-vous avant de partir'),
            blocks: [
                { list: [
                    t('Learn the rites and their order before you leave, and the rules of ihram.', 'تعلّم المناسك وترتيبها قبل السفر، وأحكام الإحرام.', 'Apprenez les rites et leur ordre avant de partir, et les règles de l’ihram.'),
                    t('Prepare your body: walking, heat and crowds are demanding.', 'هيّئ بدنك، فالمشي والحر والزحام شاقة.', 'Préparez votre corps : la marche, la chaleur et la foule sont éprouvantes.'),
                    t('Pay with lawful money and leave your family provided for.', 'حجّ بمال حلال، واترك لأهلك ما يكفيهم.', 'Partez avec un argent licite et laissez à votre famille de quoi vivre.'),
                    t('Repent, repay debts, settle wrongs and ask forgiveness.', 'تُب، واقضِ ديونك، وردّ المظالم، واطلب المسامحة.', 'Repentez-vous, remboursez vos dettes, réparez vos torts et demandez pardon.'),
                    t('Take patience with you: it is part of the journey.', 'خذ معك الصبر، فهو من زاد الرحلة.', 'Emportez la patience : elle fait partie du voyage.')] },
                { hadith: { text: t('“The reward of an accepted Hajj is nothing but Paradise.”', '«الْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلاَّ الْجَنَّةُ»', '« La récompense d’un Hajj agréé n’est autre que le Paradis. »'), ref: t('Bukhari 1773; Muslim 1349', 'صحيح البخاري ١٧٧٣؛ صحيح مسلم ١٣٤٩', 'Boukhari 1773 ; Mouslim 1349') } },
                { tip: t('The goal is not to be seen as a pilgrim or praised for it: it is sincere worship accepted by Allah.', 'ليست الغاية أن يُقال حاجّ، بل عبادة خالصة يتقبلها الله.', 'Le but n’est pas d’être vu comme pèlerin ni d’être loué : c’est une adoration sincère, agréée par Allah.') }
            ]
        }
    ]
};

const R = (text, note, tag) => ({ text, note, tag });

export const RITES = {
    sections: [
        {
            id: 'umrah-rites', icon: 'autorenew', title: t('Umrah, rite by rite', 'العمرة منسكاً منسكاً', 'La ʿOmra, rite par rite'),
            blocks: [{ check: { id: 'umrah', items: [
                R(t('Prepare for ihram before the miqat', 'تهيّأ للإحرام قبل الميقات', 'Se préparer à l’ihram avant le miqat'), t('Bath, and for men two white cloths.', 'الاغتسال، وللرجل إزار ورداء أبيضان.', 'Le bain, et pour l’homme deux pièces blanches.'), 'practical'),
                R(t('Intend Umrah at the miqat and begin the talbiya', 'انوِ العمرة عند الميقات وابدأ التلبية', 'Avoir l’intention de la ʿOmra au miqat et commencer la talbiya'), null, 'rite'),
                R(t('Keep away from what ihram forbids', 'اجتنب محظورات الإحرام', 'Éviter les interdits de l’ihram'), null, 'rite'),
                R(t('Tawaf: seven rounds of the Kaʿba', 'الطواف: سبعة أشواط حول الكعبة', 'Le tawaf : sept tours de la Kaʿba'), null, 'rite'),
                R(t('Two rakʿas behind the Station of Ibrahim, if possible', 'ركعتان خلف المقام إن تيسر', 'Deux rakʿas derrière la Station d’Ibrahim, si possible'), null, 'sunnah'),
                R(t('Saʿi: seven lengths from al-Safa to al-Marwa', 'السعي: سبعة أشواط من الصفا إلى المروة', 'Le saʿi : sept trajets d’as-Safa à al-Marwa'), null, 'rite'),
                R(t('Shave or shorten the hair', 'الحلق أو التقصير', 'Se raser ou raccourcir les cheveux'), t('Women cut a fingertip’s length.', 'وتقصّر المرأة قدر أنملة.', 'La femme coupe la longueur d’une phalange.'), 'rite'),
                R(t('Umrah is complete: leave ihram', 'تمت العمرة: تحلّل من الإحرام', 'La ʿOmra est accomplie : sortir de l’ihram'), null, 'practical')] } }]
        },
        {
            id: 'hajj-rites', icon: 'landscape', title: t('Hajj, day by day', 'الحج يوماً يوماً', 'Le Hajj, jour après jour'),
            blocks: [{ check: { id: 'hajj', items: [
                R(t('Know your type of Hajj: tamattuʿ, qiran or ifrad', 'اعرف نسكك: تمتع أو قران أو إفراد', 'Connaître son type de Hajj : tamattouʿ, qiran ou ifrad'), null, 'practical'),
                R(t('8 Dhu al-Hijja: ihram for Hajj and go to Mina', '٨ ذي الحجة: الإحرام بالحج والتوجه إلى منى', '8 Dhou al-Hijja : ihram du Hajj et départ pour Mina'), null, 'rite'),
                R(t('9 Dhu al-Hijja: stand at Arafah until sunset', '٩ ذي الحجة: الوقوف بعرفة حتى الغروب', '9 Dhou al-Hijja : station à Arafat jusqu’au coucher du soleil'), t('The central rite of Hajj; spend it in dua.', 'ركن الحج الأعظم، فاجعله للدعاء.', 'Le rite central du Hajj ; consacrez-le à l’invocation.'), 'rite'),
                R(t('Night at Muzdalifah: Maghrib and ʿIsha together', 'المبيت بمزدلفة: المغرب والعشاء جمعاً', 'Nuit à Muzdalifa : Maghrib et ʿIcha réunies'), null, 'rite'),
                R(t('10 Dhu al-Hijja: stone Jamrat al-ʿAqaba', '١٠ ذي الحجة: رمي جمرة العقبة', '10 Dhou al-Hijja : lapider Jamrat al-ʿAqaba'), null, 'rite'),
                R(t('The sacrifice, if due for your type of Hajj', 'الهدي إن وجب في نسكك', 'Le sacrifice, s’il est dû pour votre type de Hajj'), null, 'rite'),
                R(t('Shave or shorten the hair', 'الحلق أو التقصير', 'Se raser ou raccourcir les cheveux'), null, 'rite'),
                R(t('Tawaf al-Ifada', 'طواف الإفاضة', 'Le tawaf al-Ifada'), null, 'rite'),
                R(t('Saʿi, if it is due for you now', 'السعي إن كان عليك', 'Le saʿi, s’il vous est dû maintenant'), null, 'rite'),
                R(t('11–13 Dhu al-Hijja: nights in Mina, stone the three jamarat', '١١–١٣ ذي الحجة: المبيت بمنى ورمي الجمرات الثلاث', '11–13 Dhou al-Hijja : nuits à Mina, lapider les trois jamarat'), null, 'rite'),
                R(t('Farewell tawaf before leaving Mecca', 'طواف الوداع قبل مغادرة مكة', 'Le tawaf d’adieu avant de quitter La Mecque'), t('A woman in her period is excused.', 'وتُعذر منه الحائض.', 'La femme en période en est dispensée.'), 'rite'),
                R(t('Check belongings, documents and the way home', 'تفقد أغراضك ووثائقك وطريق العودة', 'Vérifier affaires, papiers et retour'), null, 'practical')] } }]
        }
    ]
};
