import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The Islamic will: why write it now, the third, no will for an heir, what comes first (debts), what to write,
// and a checklist. Inheritance itself has its own calculator (/al-mawarith/). Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Inheritance is fixed by Allah; the will is your own share, up to a third, for whom you choose among those who do not inherit, and for good causes. Write it while you are well.',
        'المواريث قسمها الله، والوصية نصيبك أنت، في حدود الثلث، لمن تختار ممن لا يرث، ولوجوه الخير. فاكتبها وأنت صحيح.',
        'L’héritage est fixé par Allah ; le testament est ta part à toi, jusqu’au tiers, pour qui tu choisis parmi ceux qui n’héritent pas, et pour de bonnes causes. Écris-le pendant que tu es en bonne santé.'),
    sections: [
        {
            id: 'now', icon: 'edit_note', title: t('Write it now', 'اكتبها الآن', 'Écris-le maintenant'),
            blocks: [
                H('“It is not right for a Muslim who has something to bequeath to spend two nights without his will written down with him.”',
                    '«مَا حَقُّ امْرِئٍ مُسْلِمٍ لَهُ شَيْءٌ يُوصِي فِيهِ يَبِيتُ لَيْلَتَيْنِ إِلَّا وَوَصِيَّتُهُ مَكْتُوبَةٌ عِنْدَهُ».',
                    '« Il ne convient pas à un musulman qui a quelque chose à léguer de passer deux nuits sans que son testament soit écrit auprès de lui. »',
                    t('Bukhari 2738', 'البخاري ٢٧٣٨', 'Boukhari 2738')),
                { p: t('Ibn ʿUmar said: “Not a night has passed since I heard this from the Messenger of Allah ﷺ without my will being with me.”', 'قال ابن عمر: ما مرّت عليّ ليلة منذ سمعت رسول الله ﷺ قال ذلك إلا وعندي وصيتي.', 'Ibn ʿOmar dit : « Pas une nuit n’est passée depuis que j’ai entendu cela du Messager d’Allah ﷺ sans que mon testament soit avec moi. »') }
            ]
        },
        {
            id: 'third', icon: 'pie_chart', title: t('The third, and no more', 'الثلث والثلث كثير', 'Le tiers, et pas plus'),
            blocks: [
                H('Saʿd, ill, wanted to give away all his wealth, then half. He said: “A third, and a third is much. To leave your heirs rich is better than to leave them dependent, begging from people.”',
                    'أراد سعد وهو مريض أن يوصي بماله كله، ثم بشطره، فقال ﷺ: «الثُّلُثُ، وَالثُّلُثُ كَثِيرٌ، إِنَّكَ أَنْ تَدَعَ وَرَثَتَكَ أَغْنِيَاءَ خَيْرٌ مِنْ أَنْ تَدَعَهُمْ عَالَةً يَتَكَفَّفُونَ النَّاسَ».',
                    'Saʿd, malade, voulut léguer tous ses biens, puis la moitié. Il dit : « Le tiers, et le tiers c’est beaucoup. Laisser tes héritiers riches vaut mieux que les laisser dans le besoin, tendant la main aux gens. »',
                    t('Bukhari 2742', 'البخاري ٢٧٤٢', 'Boukhari 2742')),
                H('“Allah has given each one who has a right his right, so there is no will for an heir.”',
                    '«إِنَّ اللَّهَ قَدْ أَعْطَى كُلَّ ذِي حَقٍّ حَقَّهُ، فَلَا وَصِيَّةَ لِوَارِثٍ».',
                    '« Allah a donné à chaque ayant droit son droit : pas de testament en faveur d’un héritier. »',
                    t('Abu Dawud 2870, al-Tirmidhi 2120, graded sahih', 'أبو داود ٢٨٧٠، الترمذي ٢١٢٠، وصححه', 'Abou Daoud 2870, at-Tirmidhi 2120, jugé authentique')),
                { tip: t('More than a third, or anything for an heir, depends on the consent of the heirs after death.', 'وما زاد على الثلث، أو كان لوارث، موقوف على إجازة الورثة بعد الموت.', 'Au-delà du tiers, ou pour un héritier, cela dépend de l’accord des héritiers après le décès.') }
            ]
        },
        {
            id: 'order', icon: 'format_list_numbered', title: t('What comes first', 'الترتيب بعد الموت', 'L’ordre après le décès'),
            blocks: [
                { steps: [
                    { title: t('Burial costs', 'تجهيز الميت', 'Les frais funéraires'), text: t('Washing, shrouding and burial, simply.', 'الغسل والتكفين والدفن، بلا تكلّف.', 'Le lavage, le linceul et l’enterrement, simplement.') },
                    { title: t('Debts', 'الديون', 'Les dettes'), text: t('To people, and to Allah: unpaid zakat, vows, expiations. “After a will he made, or a debt” (4:11).', 'لله وللناس: الزكاة الواجبة، والنذور، والكفّارات. «مِن بَعْدِ وَصِيَّةٍ يُوصِي بِهَا أَوْ دَيْنٍ» (النساء: ١١).', 'Envers les gens et envers Allah : zakat due, vœux, expiations. « Après un testament qu’il a fait, ou une dette » (4:11).') },
                    { title: t('The will', 'الوصية', 'Le testament'), text: t('Up to a third of what remains.', 'في حدود ثلث الباقي.', 'Jusqu’au tiers de ce qui reste.') },
                    { title: t('The inheritance', 'الميراث', 'L’héritage'), text: t('The rest, by the shares Allah fixed.', 'والباقي بحسب الفرائض التي قسمها الله.', 'Le reste, selon les parts fixées par Allah.') }
                ] },
                { links: [{ href: '/al-mawarith/', icon: 'account_tree', label: t('The inheritance calculator', 'حاسبة المواريث', 'Le calculateur d’héritage') }] }
            ]
        },
        {
            id: 'write', icon: 'checklist', title: t('What to write', 'ماذا أكتب؟', 'Que rédiger ?'),
            blocks: [
                { check: { id: 'wasiyya.list', items: [
                    { text: t('The testimony of faith, and advice to my family to fear Allah and keep the prayer', 'الشهادتان، ووصية أهلي بتقوى الله والمحافظة على الصلاة', 'Le témoignage de foi, et le conseil à ma famille de craindre Allah et de garder la prière') },
                    { text: t('My debts, and what is owed to me, with names and amounts', 'ديوني وما لي عند الناس، بالأسماء والمبالغ', 'Mes dettes, et ce qu’on me doit, avec noms et montants') },
                    { text: t('Zakat, vows or fasts I still owe', 'ما عليّ من زكاة أو نذر أو صيام', 'La zakat, les vœux ou les jeûnes que je dois encore') },
                    { text: t('Trusts held for others', 'الأمانات التي عندي لغيري', 'Les dépôts que je détiens pour d’autres') },
                    { text: t('A bequest of up to a third, for whom or for which cause', 'وصية في حدود الثلث: لمن أو لأي وجه من وجوه الخير', 'Un legs jusqu’au tiers : pour qui ou pour quelle cause') },
                    { text: t('A simple burial according to the Sunnah, without innovations', 'دفن بسيط على السنة بلا بدع', 'Un enterrement simple selon la Sunna, sans innovations') },
                    { text: t('Two witnesses, a date, and where the will is kept', 'شاهدان، والتاريخ، ومكان حفظ الوصية', 'Deux témoins, une date, et où le testament est gardé') }
                ] } },
                { tip: t('Where you live, have it recognized by the law too, so that the heirs can carry it out.', 'وحيث تقيم، وثّقها قانونيًّا أيضًا، ليتمكّن الورثة من تنفيذها.', 'Là où tu vis, fais-le reconnaître aussi par la loi, pour que les héritiers puissent l’exécuter.') }
            ]
        }
    ]
};

makeGuideApp('wasiyya', DOC, { ar: 'الوصية الشرعية', en: 'The Islamic will', fr: 'Le testament islamique' }, { saveProgress });
