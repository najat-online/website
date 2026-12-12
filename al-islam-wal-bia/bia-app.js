import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Islam and the environment: humans as trustees, no waste even of water, planting is charity, keeping places
// clean, protected land, and a daily checklist. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The earth was entrusted to us, not given to us. Not wasting, planting, keeping clean: in Islam these are acts of worship.',
        'الأرض أمانة عندنا لا ملك لنا. وترك الإسراف والغرس والنظافة عبادات في الإسلام.',
        'La terre nous a été confiée, pas donnée. Ne pas gaspiller, planter, garder propre : en islam, ce sont des actes d’adoration.'),
    sections: [
        {
            id: 'trust', icon: 'public', title: t('A trust', 'أمانة', 'Un dépôt'),
            blocks: [
                { verse: [7, 56, 56] },
                { list: [
                    t('“Corruption has appeared on land and sea because of what people’s hands have earned” (30:41).', '«ظَهَرَ الْفَسَادُ فِي الْبَرِّ وَالْبَحْرِ بِمَا كَسَبَتْ أَيْدِي النَّاسِ» (الروم: ٤١).', '« La corruption est apparue sur terre et en mer à cause de ce que les mains des hommes ont acquis » (30:41).'),
                    t('“Eat and drink, but do not waste” (7:31).', '«وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا» (الأعراف: ٣١).', '« Mangez et buvez, mais ne gaspillez pas » (7:31).'),
                    t('The earth is a place of prayer and purification (Bukhari 335): keep it worthy of that.', 'والأرض مسجد وطهور (البخاري ٣٣٥)، فاحفظها لائقة بذلك.', 'La terre est lieu de prière et de purification (Boukhari 335) : garde-la digne de cela.')
                ] }
            ]
        },
        {
            id: 'water', icon: 'water_drop', title: t('Water', 'الماء', 'L’eau'),
            blocks: [
                { list: [
                    t('He ﷺ made wudu with a mudd (about two-thirds of a litre) and ghusl with up to five mudds (Bukhari 201).', 'كان ﷺ يتوضّأ بالمُدّ (نحو ثلثي لتر)، ويغتسل بالصاع إلى خمسة أمداد (البخاري ٢٠١).', 'Il ﷺ faisait ses ablutions avec un moudd (environ deux tiers de litre) et le grand lavage avec jusqu’à cinq moudds (Boukhari 201).'),
                    t('Do not urinate in still water that people bathe in (Bukhari 239).', 'لا يُبال في الماء الدائم ثم يُغتسل منه (البخاري ٢٣٩).', 'Ne pas uriner dans l’eau stagnante où l’on se lave (Boukhari 239).'),
                    t('Turn off the tap while you lather, fix the leak, water plants in the evening.', 'أغلق الصنبور وأنت تفرك، وأصلح التسرّب، واسقِ النبات مساءً.', 'Ferme le robinet en te savonnant, répare la fuite, arrose le soir.')
                ] }
            ]
        },
        {
            id: 'plant', icon: 'park', title: t('Planting and cleanliness', 'الغرس والنظافة', 'Planter et garder propre'),
            blocks: [
                H('“No Muslim plants a tree or sows a crop, and a bird, a person or an animal eats from it, but it is charity for him.”',
                    '«مَا مِنْ مُسْلِمٍ يَغْرِسُ غَرْسًا أَوْ يَزْرَعُ زَرْعًا فَيَأْكُلُ مِنْهُ طَيْرٌ أَوْ إِنْسَانٌ أَوْ بَهِيمَةٌ إِلَّا كَانَ لَهُ بِهِ صَدَقَةٌ».',
                    '« Aucun musulman ne plante un arbre ou ne sème, et qu’un oiseau, un homme ou une bête en mange, sans que ce soit pour lui une aumône. »',
                    t('Bukhari 2320', 'البخاري ٢٣٢٠', 'Boukhari 2320')),
                { list: [
                    t('Removing harm from the road is a branch of faith (Muslim 35); a man was forgiven for moving a thorny branch off a path (Bukhari 652).', 'إماطة الأذى عن الطريق شعبة من الإيمان (مسلم ٣٥)، وغُفر لرجل نحّى غصن شوك عن الطريق (البخاري ٦٥٢).', 'Ôter ce qui gêne du chemin est une branche de la foi (Mouslim 35) ; un homme fut pardonné pour avoir écarté une branche épineuse (Boukhari 652).'),
                    t('“Beware of the two things that bring curses”: relieving oneself in people’s path or shade (Muslim 269). Litter in a park today is the same harm.', '«اتَّقُوا اللَّعَّانَيْنِ»: الذي يتخلّى في طريق الناس أو ظلّهم (مسلم ٢٦٩). والقمامة في الحديقة اليوم من هذا الأذى.', '« Gardez-vous des deux choses qui attirent la malédiction » : se soulager sur le chemin ou à l’ombre des gens (Mouslim 269). Les déchets dans un parc aujourd’hui sont le même tort.'),
                    t('Protected land (hima): “There is no hima except for Allah and His Messenger” (Bukhari 2370) — land set aside for the common good, a root for nature reserves.', 'الحمى: «لَا حِمَى إِلَّا لِلَّهِ وَلِرَسُولِهِ» (البخاري ٢٣٧٠)، أرض تُحفظ للمصلحة العامة، وهي أصل للمحميات.', 'Les terres protégées (hima) : « Il n’y a de hima que pour Allah et Son Messager » (Boukhari 2370) — une terre réservée au bien commun, racine des réserves naturelles.')
                ] }
            ]
        },
        {
            id: 'today', icon: 'eco', title: t('Today', 'اليوم', 'Aujourd’hui'),
            blocks: [
                { check: { id: 'bia.today', items: [
                    { text: t('Wudu without letting the tap run', 'أتوضّأ دون ترك الصنبور مفتوحًا', 'Ablutions sans laisser couler le robinet') },
                    { text: t('Cook what we will eat, and keep the leftovers', 'أطبخ قدر ما نأكل وأحفظ الباقي', 'Cuisiner ce qu’on mangera, et garder les restes') },
                    { text: t('Pick up one piece of litter that is not mine', 'ألتقط قمامة ليست لي', 'Ramasser un déchet qui n’est pas à moi') },
                    { text: t('Water a plant or put out water for birds', 'أسقي نبتة أو أضع ماءً للطيور', 'Arroser une plante ou mettre de l’eau pour les oiseaux') },
                    { text: t('Turn off lights and devices I am not using', 'أطفئ الأضواء والأجهزة التي لا أستعملها', 'Éteindre lumières et appareils inutilisés') }
                ] } },
                { links: [{ href: '/ar-rifq-bil-hayawan/', icon: 'pets', label: t('Kindness to animals', 'الرفق بالحيوان', 'La bonté envers les animaux') }] }
            ]
        }
    ]
};

makeGuideApp('bia', DOC, { ar: 'الإسلام والبيئة', en: 'Islam and the environment', fr: 'L’islam et l’environnement' }, { saveProgress });
