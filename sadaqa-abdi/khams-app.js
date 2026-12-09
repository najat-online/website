import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The hadith of the five sayings that Allah confirms («صدق عبدي»): al-Tirmidhi 3430, Ibn Majah 3794,
// from Abu Hurayra and Abu Saʿid. Both numbers checked in /api/hadith.
const W = (en, ar, fr, ren, rar, rfr) => ({
    title: t(en, ar, fr),
    text: t('Allah says: “My servant has spoken the truth: ' + ren + '”', 'يقول الله: «صدق عبدي، ' + rar + '»', 'Allah dit : « Mon serviteur a dit vrai : ' + rfr + ' »')
});

const DOC = {
    lead: t('Five short sayings of tawhid. Each time the servant says one, Allah answers him and confirms it. Whoever is granted them in his illness and dies, the Fire will not touch him.',
        'خمس كلمات قصيرة من التوحيد، كلما قال العبد واحدة منها صدّقه ربه وردّ عليه. ومن رُزقهن في مرضه ثم مات لم تطعمه النار.',
        'Cinq courtes paroles d’unicité. Chaque fois que le serviteur en dit une, Allah lui répond et la confirme. Celui à qui elles sont accordées dans sa maladie et qui meurt, le Feu ne le touchera pas.'),
    sections: [
        {
            id: 'hadith', icon: 'counter_5', title: t('The hadith', 'الحديث', 'Le hadith'),
            blocks: [
                { hadith: { text: t('“When the servant says: There is no god but Allah, and Allah is the Greatest, Allah says: My servant has spoken the truth, there is no god but Me and I am the Greatest. When he says: There is no god but Allah alone, He says: My servant has spoken the truth, there is no god but Me alone. When he says: There is no god but Allah, He has no partner, He says: My servant has spoken the truth, there is no god but Me and I have no partner. When he says: There is no god but Allah, His is the dominion and His is the praise, He says: My servant has spoken the truth, there is no god but Me, Mine is the dominion and Mine is the praise. When he says: There is no god but Allah, and there is no might nor power except by Allah, He says: My servant has spoken the truth, there is no god but Me and there is no might nor power except by Me.” And he used to say: “Whoever says them in his illness and then dies, the Fire will not consume him.”',
                    '«إِذَا قَالَ الْعَبْدُ: لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ، قَالَ: يَقُولُ اللَّهُ: صَدَقَ عَبْدِي، لَا إِلَهَ إِلَّا أَنَا وَأَنَا أَكْبَرُ. وَإِذَا قَالَ الْعَبْدُ: لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، قَالَ: صَدَقَ عَبْدِي، لَا إِلَهَ إِلَّا أَنَا وَحْدِي. وَإِذَا قَالَ: لَا إِلَهَ إِلَّا اللَّهُ لَا شَرِيكَ لَهُ، قَالَ: صَدَقَ عَبْدِي، لَا إِلَهَ إِلَّا أَنَا وَلَا شَرِيكَ لِي. وَإِذَا قَالَ: لَا إِلَهَ إِلَّا اللَّهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، قَالَ: صَدَقَ عَبْدِي، لَا إِلَهَ إِلَّا أَنَا لِيَ الْمُلْكُ وَلِيَ الْحَمْدُ. وَإِذَا قَالَ: لَا إِلَهَ إِلَّا اللَّهُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، قَالَ: صَدَقَ عَبْدِي، لَا إِلَهَ إِلَّا أَنَا وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِي». وَكَانَ يَقُولُ: «مَنْ قَالَهَا فِي مَرَضِهِ ثُمَّ مَاتَ لَمْ تَطْعَمْهُ النَّارُ».',
                    '« Lorsque le serviteur dit : Il n’y a de dieu qu’Allah, et Allah est le plus Grand, Allah dit : Mon serviteur a dit vrai, il n’y a de dieu que Moi et Je suis le plus Grand. Lorsqu’il dit : Il n’y a de dieu qu’Allah, Seul, Il dit : Mon serviteur a dit vrai, il n’y a de dieu que Moi, Seul. Lorsqu’il dit : Il n’y a de dieu qu’Allah, sans associé, Il dit : Mon serviteur a dit vrai, il n’y a de dieu que Moi, sans associé. Lorsqu’il dit : Il n’y a de dieu qu’Allah, à Lui la royauté et à Lui la louange, Il dit : Mon serviteur a dit vrai, il n’y a de dieu que Moi, à Moi la royauté et à Moi la louange. Lorsqu’il dit : Il n’y a de dieu qu’Allah, et il n’y a de force ni de puissance qu’en Allah, Il dit : Mon serviteur a dit vrai, il n’y a de dieu que Moi, et il n’y a de force ni de puissance qu’en Moi. » Et il disait : « Celui qui les dit dans sa maladie puis meurt, le Feu ne le consumera pas. »'),
                    ref: t('al-Tirmidhi 3430 (Abu Hurayra and Abu Saʿid), Ibn Majah 3794', 'الترمذي ٣٤٣٠ (أبو هريرة وأبو سعيد)، ابن ماجه ٣٧٩٤', 'at-Tirmidhi 3430 (Abou Hourayra et Abou Saʿid), Ibn Maja 3794') } },
                { p: t('al-Tirmidhi called it hasan gharib, and al-Albani graded it sahih. In the wording of Ibn Majah: “Whoever is granted them at his death, the Fire will not touch him.”',
                    'قال الترمذي: حسن غريب، وصححه الألباني. وفي رواية ابن ماجه: «مَنْ رُزِقَهُنَّ عِنْدَ مَوْتِهِ لَمْ تَمَسَّهُ النَّارُ».',
                    'At-Tirmidhi l’a jugé hasan gharib, et al-Albani l’a authentifié. Dans la version d’Ibn Maja : « Celui à qui elles sont accordées à sa mort, le Feu ne le touchera pas. »') }
            ]
        },
        {
            id: 'five', icon: 'record_voice_over', title: t('The five sayings and their answer', 'الكلمات الخمس وجوابها', 'Les cinq paroles et leur réponse'),
            blocks: [
                { steps: [
                    W('«لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ» — There is no god but Allah, and Allah is the Greatest', '«لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ»', '«لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ» — Il n’y a de dieu qu’Allah, et Allah est le plus Grand',
                        'there is no god but Me, and I am the Greatest.', 'لَا إِلَهَ إِلَّا أَنَا وَأَنَا أَكْبَرُ', 'il n’y a de dieu que Moi, et Je suis le plus Grand.'),
                    W('«لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ» — There is no god but Allah alone', '«لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ»', '«لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ» — Il n’y a de dieu qu’Allah, Seul',
                        'there is no god but Me alone.', 'لَا إِلَهَ إِلَّا أَنَا وَحْدِي', 'il n’y a de dieu que Moi, Seul.'),
                    W('«لَا إِلَهَ إِلَّا اللَّهُ لَا شَرِيكَ لَهُ» — There is no god but Allah, He has no partner', '«لَا إِلَهَ إِلَّا اللَّهُ لَا شَرِيكَ لَهُ»', '«لَا إِلَهَ إِلَّا اللَّهُ لَا شَرِيكَ لَهُ» — Il n’y a de dieu qu’Allah, sans associé',
                        'there is no god but Me, and I have no partner.', 'لَا إِلَهَ إِلَّا أَنَا وَلَا شَرِيكَ لِي', 'il n’y a de dieu que Moi, sans associé.'),
                    W('«لَا إِلَهَ إِلَّا اللَّهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ» — There is no god but Allah, His is the dominion and His is the praise', '«لَا إِلَهَ إِلَّا اللَّهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ»', '«لَا إِلَهَ إِلَّا اللَّهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ» — Il n’y a de dieu qu’Allah, à Lui la royauté et la louange',
                        'there is no god but Me; Mine is the dominion and Mine is the praise.', 'لَا إِلَهَ إِلَّا أَنَا لِيَ الْمُلْكُ وَلِيَ الْحَمْدُ', 'il n’y a de dieu que Moi ; à Moi la royauté et la louange.'),
                    W('«لَا إِلَهَ إِلَّا اللَّهُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» — There is no god but Allah, and there is no might nor power except by Allah', '«لَا إِلَهَ إِلَّا اللَّهُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ»', '«لَا إِلَهَ إِلَّا اللَّهُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» — Il n’y a de dieu qu’Allah, et pas de force ni de puissance sauf par Allah',
                        'there is no god but Me, and there is no might nor power except by Me.', 'لَا إِلَهَ إِلَّا أَنَا وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِي', 'il n’y a de dieu que Moi, et pas de force ni de puissance sauf par Moi.')
                ] },
                { tip: t('Say them slowly and pause after each one: your Lord is answering you.', 'قلها على مهل، وتوقّف بعد كل كلمة: ربك يجيبك.', 'Dites-les lentement et marquez une pause après chacune : votre Seigneur vous répond.') }
            ]
        },
        {
            id: 'when', icon: 'schedule', title: t('When to say them', 'متى تقال', 'Quand les dire'),
            blocks: [
                { check: { id: 'khams.today', items: [
                    { text: t('I said the five sayings today', 'قلت الكلمات الخمس اليوم', 'J’ai dit les cinq paroles aujourd’hui'), tag: 'sunnah' },
                    { text: t('I taught them to someone in my family', 'علّمتها أحدًا من أهلي', 'Je les ai apprises à un proche'), tag: 'practical' },
                    { text: t('I reminded a sick person of them', 'ذكّرت بها مريضًا', 'Je les ai rappelées à un malade'), tag: 'practical' }
                ] } },
                { list: [
                    t('In illness: the hadith ties their reward to saying them while ill, and to being granted them at death.', 'في المرض: علّق الحديث أجرها بقولها في المرض، وبأن يُرزقها العبد عند موته.', 'Dans la maladie : le hadith lie leur récompense au fait de les dire malade, et de les recevoir à la mort.'),
                    t('Every day, so the tongue knows them when it needs them most: it says at the end what it was used to.', 'كل يوم، حتى يعرفها اللسان حين يحتاجها: فاللسان يقول في آخره ما اعتاده.', 'Chaque jour, pour que la langue les connaisse quand elle en a le plus besoin : elle dit à la fin ce dont elle avait l’habitude.'),
                    t('Beside the sick and the dying, gently and without pressing, as with “There is no god but Allah”.', 'عند المريض والمحتضر، برفق ودون إلحاح، كما يُلقَّن «لا إله إلا الله».', 'Auprès du malade et du mourant, doucement et sans insister, comme pour « Il n’y a de dieu qu’Allah ».')
                ] },
                { links: [
                    { href: '/dhikr-al-mawt/', icon: 'hourglass_bottom', label: t('Death and the last moments', 'الموت والاحتضار', 'La mort et les derniers instants') },
                    { href: '/al-misbaha/', icon: 'adjust', label: t('Tasbih counter', 'المسبحة', 'Chapelet') }
                ] }
            ]
        }
    ]
};

makeGuideApp('khams', DOC, { ar: 'صدق عبدي', en: 'Truly, My servant', fr: 'Mon serviteur a dit vrai' }, { saveProgress });
