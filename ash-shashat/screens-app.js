import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Screens and social media: the gaze and the hearing, words and backbiting online, privacy and photos of others,
// time and barakah, children and phones, and a digital fast. Hadith numbers checked in /api/hadith; Muslim is cited
// by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“The hearing, the sight and the heart: all of these will be questioned” (17:36). A phone carries all three. The same rules that guard the tongue and the eyes guard the screen.',
        '﴿إِنَّ السَّمْعَ وَالْبَصَرَ وَالْفُؤَادَ كُلُّ أُولَئِكَ كَانَ عَنْهُ مَسْئُولًا﴾ (الإسراء ٣٦). والهاتف يحمل الثلاثة، والأحكام التي تحفظ اللسان والعين تحفظ الشاشة.',
        '« L’ouïe, la vue et le cœur : de tout cela on sera interrogé » (17:36). Un téléphone porte les trois. Les règles qui gardent la langue et les yeux gardent l’écran.'),
    sections: [
        {
            id: 'eyes', icon: 'visibility_off', title: t('What you watch', 'ما تشاهده', 'Ce que vous regardez'),
            blocks: [
                { verse: [24, 30, 31] },
                { list: [
                    t('Lowering the gaze applies to images and videos as to the street.', 'غضّ البصر في الصور والمقاطع كما في الطريق.', 'Baisser le regard s’applique aux images et vidéos comme dans la rue.'),
                    t('The feed learns what you stop on: scroll past, mute, unfollow, and it learns that too.', 'المنصّات تتعلّم مما تقف عنده، فإذا تجاوزت وكتمت وألغيت المتابعة تعلّمت ذلك أيضًا.', 'Le fil apprend ce sur quoi vous vous arrêtez : passez, masquez, désabonnez-vous, et il l’apprend aussi.'),
                    t('Follow people who remind you of Allah and teach you something useful.', 'تابع من يذكّرك بالله ويعلّمك ما ينفع.', 'Suivez des personnes qui vous rappellent Allah et vous apprennent quelque chose d’utile.')
                ] },
                { links: [{ href: '/ghadd-al-basar/', icon: 'visibility_off', label: t('Lowering the gaze', 'غض البصر', 'Baisser le regard') }] }
            ]
        },
        {
            id: 'words', icon: 'chat', title: t('What you write', 'ما تكتبه', 'Ce que vous écrivez'),
            blocks: [
                H('“A servant may say a word pleasing to Allah without giving it a thought, and Allah raises him by degrees for it; and a servant may say a word angering Allah without giving it a thought, and fall by it into Hell.”', '«إِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مِنْ رِضْوَانِ اللَّهِ لَا يُلْقِي لَهَا بَالًا يَرْفَعُهُ اللَّهُ بِهَا دَرَجَاتٍ، وَإِنَّ الْعَبْدَ لَيَتَكَلَّمُ بِالْكَلِمَةِ مِنْ سَخَطِ اللَّهِ لَا يُلْقِي لَهَا بَالًا يَهْوِي بِهَا فِي جَهَنَّمَ».', '« Le serviteur peut dire une parole qui plaît à Allah sans y prêter attention, et Allah l’élève de degrés par elle ; et le serviteur peut dire une parole qui irrite Allah sans y prêter attention, et tomber par elle en Enfer. »',
                    t('Bukhari 6478 (Abu Hurayra)', 'البخاري ٦٤٧٨ (أبو هريرة)', 'Boukhari 6478 (Abou Hourayra)')),
                H('“Do you know what backbiting is? … Mentioning your brother with what he dislikes.” — “And if what I say is in him?” — “If it is in him, you have backbitten him; if it is not, you have slandered him.”', '«أَتَدْرُونَ مَا الْغِيبَةُ؟… ذِكْرُكَ أَخَاكَ بِمَا يَكْرَهُ» قيل: أفرأيت إن كان في أخي ما أقول؟ قال: «إِنْ كَانَ فِيهِ مَا تَقُولُ فَقَدِ اغْتَبْتَهُ، وَإِنْ لَمْ يَكُنْ فِيهِ فَقَدْ بَهَتَّهُ».', '« Savez-vous ce qu’est la médisance ? … Parler de ton frère de ce qu’il déteste. » — « Et si ce que je dis est vrai de lui ? » — « Si c’est vrai, tu as médit ; si ce ne l’est pas, tu l’as calomnié. »',
                    t('Muslim 2589 (Abu Hurayra)', 'مسلم ٢٥٨٩ (أبو هريرة)', 'Mouslim 2589 (Abou Hourayra)')),
                { list: [
                    t('A comment is a word: “say good or be silent” (Bukhari 6018).', 'التعليق كلمة: «فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ» (البخاري ٦٠١٨).', 'Un commentaire est une parole : « qu’il dise du bien ou qu’il se taise » (Boukhari 6018).'),
                    t('Check before you share: “if a wrongdoer brings you news, verify it” (49:6). Forwarding a lie spreads it.', 'تثبّت قبل النشر: ﴿إِنْ جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا﴾ (الحجرات ٦)، فإعادة نشر الكذب نشر له.', 'Vérifiez avant de partager : « si un pervers vous apporte une nouvelle, vérifiez-la » (49:6). Transférer un mensonge le répand.'),
                    t('A fabricated hadith shared “for the reward” is a lie on the Prophet ﷺ. Share only what you know is authentic.', 'ونشر حديث موضوع «للأجر» كذب على النبي ﷺ، فلا تنشر إلا ما تعلم صحته.', 'Un hadith inventé partagé « pour la récompense » est un mensonge sur le Prophète ﷺ. Ne partagez que ce que vous savez authentique.'),
                    t('Mocking, insulting and exposing people online are what they are offline (49:11–12).', 'والسخرية والسب والتشهير على الشبكة كهي في الواقع (الحجرات ١١–١٢).', 'Se moquer, insulter et exposer les gens en ligne est la même chose qu’hors ligne (49:11–12).')
                ] },
                { links: [{ href: '/hifz-al-lisan/', icon: 'voice_over_off', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') }] }
            ]
        },
        {
            id: 'privacy', icon: 'lock', title: t('Privacy and photos', 'الخصوصية والصور', 'Vie privée et photos'),
            blocks: [
                { list: [
                    t('Do not post photos or videos of others without their permission, especially women, children and people in hardship.', 'لا تنشر صور غيرك أو مقاطعهم دون إذنهم، وخاصة النساء والأطفال وأهل المصائب.', 'Ne publiez pas de photos ou vidéos d’autrui sans leur accord, surtout des femmes, des enfants et des personnes en détresse.'),
                    t('Do not spy on accounts or read others’ messages: “do not spy” (49:12).', 'لا تتجسس على الحسابات ولا تقرأ رسائل غيرك: ﴿وَلَا تَجَسَّسُوا﴾ (الحجرات ١٢).', 'N’espionnez pas les comptes et ne lisez pas les messages d’autrui : « n’espionnez pas » (49:12).'),
                    t('The home and the marriage are private: do not turn them into content.', 'البيت والحياة الزوجية ستر، فلا تجعلهما مادة للنشر.', 'Le foyer et le couple sont privés : n’en faites pas du contenu.'),
                    t('Private messages with the other sex follow the rules of speech between non-mahram: need, decency, no flirting.', 'والمراسلة الخاصة مع الجنس الآخر تخضع لأحكام الكلام بين الأجانب: الحاجة والأدب وترك الخضوع.', 'Les messages privés avec l’autre sexe suivent les règles de la parole entre non-mahram : le besoin, la décence, pas de séduction.')
                ] }
            ]
        },
        {
            id: 'time', icon: 'hourglass_top', title: t('Time and barakah', 'الوقت والبركة', 'Le temps et la baraka'),
            blocks: [
                H('“Two blessings many people are cheated of: health and free time.”', '«نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ».', '« Deux bienfaits dont beaucoup de gens sont lésés : la santé et le temps libre. »',
                    t('Bukhari 6412 (Ibn ʿAbbas)', 'البخاري ٦٤١٢ (ابن عباس)', 'Boukhari 6412 (Ibn ʿAbbas)')),
                H('“Part of a person’s good Islam is leaving what does not concern him.”', '«مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ».', '« Fait partie du bon islam d’une personne qu’elle délaisse ce qui ne la regarde pas. »',
                    t('Tirmidhi 2317 (Abu Hurayra)', 'الترمذي ٢٣١٧ (أبو هريرة)', 'Tirmidhi 2317 (Abou Hourayra)')),
                { check: { id: 'screens.fast', items: [
                    { text: t('No phone in the first half hour after Fajr: adhkar and Quran first', 'لا هاتف في نصف الساعة بعد الفجر: الأذكار والقرآن أولًا', 'Pas de téléphone la première demi-heure après Fajr : adhkar et Coran d’abord') },
                    { text: t('Phone away during the prayer and the meal', 'الهاتف بعيدًا في الصلاة والطعام', 'Le téléphone à l’écart pendant la prière et le repas') },
                    { text: t('Notifications off except people and the adhan', 'أطفئ الإشعارات إلا للناس والأذان', 'Notifications coupées sauf les personnes et l’adhan') },
                    { text: t('Out of the bedroom an hour before sleep', 'خارج غرفة النوم قبل النوم بساعة', 'Hors de la chambre une heure avant de dormir') },
                    { text: t('A daily limit on the apps that take the most time', 'حدّ يومي للتطبيقات التي تأخذ أكثر الوقت', 'Une limite quotidienne pour les applis les plus chronophages') },
                    { text: t('One day a week with no social media', 'يوم في الأسبوع بلا وسائل تواصل', 'Un jour par semaine sans réseaux sociaux') }
                ] } }
            ]
        },
        {
            id: 'children', icon: 'child_care', title: t('Children and phones', 'الأطفال والهواتف', 'Les enfants et les téléphones'),
            blocks: [
                { list: [
                    t('The later a child gets a personal phone, the better; start with a basic phone or a shared family device.', 'كلما تأخر الهاتف الشخصي للطفل كان أفضل، وابدأ بهاتف بسيط أو جهاز عائلي مشترك.', 'Plus un enfant reçoit tard un téléphone personnel, mieux c’est ; commencez par un téléphone simple ou un appareil familial partagé.'),
                    t('Screens in shared rooms, filters on, and passwords known to the parents.', 'الشاشات في الأماكن المشتركة، والتصفية مفعّلة، وكلمات المرور يعرفها الوالدان.', 'Les écrans dans les pièces communes, les filtres activés, les mots de passe connus des parents.'),
                    t('Talk more than you forbid: what to do if they see something bad, or a stranger writes to them.', 'تحدّث أكثر مما تمنع: ماذا يفعل إن رأى سوءًا أو راسله غريب.', 'Parlez plus que vous n’interdisez : que faire s’ils voient quelque chose de mal, ou si un inconnu leur écrit.'),
                    t('They copy what they see: your own phone habits teach them first.', 'يقلّدون ما يرون، فعاداتك مع الهاتف أول ما يتعلمون.', 'Ils copient ce qu’ils voient : vos propres habitudes avec le téléphone leur apprennent d’abord.')
                ] },
                { links: [
                    { href: '/tarbiyat-al-abna/', icon: 'family_restroom', label: t('Raising children', 'تربية الأبناء', 'Élever ses enfants') },
                    { href: '/adab-al-hatif/', icon: 'smartphone', label: t('Phone etiquette', 'آداب الهاتف', 'Les bonnes manières au téléphone') },
                    { href: '/at-takhallus-min-al-idman/', icon: 'self_improvement', label: t('Breaking an addiction', 'التخلص من الإدمان', 'Se libérer d’une addiction') }] }
            ]
        }
    ]
};

makeGuideApp('screens', DOC, { ar: 'الشاشات ووسائل التواصل', en: 'Screens and social media', fr: 'Écrans et réseaux sociaux' }, { saveProgress });
