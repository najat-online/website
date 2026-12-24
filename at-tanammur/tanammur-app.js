import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Bullying: why it is forbidden, if your child is bullied, if your child bullies, the bystander, and online.
// Hadith numbers checked in /api/hadith; Muslim by ʿAbd al-Baqi numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Mocking, nicknames, pushing, leaving someone out, humiliating posts: what children call bullying, the Quran calls sukhriya and lamz, and the Prophet ﷺ called evil enough to ruin a man.',
        'السخرية والألقاب والدفع والإقصاء والمنشورات المهينة: ما يسميه الأطفال تنمّرًا يسميه القرآن سخرية ولمزًا، وجعله النبي ﷺ شرًّا يكفي المرء.',
        'Moqueries, surnoms, bousculades, exclusion, publications humiliantes : ce que les enfants appellent harcèlement, le Coran l’appelle sukhriya et lamz, et le Prophète ﷺ l’a appelé un mal qui suffit à perdre un homme.'),
    sections: [
        {
            id: 'haram', icon: 'block', title: t('Forbidden', 'محرّم', 'Interdit'),
            blocks: [
                { verse: [49, 11, 11] },
                H('“… It is enough evil for a man to look down on his Muslim brother. All of the Muslim is sacred to the Muslim: his blood, his wealth and his honour.”', '«… بِحَسْبِ امْرِئٍ مِنَ الشَّرِّ أَنْ يَحْقِرَ أَخَاهُ الْمُسْلِمَ، كُلُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ حَرَامٌ: دَمُهُ وَمَالُهُ وَعِرْضُهُ».', '« … Il suffit comme mal à un homme de mépriser son frère musulman. Tout le musulman est sacré pour le musulman : son sang, ses biens et son honneur. »', t('Muslim 2564 (Abu Hurayra)', 'مسلم ٢٥٦٤ (أبو هريرة)', 'Mouslim 2564 (Abou Hourayra)')),
                H('“The Muslim is the one from whose tongue and hand the Muslims are safe.”', '«الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ».', '« Le musulman est celui dont la langue et la main ne font pas de mal aux musulmans. »', t('Bukhari 10 (ʿAbdullah ibn ʿAmr)', 'البخاري ١٠ (عبد الله بن عمرو)', 'Boukhari 10 (ʿAbdallah ibn ʿAmr)'))
            ]
        },
        {
            id: 'victim', icon: 'shield', title: t('If your child is bullied', 'إن تعرّض ولدك للتنمّر', 'Si ton enfant est harcelé'),
            blocks: [
                { list: [
                    t('Signs: not wanting to go to school, lost things, stomach aches in the morning, sudden silence, sadness after the phone.', 'العلامات: رفض الذهاب إلى المدرسة، وضياع الأغراض، وآلام البطن صباحًا، والصمت المفاجئ، والحزن بعد الهاتف.', 'Signes : refus d’aller à l’école, affaires perdues, maux de ventre le matin, silence soudain, tristesse après le téléphone.'),
                    t('Listen calmly and believe him; never say “it’s nothing” or “hit back harder”.', 'استمع بهدوء وصدّقه، ولا تقل «لا شيء» ولا «اضربه أشد».', 'Écoute calmement et crois-le ; ne dis jamais « ce n’est rien » ni « frappe plus fort ».'),
                    t('Tell the school in writing and follow up; for online bullying, keep screenshots and block.', 'أخبر المدرسة كتابةً وتابع، وفي التنمّر الإلكتروني احتفظ بالصور واحظر.', 'Préviens l’école par écrit et fais le suivi ; pour le harcèlement en ligne, garde des captures et bloque.'),
                    t('Build him up: a strong body, a firm voice, good friends, and the duʿa of protection.', 'قوِّه: بدنًا قويًّا، وصوتًا ثابتًا، وأصحابًا صالحين، ودعاء التحصين.', 'Fortifie-le : un corps fort, une voix ferme, de bons amis, et l’invocation de protection.'),
                    t('He may defend himself in proportion if attacked (42:39–41), but revenge and cruelty are not his way.', 'له أن يدفع عن نفسه بقدر الاعتداء (الشورى ٣٩–٤١)، لكن الانتقام والقسوة ليسا طريقه.', 'Il peut se défendre proportionnellement s’il est attaqué (42:39–41), mais la vengeance et la cruauté ne sont pas sa voie.')
                ] }
            ]
        },
        {
            id: 'bully', icon: 'front_hand', title: t('If your child is the bully', 'إن كان ولدك هو المتنمّر', 'Si c’est ton enfant qui harcèle'),
            blocks: [
                H('“Help your brother whether he is the wrongdoer or the wronged.” — “How do we help him when he is the wrongdoer?” — “Hold his hands back.”', '«انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا». قالوا: فكيف ننصره ظالمًا؟ قال: «تَأْخُذُ فَوْقَ يَدَيْهِ».', '« Aide ton frère, qu’il soit injuste ou victime. » — « Comment l’aider quand il est injuste ? » — « Retiens-lui les mains. »', t('Bukhari 2444 (Anas)', 'البخاري ٢٤٤٤ (أنس)', 'Boukhari 2444 (Anas)')),
                { list: [
                    t('Do not deny it or defend him blindly: that is the worst help.', 'لا تُنكر ولا تدافع عنه بعمى، فهذه أسوأ نصرة.', 'Ne nie pas et ne le défends pas aveuglément : c’est la pire des aides.'),
                    t('Look for the cause: anger at home, jealousy, wanting to fit in.', 'ابحث عن السبب: غضب في البيت، أو غيرة، أو رغبة في الانتماء.', 'Cherche la cause : colère à la maison, jalousie, désir d’être accepté.'),
                    t('He apologises and repairs: rights between people are not erased by repentance alone.', 'يعتذر ويُصلح، فحقوق العباد لا تسقط بالتوبة وحدها.', 'Il s’excuse et répare : les droits entre les gens ne s’effacent pas par le seul repentir.')
                ] }
            ]
        },
        {
            id: 'bystander', icon: 'groups', title: t('The one who watches', 'الشاهد الصامت', 'Celui qui regarde'),
            blocks: [
                H('“The Muslim is the brother of the Muslim: he does not wrong him nor abandon him to harm.”', '«الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ».', '« Le musulman est le frère du musulman : il ne lui fait pas de tort et ne l’abandonne pas au mal. »', t('Bukhari 2442 (Ibn ʿUmar)', 'البخاري ٢٤٤٢ (ابن عمر)', 'Boukhari 2442 (Ibn ʿOumar)')),
                { p: t('Teach children not to laugh, not to share, not to stay silent: stand by the one who is mocked, and tell an adult.', 'علّم الأطفال ألا يضحكوا ولا ينشروا ولا يسكتوا: يقفون مع من يُسخر منه، ويخبرون كبيرًا.', 'Apprends aux enfants à ne pas rire, ne pas partager, ne pas se taire : se tenir aux côtés de celui dont on se moque, et le dire à un adulte.') },
                { links: [
                    { href: '/hifz-al-lisan/', icon: 'record_voice_over', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') },
                    { href: '/adab-al-majmuat/', icon: 'chat', label: t('Group chats', 'آداب المجموعات', 'Les groupes de discussion') },
                    { href: '/tarbiyat-al-abna/', icon: 'escalator_warning', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') }
                ] }
            ]
        }
    ]
};

makeGuideApp('tanammur', DOC, { ar: 'التنمّر', en: 'Bullying', fr: 'Le harcèlement' }, { saveProgress });
