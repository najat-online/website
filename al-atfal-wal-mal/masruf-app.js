import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Children and money: pocket money, saving, giving, earning, the middle way, and testing maturity before
// handing over money. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Children learn about money long before they earn it: from what they see you do, and from the little they are given. Pocket money is a school of halal, moderation, charity and patience.',
        'يتعلّم الأطفال المال قبل أن يكسبوه: مما يرونك تفعل، ومن القليل الذي يُعطَونه. والمصروف مدرسة للحلال والاعتدال والصدقة والصبر.',
        'Les enfants apprennent l’argent bien avant de le gagner : de ce qu’ils te voient faire, et du peu qu’on leur donne. L’argent de poche est une école du licite, de la modération, de l’aumône et de la patience.'),
    sections: [
        {
            id: 'middle', icon: 'balance', title: t('The middle way', 'الوسط', 'Le juste milieu'),
            blocks: [
                { verse: [25, 67, 67] },
                { verse: [17, 29, 29] },
                { p: t('Not every wish granted, not every request refused. Teach the difference between a need and a want.', 'لا تُلبّى كل رغبة، ولا يُرفض كل طلب. وعلّمهم الفرق بين الحاجة والرغبة.', 'Pas tous les désirs exaucés, pas toutes les demandes refusées. Apprends-leur la différence entre un besoin et une envie.') }
            ]
        },
        {
            id: 'pocket', icon: 'payments', title: t('Pocket money', 'المصروف', 'L’argent de poche'),
            blocks: [
                { steps: [
                    { title: t('From about 6', 'من نحو ٦ سنوات', 'Vers 6 ans'), text: t('A small fixed amount each week, with three jars: spend, save, give.', 'مبلغ صغير ثابت كل أسبوع، مع ثلاث حصّالات: للإنفاق، وللادّخار، وللصدقة.', 'Un petit montant fixe chaque semaine, avec trois bocaux : dépenser, épargner, donner.') },
                    { title: t('From about 10', 'من نحو ١٠ سنوات', 'Vers 10 ans'), text: t('A monthly amount for small things they choose themselves; let them make small mistakes now rather than big ones later.', 'مبلغ شهري لأشياء صغيرة يختارونها، ودعهم يخطئون أخطاء صغيرة الآن بدل الكبيرة لاحقًا.', 'Un montant mensuel pour de petites choses qu’ils choisissent ; laisse-les faire de petites erreurs maintenant plutôt que de grandes plus tard.') },
                    { title: t('Teenagers', 'المراهقون', 'Les adolescents'), text: t('A budget for clothes or transport, a simple account, and talking about prices, debt and riba.', 'ميزانية للملابس أو المواصلات، وحساب بسيط، والحديث عن الأسعار والدين والربا.', 'Un budget pour les vêtements ou les transports, un compte simple, et parler des prix, de la dette et du riba.') }
                ] },
                { tip: t('Do not give more when they cry, and do not take it away as punishment for things unrelated to money.', 'لا تزد إذا بكوا، ولا تقطعه عقابًا على ما لا علاقة له بالمال.', 'Ne donne pas plus quand ils pleurent, et ne le retire pas en punition pour des choses sans rapport avec l’argent.') }
            ]
        },
        {
            id: 'give', icon: 'volunteer_activism', title: t('Giving', 'العطاء', 'Donner'),
            blocks: [
                H('“The upper hand is better than the lower hand. Begin with those you support, and the best charity is from what is beyond need.”', '«الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى، وَابْدَأْ بِمَنْ تَعُولُ، وَخَيْرُ الصَّدَقَةِ عَنْ ظَهْرِ غِنًى».', '« La main qui donne est meilleure que la main qui reçoit. Commence par ceux dont tu as la charge, et la meilleure aumône est celle qui vient du superflu. »', t('Bukhari 1427 (Hakim ibn Hizam)', 'البخاري ١٤٢٧ (حكيم بن حزام)', 'Boukhari 1427 (Hakim ibn Hizam)')),
                { list: [
                    t('Let them put the coin in the box with their own hand.', 'دعهم يضعون الصدقة في الصندوق بأيديهم.', 'Laisse-les mettre la pièce dans la boîte de leur propre main.'),
                    t('Gifts to grandparents, sharing with siblings, feeding a guest.', 'الهدية للأجداد، والمشاركة مع الإخوة، وإطعام الضيف.', 'Des cadeaux aux grands-parents, partager avec les frères et sœurs, nourrir un invité.')
                ] },
                { links: [{ href: '/as-sadaqa/', icon: 'volunteer_activism', label: t('Charity', 'الصدقة', 'L’aumône') }] }
            ]
        },
        {
            id: 'earn', icon: 'construction', title: t('Earning', 'الكسب', 'Gagner'),
            blocks: [
                H('“No one has ever eaten better food than what he eats from the work of his own hand; the prophet of Allah Dawud ate from the work of his hand.”', '«مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ، وَإِنَّ نَبِيَّ اللَّهِ دَاوُدَ كَانَ يَأْكُلُ مِنْ عَمَلِ يَدِهِ».', '« Personne n’a jamais mangé de meilleure nourriture que celle qu’il gagne de ses propres mains ; le prophète d’Allah Dawoud mangeait du travail de ses mains. »', t('Bukhari 2072 (al-Miqdam)', 'البخاري ٢٠٧٢ (المقدام)', 'Boukhari 2072 (al-Miqdam)')),
                { list: [
                    t('Extra tasks beyond the normal chores can earn a little; normal chores are part of family life, not paid.', 'أعمال إضافية فوق المعتاد يُكسب بها شيء، أما أعمال البيت المعتادة فجزء من حياة الأسرة لا تُؤجَر.', 'Des tâches en plus des tâches normales peuvent rapporter un peu ; les tâches normales font partie de la vie de famille, non payées.'),
                    t('A small sale of homemade things teaches honesty in trade: no hiding defects.', 'بيع صغير لأشياء منزلية يعلّم الصدق في التجارة وعدم كتمان العيب.', 'Une petite vente de choses faites maison enseigne l’honnêteté dans le commerce : ne pas cacher les défauts.')
                ] }
            ]
        },
        {
            id: 'mature', icon: 'emoji_people', title: t('Ready to manage money', 'الرشد', 'Prêt à gérer son argent'),
            blocks: [
                { verse: [4, 6, 6] },
                { p: t('The Quran tells guardians to test orphans until they reach maturity, and to hand over their wealth only when sound judgement is seen. The same wisdom applies to our children: responsibility grows with proven judgement.', 'أمر القرآن الأولياء أن يبتلوا اليتامى حتى يبلغوا، ولا يدفعوا إليهم أموالهم إلا إذا أُنس منهم الرشد. وكذلك أبناؤنا: تكبر المسؤولية مع الرشد الظاهر.', 'Le Coran ordonne aux tuteurs d’éprouver les orphelins jusqu’à leur maturité, et de leur remettre leurs biens seulement quand un jugement sain apparaît. La même sagesse vaut pour nos enfants : la responsabilité grandit avec le jugement prouvé.') },
                { links: [
                    { href: '/at-tarbiya-ala-al-khushuna/', icon: 'hiking', label: t('No soft living', 'اخشوشنوا', 'Pas de vie molle') },
                    { href: '/khatar-ar-riba/', icon: 'money_off', label: t('The danger of riba', 'خطر الربا', 'Le danger du riba') },
                    { href: '/tarbiyat-al-abna/', icon: 'escalator_warning', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') }
                ] }
            ]
        }
    ]
};

makeGuideApp('masruf', DOC, { ar: 'الأطفال والمال', en: 'Children and money', fr: 'Les enfants et l’argent' }, { saveProgress });
