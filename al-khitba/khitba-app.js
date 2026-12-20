import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The engagement: choosing (religion and character), seeing each other, consent, istikhara and asking about the
// other, what is allowed while engaged, not proposing over another's proposal, and breaking it off kindly.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The engagement is a promise to marry, not a marriage. It is a time to ask, see, pray and decide, with the families, while the two remain strangers to each other until the contract.',
        'الخِطبة وعد بالزواج لا زواج. وقت للسؤال والرؤية والاستخارة والقرار مع الأهل، ويبقى الخاطبان أجنبيين حتى العقد.',
        'Les fiançailles sont une promesse de mariage, non un mariage. Un temps pour se renseigner, se voir, prier et décider, avec les familles, tandis que les deux restent étrangers l’un à l’autre jusqu’au contrat.'),
    sections: [
        {
            id: 'choose', icon: 'favorite', title: t('Choosing', 'الاختيار', 'Choisir'),
            blocks: [
                H('“A woman is married for four things: her wealth, her lineage, her beauty and her religion. Win the one with religion, may your hands be blessed.”', '«تُنْكَحُ الْمَرْأَةُ لِأَرْبَعٍ: لِمَالِهَا، وَلِحَسَبِهَا، وَجَمَالِهَا، وَلِدِينِهَا، فَاظْفَرْ بِذَاتِ الدِّينِ تَرِبَتْ يَدَاكَ».', '« On épouse une femme pour quatre choses : ses biens, sa lignée, sa beauté et sa religion. Choisis celle qui a la religion, que tes mains prospèrent. »',
                    t('Bukhari 5090 (Abu Hurayra)', 'البخاري ٥٠٩٠ (أبو هريرة)', 'Boukhari 5090 (Abou Hourayra)')),
                H('“If someone whose religion and character please you comes to you with a proposal, marry him; if you do not, there will be trial on earth and great corruption.”', '«إِذَا خَطَبَ إِلَيْكُمْ مَنْ تَرْضَوْنَ دِينَهُ وَخُلُقَهُ فَزَوِّجُوهُ، إِلَّا تَفْعَلُوا تَكُنْ فِتْنَةٌ فِي الْأَرْضِ وَفَسَادٌ عَرِيضٌ».', '« Si quelqu’un dont la religion et le caractère vous satisfont vient demander en mariage, mariez-le ; sinon, il y aura épreuve sur terre et grande corruption. »',
                    t('Tirmidhi 1084 (Abu Hurayra)', 'الترمذي ١٠٨٤ (أبو هريرة)', 'Tirmidhi 1084 (Abou Hourayra)')),
                { list: [
                    t('Ask about prayer, character, honesty with money, and how he or she treats parents.', 'اسأل عن الصلاة والخلق والأمانة في المال ومعاملة الوالدين.', 'Renseignez-vous sur la prière, le caractère, l’honnêteté avec l’argent, et la manière de traiter ses parents.'),
                    t('Those asked must answer truthfully: hiding a serious fault is betrayal; giving honest advice here is not backbiting.', 'وعلى المسؤول أن يصدق، فكتمان العيب الكبير غش، والنصيحة هنا ليست غيبة.', 'Ceux qu’on interroge doivent répondre avec vérité : cacher un défaut grave est une trahison ; le conseil honnête ici n’est pas de la médisance.'),
                    t('Pray the istikhara, then consult people who know you both.', 'صلِّ الاستخارة، ثم استشر من يعرفكما.', 'Faites l’istikhara, puis consultez des gens qui vous connaissent tous deux.')
                ] },
                { links: [{ href: '/salat-al-istikhara/', icon: 'help', label: t('Istikhara', 'صلاة الاستخارة', 'L’istikhara') }] }
            ]
        },
        {
            id: 'see', icon: 'visibility', title: t('Seeing each other', 'النظر إلى المخطوبة', 'Se voir'),
            blocks: [
                H('al-Mughira proposed to a woman, and the Prophet ﷺ said: “Look at her, for it is more likely to bring lasting love between you.”', 'خطب المغيرة امرأة فقال النبي ﷺ: «انْظُرْ إِلَيْهَا، فَإِنَّهُ أَحْرَى أَنْ يُؤْدَمَ بَيْنَكُمَا».', 'al-Moughira demanda une femme en mariage, et le Prophète ﷺ dit : « Regarde-la, car cela favorisera l’entente durable entre vous. »',
                    t('Tirmidhi 1087 (al-Mughira ibn Shuʿba)', 'الترمذي ١٠٨٧ (المغيرة بن شعبة)', 'Tirmidhi 1087 (al-Moughira ibn Chouʿba)')),
                { list: [
                    t('Seeing her face and hands, with her guardian or a mahram present, is the Sunnah; she sees him too.', 'النظر إلى الوجه والكفين بحضور الولي أو محرم سنة، وتنظر هي إليه كذلك.', 'Voir son visage et ses mains, en présence du tuteur ou d’un mahram, est la Sunna ; elle le voit aussi.'),
                    t('Talk enough to know each other’s views on religion, children, work, money and where to live.', 'تحدّثا بما يكفي لمعرفة الرأي في الدين والأولاد والعمل والمال ومكان السكن.', 'Parlez assez pour connaître vos avis sur la religion, les enfants, le travail, l’argent et le lieu de vie.'),
                    t('No seclusion, no touching, and no private messages that go beyond the purpose.', 'لا خلوة ولا مصافحة، ولا رسائل خاصة تتجاوز الغرض.', 'Pas d’isolement, pas de contact, et pas de messages privés qui dépassent le but.')
                ] }
            ]
        },
        {
            id: 'consent', icon: 'how_to_reg', title: t('Her consent', 'رضاها', 'Son consentement'),
            blocks: [
                H('“A previously married woman is not married until she is consulted, and a virgin is not married until her permission is asked.” They asked: how is her permission? He said: “That she stays silent.”', '«لَا تُنْكَحُ الْأَيِّمُ حَتَّى تُسْتَأْمَرَ، وَلَا تُنْكَحُ الْبِكْرُ حَتَّى تُسْتَأْذَنَ». قالوا: وكيف إذنها؟ قال: «أَنْ تَسْكُتَ».', '« La femme déjà mariée n’est mariée qu’après avoir été consultée, et la vierge qu’après qu’on lui a demandé sa permission. » On demanda : comment est sa permission ? Il dit : « Qu’elle se taise. »',
                    t('Bukhari 5136 (Abu Hurayra)', 'البخاري ٥١٣٦ (أبو هريرة)', 'Boukhari 5136 (Abou Hourayra)')),
                { p: t('No one may force a woman to marry. The guardian’s role is to protect and advise her, and to conclude the contract she has agreed to.',
                    'لا يجوز إكراه المرأة على الزواج، ودور الولي أن يحميها وينصحها، ويعقد على من رضيته.',
                    'Nul ne peut forcer une femme à se marier. Le rôle du tuteur est de la protéger et la conseiller, et de conclure le contrat qu’elle a accepté.') }
            ]
        },
        {
            id: 'rules', icon: 'rule', title: t('While engaged', 'في فترة الخطبة', 'Pendant les fiançailles'),
            blocks: [
                H('The Prophet ﷺ forbade “that a man propose over the proposal of his brother, until the one before him leaves it or gives him leave.”', 'نهى النبي ﷺ «وَلَا يَخْطُبُ الرَّجُلُ عَلَى خِطْبَةِ أَخِيهِ، حَتَّى يَتْرُكَ الْخَاطِبُ قَبْلَهُ أَوْ يَأْذَنَ لَهُ».', 'Le Prophète ﷺ interdit « qu’un homme demande en mariage par-dessus la demande de son frère, jusqu’à ce que le premier y renonce ou le lui permette. »',
                    t('Bukhari 5142 (Ibn ʿUmar)', 'البخاري ٥١٤٢ (ابن عمر)', 'Boukhari 5142 (Ibn ʿOmar)')),
                { list: [
                    t('The engaged couple are not yet married: the rules between non-mahram stay until the contract.', 'المخطوبان لم يتزوجا بعد، فتبقى أحكام الأجانب حتى العقد.', 'Les fiancés ne sont pas encore mariés : les règles entre non-mahram demeurent jusqu’au contrat.'),
                    t('Many families do the contract (nikah) early and the wedding later: then they are married, and that removes the hardship.', 'وكثير من الأسر تعقد مبكرًا وتؤخّر العرس، فيصيران زوجين ويزول الحرج.', 'Beaucoup de familles font le contrat (nikah) tôt et la fête plus tard : ils sont alors mariés, et la gêne disparaît.'),
                    t('Keep it short: a long engagement without a contract brings temptation and talk.', 'لا تطل الخطبة، فطولها بلا عقد يجلب الفتنة والكلام.', 'Gardez-la courte : de longues fiançailles sans contrat amènent la tentation et les rumeurs.'),
                    t('The mahr and the conditions are agreed now, clearly and in writing.', 'ويُتفق على المهر والشروط الآن بوضوح وكتابة.', 'La dot et les conditions se conviennent maintenant, clairement et par écrit.')
                ] }
            ]
        },
        {
            id: 'end', icon: 'heart_broken', title: t('If it does not work', 'إن لم يتم', 'Si cela ne se fait pas'),
            blocks: [
                { list: [
                    t('Either side may end the engagement for a good reason; it is a promise, and breaking it without reason is blameworthy.', 'لكل طرف أن يفسخ الخطبة لسبب معتبر، فهي وعد، والإخلاف بلا سبب مذموم.', 'Chacun peut mettre fin aux fiançailles pour une bonne raison ; c’est une promesse, et la rompre sans raison est blâmable.'),
                    t('End it kindly and quickly, without exposing the other’s faults to anyone.', 'أنهِها برفق وسرعة، دون أن تكشف عيوب الآخر لأحد.', 'Terminez-les avec douceur et rapidement, sans exposer les défauts de l’autre à quiconque.'),
                    t('Gifts: many scholars say gifts are not taken back, except by the one who broke it off without reason; the mahr, if paid, is returned in full.', 'الهدايا: قال كثير من العلماء لا تُسترد، إلا ممن فسخ بلا سبب، والمهر إن دُفع يُردّ كاملًا.', 'Les cadeaux : beaucoup de savants disent qu’on ne les reprend pas, sauf de la part de celui qui a rompu sans raison ; la dot, si versée, se rend en entier.'),
                    t('It was written for another: “perhaps you dislike a thing and it is good for you” (2:216).', 'كُتب لغيرك: ﴿وَعَسَى أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ﴾ (البقرة ٢١٦).', 'C’était écrit pour un autre : « Il se peut que vous détestiez une chose et qu’elle soit un bien pour vous » (2:216).')
                ] },
                { links: [
                    { href: '/az-zawaj/', icon: 'favorite', label: t('Marriage', 'الزواج', 'Le mariage') },
                    { href: '/al-walima/', icon: 'celebration', label: t('The wedding and walima', 'الوليمة والعرس', 'Les noces et la walima') }] }
            ]
        }
    ]
};

makeGuideApp('khitba', DOC, { ar: 'الخطبة', en: 'The engagement', fr: 'Les fiançailles' }, { saveProgress });
