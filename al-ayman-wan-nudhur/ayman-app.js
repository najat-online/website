import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './kaffara-calc.js';

// Oaths, vows and expiations: swearing only by Allah, the kinds of oath, breaking an oath for something better,
// the expiation (5:89) with a calculator (<kaffara-calc>), vows and their ruling. Hadith numbers checked in
// /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('An oath is a promise made heavy by Allah’s name. Islam asks you to swear rarely, only by Allah, to keep your oaths, and gives a way out when keeping one would be wrong.',
        'اليمين عهد ثقيل لأنه باسم الله. والإسلام يطلب منك أن تقلّ الحلف، وألّا تحلف إلا بالله، وأن تحفظ يمينك، ويجعل لك مخرجًا إذا كان الوفاء بها خطأ.',
        'Un serment est une promesse alourdie par le nom d’Allah. L’islam demande de jurer rarement, seulement par Allah, de tenir ses serments, et donne une issue quand le tenir serait mal.'),
    sections: [
        {
            id: 'calc', icon: 'calculate', title: t('Expiation calculator', 'حاسبة الكفارة', 'Calculateur d’expiation'),
            blocks: [{ html: html`<kaffara-calc></kaffara-calc>` }, { verse: [5, 89, 89] }]
        },
        {
            id: 'swear', icon: 'record_voice_over', title: t('Swearing', 'الحلف', 'Jurer'),
            blocks: [
                H('“Whoever must swear, let him swear by Allah or keep silent.”', '«مَنْ كَانَ حَالِفًا فَلْيَحْلِفْ بِاللَّهِ أَوْ لِيَصْمُتْ».', '« Que celui qui veut jurer jure par Allah, ou qu’il se taise. »', t('Bukhari 2679', 'البخاري ٢٦٧٩', 'Boukhari 2679')),
                { list: [
                    t('Swearing by other than Allah — by the Prophet, the Kaʿba, your life, your children — is forbidden: “Whoever swears by other than Allah has disbelieved or associated” (al-Tirmidhi 1535, graded hasan).', 'الحلف بغير الله، بالنبي أو الكعبة أو الحياة أو الأولاد، محرّم: «مَنْ حَلَفَ بِغَيْرِ اللَّهِ فَقَدْ كَفَرَ أَوْ أَشْرَكَ» (الترمذي ١٥٣٥، وحسّنه).', 'Jurer par autre qu’Allah — le Prophète, la Kaʿba, ta vie, tes enfants — est interdit : « Qui jure par autre qu’Allah a mécru ou associé » (at-Tirmidhi 1535, jugé hasan).'),
                    t('“And do not make Allah’s name an excuse in your oaths” (2:224): do not swear at every sentence.', '«وَلَا تَجْعَلُوا اللَّهَ عُرْضَةً لِّأَيْمَانِكُمْ» (البقرة: ٢٢٤): لا تُكثر الحلف.', '« Ne faites pas d’Allah l’objet de vos serments » (2:224) : ne jure pas à chaque phrase.'),
                    t('Saying «إن شاء الله» with the oath: “whoever swears and says ‘if Allah wills’ has not broken it” (al-Tirmidhi 1532).', 'ومن قال «إن شاء الله» متصلًا بيمينه: «مَنْ حَلَفَ عَلَى يَمِينٍ فَقَالَ: إِنْ شَاءَ اللَّهُ، فَلَا حِنْثَ عَلَيْهِ» (الترمذي ١٥٣٢).', 'Dire «إن شاء الله» avec le serment : « qui jure en disant “si Allah le veut” ne l’a pas rompu » (at-Tirmidhi 1532).')
                ] }
            ]
        },
        {
            id: 'kinds', icon: 'category', title: t('Three kinds of oath', 'أنواع اليمين', 'Trois sortes de serment'),
            blocks: [
                { steps: [
                    { title: t('The idle oath (laghw)', 'يمين اللغو', 'Le serment irréfléchi (laghw)'), text: t('Said out of habit without intention, “no by Allah, yes by Allah”: no sin and no expiation (5:89).', 'ما يجري على اللسان بلا قصد، «لا والله، بلى والله»: لا إثم فيه ولا كفارة (المائدة: ٨٩).', 'Dit par habitude sans intention, « non par Allah, si par Allah » : ni péché ni expiation (5:89).') },
                    { title: t('The binding oath', 'اليمين المنعقدة', 'Le serment ferme'), text: t('Swearing intentionally to do or not do something in the future: broken, it needs the expiation.', 'الحلف قاصدًا على فعل أمر مستقبل أو تركه: إن حنثت فعليك الكفارة.', 'Jurer volontairement de faire ou ne pas faire une chose à l’avenir : rompu, il demande l’expiation.') },
                    { title: t('The false oath (ghamus)', 'اليمين الغموس', 'Le faux serment (ghamous)'), text: t('Swearing a lie knowingly, to take a right: one of the major sins (Bukhari 6675). It needs repentance and returning the right; it is too grave for an expiation.', 'الحلف كاذبًا عمدًا لأخذ حق: من الكبائر (البخاري ٦٦٧٥). تجب فيها التوبة ورد الحق، وهي أعظم من أن تكفَّر.', 'Jurer un mensonge en connaissance de cause pour prendre un droit : un des grands péchés (Boukhari 6675). Il demande le repentir et la restitution ; il est trop grave pour une expiation.') }
                ] },
                H('“Whoever swears an oath, then sees something better, let him expiate his oath and do what is better.”', '«مَنْ حَلَفَ عَلَى يَمِينٍ، فَرَأَى غَيْرَهَا خَيْرًا مِنْهَا، فَلْيُكَفِّرْ عَنْ يَمِينِهِ، وَلْيَفْعَلِ الَّذِي هُوَ خَيْرٌ».', '« Celui qui jure, puis voit mieux que cela, qu’il expie son serment et fasse le mieux. »', t('Muslim 1650', 'مسلم ١٦٥٠', 'Mouslim 1650')),
                { tip: t('Swore not to speak to your brother? Not to visit your parents? Break it, expiate, and keep the tie.', 'حلفت ألّا تكلّم أخاك أو ألّا تزور والديك؟ احنث وكفّر وصِل رحمك.', 'Tu as juré de ne plus parler à ton frère ? De ne plus voir tes parents ? Romps-le, expie, et garde le lien.') }
            ]
        },
        {
            id: 'expiation', icon: 'restaurant', title: t('The expiation', 'الكفارة', 'L’expiation'),
            blocks: [
                { steps: [
                    { title: t('Choose one of three', 'واحدة من ثلاث', 'Au choix, l’une des trois'), text: t('Feed ten poor people an average meal of what you feed your family, or clothe them, or free a slave.', 'إطعام عشرة مساكين من أوسط ما تطعم أهلك، أو كسوتهم، أو تحرير رقبة.', 'Nourrir dix pauvres d’un repas moyen de ce que tu donnes à ta famille, ou les vêtir, ou affranchir un esclave.') },
                    { title: t('Else fast', 'فإن لم تجد', 'Sinon, jeûner'), text: t('Only if you cannot: fast three days.', 'فإن لم تستطع: صيام ثلاثة أيام.', 'Seulement si tu ne peux pas : jeûner trois jours.') }
                ] },
                { list: [
                    t('Feeding means ten different poor people; giving one poor person ten meals counts as one, according to most scholars.', 'الإطعام لعشرة مساكين مختلفين، وإعطاء مسكين واحد عشر وجبات يُعدّ واحدًا عند أكثر العلماء.', 'Nourrir signifie dix pauvres différents ; donner dix repas à un seul pauvre compte pour un, selon la plupart des savants.'),
                    t('You may give the meal cooked, or its staple food uncooked; paying the money instead is allowed by the Hanafis only.', 'لك أن تعطي الطعام مطبوخًا أو من قوت البلد، وإخراج القيمة نقدًا أجازه الحنفية وحدهم.', 'Tu peux donner le repas cuisiné, ou de la nourriture de base ; donner l’argent à la place n’est admis que par les hanafites.'),
                    t('You may expiate before breaking the oath or after.', 'ويجوز تقديم الكفارة على الحنث أو تأخيرها عنه.', 'On peut expier avant de rompre le serment ou après.')
                ] }
            ]
        },
        {
            id: 'vows', icon: 'handshake', title: t('Vows', 'النذر', 'Les vœux'),
            blocks: [
                { verse: [76, 7, 7] },
                { list: [
                    t('Do not make vows: “it brings no good; it only extracts something from the miser” (Bukhari 6608). Do the good deed without conditions.', 'لا تنذر: «إِنَّهُ لَا يَأْتِي بِخَيْرٍ، وَإِنَّمَا يُسْتَخْرَجُ بِهِ مِنَ الْبَخِيلِ» (البخاري ٦٦٠٨). افعل الخير بلا شرط.', 'Ne fais pas de vœux : « cela n’apporte aucun bien ; cela n’extrait que quelque chose de l’avare » (Boukhari 6608). Fais le bien sans condition.'),
                    t('Once made, a vow of obedience must be kept; a vow of sin must not: “Whoever vows to obey Allah, let him obey Him; whoever vows to disobey Him, let him not disobey Him” (Bukhari 6696).', 'فإن نذرت طاعة وجب الوفاء، ونذر المعصية لا يجوز الوفاء به: «مَنْ نَذَرَ أَنْ يُطِيعَ اللَّهَ فَلْيُطِعْهُ، وَمَنْ نَذَرَ أَنْ يَعْصِيَهُ فَلَا يَعْصِهِ» (البخاري ٦٦٩٦).', 'Une fois fait, le vœu d’obéissance doit être tenu ; le vœu de péché, non : « Qui fait le vœu d’obéir à Allah, qu’il Lui obéisse ; qui fait le vœu de Lui désobéir, qu’il ne Lui désobéisse pas » (Boukhari 6696).'),
                    t('A vow you cannot keep, or a vow of sin: its expiation is that of an oath (Muslim 1645).', 'والنذر الذي لا تطيقه أو نذر المعصية كفارته كفارة يمين (مسلم ١٦٤٥).', 'Un vœu impossible à tenir, ou un vœu de péché : son expiation est celle du serment (Mouslim 1645).'),
                    t('Vows are made only to Allah: a vow to a saint or a grave is shirk.', 'ولا يكون النذر إلا لله، والنذر لوليّ أو قبر شرك.', 'Les vœux ne se font qu’à Allah : un vœu à un saint ou à une tombe est du chirk.')
                ] },
                { links: [
                    { href: '/hasibat-al-fidya/', icon: 'calculate', label: t('Fidya calculator', 'حاسبة الفدية', 'Calculateur de fidya') },
                    { href: '/ramadan-was-siyam/', icon: 'nights_stay', label: t('Ramadan and fasting', 'رمضان والصيام', 'Ramadan et le jeûne') }
                ] }
            ]
        }
    ]
};

makeGuideApp('ayman', DOC, { ar: 'الأيمان والنذور والكفارات', en: 'Oaths, vows and expiations', fr: 'Serments, vœux et expiations' }, { saveProgress });
