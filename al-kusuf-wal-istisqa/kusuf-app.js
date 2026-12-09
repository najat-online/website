import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The eclipse prayer and the prayer for rain, with the duʿas of rain. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('When the sun or the moon is eclipsed, or the rain is held back, the Sunnah is to turn to Allah in prayer. Two prayers that come rarely, so they are easily forgotten.',
        'إذا كُسفت الشمس أو خُسف القمر، أو أُمسك المطر، فالسنة الفزع إلى الصلاة. صلاتان نادرتان، فسهل أن تُنسيا.',
        'Quand le soleil ou la lune s’éclipse, ou que la pluie se fait attendre, la Sunna est de se tourner vers Allah par la prière. Deux prières rares, donc vite oubliées.'),
    sections: [
        {
            id: 'kusuf', icon: 'brightness_4', title: t('The eclipse prayer', 'صلاة الكسوف', 'La prière de l’éclipse'),
            blocks: [
                H('“The sun and the moon are two of the signs of Allah. They are not eclipsed for anyone’s death or life. When you see that, call on Allah, say takbir, pray and give charity.”',
                    '«إِنَّ الشَّمْسَ وَالْقَمَرَ آيَتَانِ مِنْ آيَاتِ اللَّهِ، لَا يَنْخَسِفَانِ لِمَوْتِ أَحَدٍ وَلَا لِحَيَاتِهِ، فَإِذَا رَأَيْتُمْ ذَلِكَ فَادْعُوا اللَّهَ وَكَبِّرُوا وَصَلُّوا وَتَصَدَّقُوا».',
                    '« Le soleil et la lune sont deux signes d’Allah. Ils ne s’éclipsent pour la mort ni la vie de personne. Quand vous voyez cela, invoquez Allah, dites le takbir, priez et faites l’aumône. »',
                    t('Bukhari 1044 (ʿAʾisha)', 'البخاري ١٠٤٤ (عائشة)', 'Boukhari 1044 (ʿAʾicha)')),
                { steps: [
                    { title: t('Called “as-salatu jamiʿa”', 'يُنادى: الصلاة جامعة', 'On appelle « as-salatou jamiʿa »'), text: t('No adhan or iqama. Prayed in the mosque, in congregation, or alone at home.', 'بلا أذان ولا إقامة. في المسجد جماعة، أو منفردًا في البيت.', 'Sans adhan ni iqama. À la mosquée en assemblée, ou seul chez soi.') },
                    { title: t('Two rakʿas, two bowings in each', 'ركعتان، في كل ركعة ركوعان', 'Deux rakʿas, deux inclinaisons dans chacune'), text: t('Fatiha and a long surah, a long bowing, rise, then Fatiha and another surah, shorter, a second bowing, then the two prostrations. The second rakʿa the same, a little shorter.', 'الفاتحة وسورة طويلة، ثم ركوع طويل، ثم الرفع، ثم الفاتحة وسورة أقصر، ثم ركوع ثانٍ، ثم السجدتان. والركعة الثانية مثلها أقصر قليلًا.', 'La Fatiha et une longue sourate, une longue inclinaison, on se relève, puis la Fatiha et une sourate plus courte, une seconde inclinaison, puis les deux prosternations. La seconde rakʿa de même, un peu plus courte.') },
                    { title: t('Recited aloud', 'جهرًا', 'À voix haute'), text: t('He ﷺ recited aloud in it; the Malikis and Shafiʿis prefer it silent for the sun.', 'جهر فيها ﷺ؛ واستحب المالكية والشافعية الإسرار في كسوف الشمس.', 'Il ﷺ y a récité à voix haute ; les malikites et chafiʿites préfèrent le silence pour le soleil.') },
                    { title: t('Until it clears', 'حتى ينجلي', 'Jusqu’à ce qu’elle se dissipe'), text: t('Then the imam reminds the people. If it ends during the prayer, finish it lightly; if it ends before, there is nothing to make up.', 'ثم يعظ الإمام الناس. وإن انجلى في أثنائها أتمها خفيفة، وإن انجلى قبلها فلا قضاء.', 'Puis l’imam exhorte les gens. Si elle se dissipe pendant la prière, on l’achève légèrement ; si elle finit avant, rien à rattraper.') }
                ] },
                { p: t('Bowing twice in each rakʿa is the view of the Malikis, Shafiʿis and Hanbalis; the Hanafis pray it like any two rakʿas.', 'الركوعان في كل ركعة قول المالكية والشافعية والحنابلة، والحنفية يصلونها كسائر الركعتين.', 'Deux inclinaisons par rakʿa est l’avis des malikites, chafiʿites et hanbalites ; les hanafites la prient comme deux rakʿas ordinaires.') }
            ]
        },
        {
            id: 'istisqa', icon: 'water_drop', title: t('The prayer for rain', 'صلاة الاستسقاء', 'La prière pour la pluie'),
            blocks: [
                H('“The Prophet ﷺ went out to the prayer place to ask for rain. He faced the qibla, turned his cloak inside out, and prayed two rakʿas.”',
                    '«خَرَجَ النَّبِيُّ ﷺ إِلَى الْمُصَلَّى يَسْتَسْقِي، وَاسْتَقْبَلَ الْقِبْلَةَ، وَحَوَّلَ رِدَاءَهُ، وَصَلَّى رَكْعَتَيْنِ».',
                    '« Le Prophète ﷺ sortit vers le lieu de prière pour demander la pluie. Il fit face à la qibla, retourna son manteau, et pria deux rakʿas. »',
                    t('Bukhari 1012 (ʿAbdullah ibn Zayd)', 'البخاري ١٠١٢ (عبد الله بن زيد)', 'Boukhari 1012 (ʿAbdallah ibn Zayd)')),
                { list: [
                    t('Go out humbly, in plain clothes, after repenting, returning what was taken unjustly, and giving charity.', 'اخرج متواضعًا متبذلًا، بعد التوبة ورد المظالم والصدقة.', 'Sortez humblement, en habits simples, après le repentir, la restitution des torts et l’aumône.'),
                    t('Two rakʿas like the Eid prayer, with a sermon full of asking forgiveness, then the duʿa with hands raised high.', 'ركعتان كصلاة العيد، وخطبة يكثر فيها الاستغفار، ثم الدعاء مع المبالغة في رفع اليدين.', 'Deux rakʿas comme la prière de l’Aïd, avec un sermon plein de demandes de pardon, puis l’invocation les mains levées haut.'),
                    t('Turning the cloak is a hope that the drought will turn into rain.', 'وتحويل الرداء تفاؤل بتحوّل الجدب إلى خصب.', 'Retourner le manteau, c’est espérer que la sécheresse se change en pluie.'),
                    t('One may also simply ask in the Friday sermon, as he ﷺ did: «اللَّهُمَّ أَغِثْنَا» three times (Bukhari 1014).', 'ويجوز الاستسقاء في خطبة الجمعة كما فعل ﷺ: «اللَّهُمَّ أَغِثْنَا» ثلاثًا (البخاري ١٠١٤).', 'On peut aussi simplement demander pendant le sermon du vendredi, comme il ﷺ l’a fait : «اللَّهُمَّ أَغِثْنَا» trois fois (Boukhari 1014).')
                ] }
            ]
        },
        {
            id: 'rain', icon: 'rainy', title: t('When the rain comes', 'إذا نزل المطر', 'Quand la pluie vient'),
            blocks: [
                { steps: [
                    { title: t('As it falls', 'عند نزوله', 'Quand elle tombe'), text: t('«اللَّهُمَّ صَيِّبًا نَافِعًا» — O Allah, a beneficial rain (Bukhari 1032).', '«اللَّهُمَّ صَيِّبًا نَافِعًا» (البخاري ١٠٣٢).', '«اللَّهُمَّ صَيِّبًا نَافِعًا» — Ô Allah, une pluie bénéfique (Boukhari 1032).') },
                    { title: t('After it', 'بعده', 'Après'), text: t('«مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ» — We have been given rain by the grace and mercy of Allah, not by the stars (Bukhari 846).', '«مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ»، لا بنوء كذا (البخاري ٨٤٦).', '«مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ» — Nous avons reçu la pluie par la grâce et la miséricorde d’Allah, non par les astres (Boukhari 846).') },
                    { title: t('When there is too much', 'إذا كثر وخيف ضرره', 'Quand il y en a trop'), text: t('«اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا» — O Allah, around us and not upon us (Bukhari 1013).', '«اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا» (البخاري ١٠١٣).', '«اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا» — Ô Allah, autour de nous et non sur nous (Boukhari 1013).') }
                ] },
                { tip: t('Rain is a time when duʿa is answered: ask for what you need while it falls.', 'وقت نزول المطر من مواطن إجابة الدعاء: فاسأل حاجتك.', 'La pluie est un moment où l’invocation est exaucée : demandez ce dont vous avez besoin pendant qu’elle tombe.') },
                { links: [
                    { href: '/salat-al-idayn/', icon: 'diversity_2', label: t('The Eid prayer', 'صلاة العيد', 'La prière de l’Aïd') },
                    { href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Asking forgiveness', 'الاستغفار', 'Demander pardon') }
                ] }
            ]
        }
    ]
};

makeGuideApp('kusuf', DOC, { ar: 'الكسوف والاستسقاء', en: 'Eclipse and rain prayers', fr: 'Prières de l’éclipse et de la pluie' }, { saveProgress });
