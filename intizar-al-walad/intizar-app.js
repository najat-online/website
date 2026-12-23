import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Waiting for a child: the decree and the gift, the duʿas of the prophets who waited, istighfar, seeking treatment
// within the rules (what is allowed in assisted reproduction), the couple and those around them. Hadith numbers
// checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Waiting for a child can be a long, quiet pain, made heavier by questions from others. Prophets waited too: Ibrahim until old age, Zakariya until his hair was white. This page is for the couple, and for those who love them.',
        'انتظار الولد قد يكون ألمًا طويلًا صامتًا، تثقله أسئلة الناس. وقد انتظر الأنبياء: إبراهيم حتى الكبر، وزكريا حتى اشتعل رأسه شيبًا. هذه الصفحة للزوجين، ولمن يحبهما.',
        'Attendre un enfant peut être une douleur longue et silencieuse, alourdie par les questions des autres. Des prophètes ont attendu aussi : Ibrahim jusqu’à la vieillesse, Zakariya jusqu’à ce que ses cheveux blanchissent. Cette page est pour le couple, et pour ceux qui les aiment.'),
    sections: [
        {
            id: 'decree', icon: 'spa', title: t('A gift from Allah', 'هبة من الله', 'Un don d’Allah'),
            blocks: [
                { verse: [42, 49, 50] },
                { list: [
                    t('Children are a gift Allah gives when He wills, to whom He wills; withholding is also from His wisdom and mercy, not a sign of His anger.', 'الولد هبة يهبها الله لمن يشاء متى شاء، والمنع أيضًا من حكمته ورحمته، لا علامة على غضبه.', 'L’enfant est un don qu’Allah accorde quand Il veut, à qui Il veut ; le retenir relève aussi de Sa sagesse et de Sa miséricorde, ce n’est pas un signe de Sa colère.'),
                    t('ʿAʾisha, the most beloved wife of the Prophet ﷺ, had no children, and she is the Mother of the Believers.', 'وعائشة أحب أزواج النبي ﷺ إليه لم تُرزق ولدًا، وهي أم المؤمنين.', 'ʿAʾicha, l’épouse la plus aimée du Prophète ﷺ, n’eut pas d’enfant, et elle est la Mère des croyants.'),
                    t('The reward of patience has no measure: “the patient will be given their reward without account” (39:10).', 'وأجر الصبر بلا حساب: ﴿إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم بِغَيْرِ حِسَابٍ﴾ (الزمر ١٠).', 'La récompense de la patience est sans mesure : « les endurants recevront leur récompense sans compter » (39:10).')
                ] }
            ]
        },
        {
            id: 'duas', icon: 'front_hand', title: t('The duʿas of those who waited', 'دعاء من انتظروا', 'Les invocations de ceux qui ont attendu'),
            blocks: [
                { h: t('Zakariya', 'زكريا', 'Zakariya') },
                { verse: [3, 38] },
                { verse: [21, 89, 90] },
                { h: t('Ibrahim', 'إبراهيم', 'Ibrahim') },
                { verse: [37, 100] },
                { h: t('For a righteous family', 'لذرية صالحة', 'Pour une famille vertueuse') },
                { verse: [25, 74] },
                { tip: t('Notice what came before the answer to Zakariya: “they hastened to good deeds, called on Us in hope and fear, and were humble before Us” (21:90).', 'تأمل ما سبق الاستجابة لزكريا: ﴿إِنَّهُمْ كَانُوا يُسَارِعُونَ فِي الْخَيْرَاتِ وَيَدْعُونَنَا رَغَبًا وَرَهَبًا وَكَانُوا لَنَا خَاشِعِينَ﴾ (الأنبياء ٩٠).', 'Remarque ce qui a précédé la réponse à Zakariya : « ils s’empressaient aux bonnes œuvres, Nous invoquaient avec espoir et crainte, et étaient humbles devant Nous » (21:90).') }
            ]
        },
        {
            id: 'istighfar', icon: 'water_drop', title: t('Istighfar', 'الاستغفار', 'L’istighfar'),
            blocks: [
                { verse: [71, 10, 12] },
                { p: t('Nuh promised his people rain, wealth and children in return for seeking forgiveness. Many scholars advised those waiting for a child to make istighfar abundant.',
                    'وعد نوح قومه بالمطر والأموال والبنين جزاءً على الاستغفار، وأوصى كثير من العلماء من ينتظر الولد بالإكثار منه.',
                    'Nouh promit à son peuple la pluie, les biens et les enfants en retour de la demande de pardon. Beaucoup de savants ont conseillé à ceux qui attendent un enfant de multiplier l’istighfar.') },
                { links: [{ href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') }, { href: '/adab-ad-dua/', icon: 'front_hand', label: t('Etiquette of duʿa', 'آداب الدعاء', 'Les règles de l’invocation') }] }
            ]
        },
        {
            id: 'treatment', icon: 'medical_services', title: t('Seeking treatment', 'التداوي', 'Se soigner'),
            blocks: [
                H('“Allah has not sent down a disease without sending down a cure for it.”', '«مَا أَنْزَلَ اللَّهُ دَاءً إِلَّا أَنْزَلَ لَهُ شِفَاءً».', '« Allah n’a pas fait descendre de maladie sans faire descendre pour elle un remède. »', t('Bukhari 5678 (Abu Hurayra)', 'البخاري ٥٦٧٨ (أبو هريرة)', 'Boukhari 5678 (Abou Hourayra)')),
                { p: t('Seeing a doctor does not contradict trust in Allah: it is taking the means. Both spouses should be examined; the cause may be with either, or with neither.', 'مراجعة الطبيب لا تنافي التوكل، بل هي أخذ بالأسباب. ويُفحص الزوجان كلاهما، فقد يكون السبب في أحدهما أو في غيرهما.', 'Consulter un médecin ne contredit pas la confiance en Allah : c’est prendre les moyens. Les deux époux devraient être examinés ; la cause peut venir de l’un ou de l’autre, ou d’aucun.') },
                { qa: [
                    { q: t('IVF and insemination?', 'أطفال الأنابيب والتلقيح الصناعي؟', 'FIV et insémination ?'), a: t('Allowed by the major fiqh councils (the Islamic Fiqh Academy and others) when the egg is the wife’s, the sperm is the husband’s, during their marriage, the embryo is placed in the wife’s womb, and every care is taken to avoid any mixing.', 'أجازته المجامع الفقهية الكبرى (مجمع الفقه الإسلامي وغيره) إذا كانت البويضة من الزوجة والنطفة من الزوج، في أثناء قيام الزوجية، وتُزرع اللقيحة في رحم الزوجة نفسها، مع الاحتياط التام من أي اختلاط.', 'Permis par les grands conseils de fiqh (l’Académie islamique du fiqh et d’autres) quand l’ovule est celui de l’épouse, le sperme celui du mari, pendant leur mariage, que l’embryon est placé dans l’utérus de l’épouse, et que toutes les précautions sont prises contre tout mélange.') },
                    { q: t('Donors and surrogacy?', 'التبرع بالأمشاج والأرحام المستأجرة؟', 'Dons et gestation pour autrui ?'), a: t('Not allowed: sperm or eggs from a third person, or carrying the embryo in another woman’s womb, mix lineages, which Islam protects.', 'لا يجوز: النطفة أو البويضة من طرف ثالث، أو حمل اللقيحة في رحم امرأة أخرى، لما فيه من اختلاط الأنساب التي حفظها الإسلام.', 'Non permis : le sperme ou les ovules d’une tierce personne, ou porter l’embryon dans l’utérus d’une autre femme, mélangent les filiations, que l’islam protège.') },
                    { q: t('Ruqya and herbs?', 'الرقية والأعشاب؟', 'Ruqya et plantes ?'), a: t('Ruqya with the Quran and the duʿas of the Sunnah is good alongside medicine, not instead of it. Beware of anyone selling “guaranteed” cures or charms.', 'الرقية بالقرآن والأدعية النبوية حسنة مع الطب لا بدلًا عنه. واحذر من يبيع علاجًا «مضمونًا» أو تمائم.', 'La ruqya par le Coran et les invocations de la Sunna est bonne à côté de la médecine, non à sa place. Méfie-toi de quiconque vend des remèdes « garantis » ou des amulettes.') }
                ] }
            ]
        },
        {
            id: 'couple', icon: 'diversity_1', title: t('The couple, and those around them', 'الزوجان ومن حولهما', 'Le couple, et son entourage'),
            blocks: [
                { list: [
                    t('Spouses: you are a family already. No blame: neither chose this. Keep your marriage alive beyond the calendar of treatments.', 'أيها الزوجان: أنتما أسرة من الآن. لا لوم، فلم يختر أحدكما هذا. وأحييا زواجكما بعيدًا عن جدول العلاج.', 'Époux : vous êtes déjà une famille. Pas de reproche : aucun de vous ne l’a choisi. Gardez votre mariage vivant au-delà du calendrier des traitements.'),
                    t('Fill the time: knowledge, work, the Quran, caring for orphans, your nieces and nephews. The Prophet ﷺ promised whoever sponsors an orphan to be with him in Paradise like two fingers (Bukhari 5304).', 'املآ الوقت: بالعلم والعمل والقرآن وكفالة الأيتام وأبناء الإخوة. وقد وعد ﷺ كافل اليتيم أن يكون معه في الجنة كهاتين (البخاري ٥٣٠٤).', 'Remplissez le temps : le savoir, le travail, le Coran, la prise en charge d’orphelins, vos neveux et nièces. Le Prophète ﷺ a promis à celui qui prend en charge un orphelin d’être avec lui au Paradis comme deux doigts (Boukhari 5304).'),
                    t('Family and friends: do not ask “so, any news?”. Do not give unasked advice or blame the wife. Make duʿa for them in secret: the angel says “and for you the same” (Muslim 2732).', 'أيها الأهل والأصدقاء: لا تسألوا «هل من جديد؟»، ولا تقدّموا نصائح لم تُطلب، ولا تلوموا الزوجة. وادعوا لهما بظهر الغيب: يقول الملك «ولك بمثل» (مسلم ٢٧٣٢).', 'Famille et amis : ne demandez pas « alors, du nouveau ? ». Ne donnez pas de conseils non demandés et ne blâmez pas l’épouse. Invoquez pour eux en secret : l’ange dit « et pour toi de même » (Mouslim 2732).')
                ] },
                { links: [{ href: '/al-haml/', icon: 'pregnant_woman', label: t('Pregnancy', 'الحمل', 'La grossesse') }, { href: '/kafalat-al-yatim/', icon: 'child_friendly', label: t('Orphans and kafala', 'اليتيم والكفالة', 'Les orphelins et la kafala') }, { href: '/as-sabr-war-rida/', icon: 'hourglass_empty', label: t('Patience', 'الصبر', 'La patience') }] }
            ]
        }
    ]
};

makeGuideApp('intizar', DOC, { ar: 'انتظار الولد', en: 'Waiting for a child', fr: 'Attendre un enfant' }, { saveProgress });
