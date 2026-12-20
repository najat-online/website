import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Adornment rulings: the principle (beauty is loved; changing Allah's creation is not), then the common questions:
// tattoos, plucking, the beard, dyeing hair and black dye, nails and nail polish with wudu, perfume for women,
// imitating the other sex, gold and silk for men, cosmetic surgery. The agreed rulings with the main differences.
// Hadith numbers checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Say: who has forbidden the adornment of Allah which He brought forth for His servants?” (7:32). Beauty is loved; what is forbidden is short and clear.',
        '﴿قُلْ مَنْ حَرَّمَ زِينَةَ اللَّهِ الَّتِي أَخْرَجَ لِعِبَادِهِ﴾ (الأعراف ٣٢). الجمال محبوب، والمحرّم قليل واضح.',
        '« Dis : qui a interdit la parure d’Allah qu’Il a produite pour Ses serviteurs ? » (7:32). La beauté est aimée ; l’interdit est court et clair.'),
    sections: [
        {
            id: 'rule', icon: 'balance', title: t('The principle', 'الأصل', 'Le principe'),
            blocks: [
                { verse: [7, 32] },
                H('“Allah has cursed the women who tattoo and ask to be tattooed, who pluck the eyebrows, and who file the teeth for beauty, changing the creation of Allah.”', '«لَعَنَ اللَّهُ الْوَاشِمَاتِ وَالْمُسْتَوْشِمَاتِ، وَالْمُتَنَمِّصَاتِ وَالْمُتَفَلِّجَاتِ لِلْحُسْنِ، الْمُغَيِّرَاتِ خَلْقَ اللَّهِ».', '« Allah a maudit celles qui tatouent et se font tatouer, qui s’épilent les sourcils, et qui écartent leurs dents par coquetterie, changeant la création d’Allah. »',
                    t('Bukhari 5931 (Ibn Masʿud)', 'البخاري ٥٩٣١ (ابن مسعود)', 'Boukhari 5931 (Ibn Masʿoud)')),
                { p: t('The rule: adornment is allowed unless it permanently changes Allah’s creation for vanity, imitates the other sex, deceives, harms, or is displayed to those it should not be.',
                    'القاعدة: الزينة مباحة إلا ما غيّر خلق الله تغييرًا دائمًا للتجمّل، أو كان تشبّهًا بالجنس الآخر، أو تدليسًا، أو ضررًا، أو إبداءً لمن لا تحل له.',
                    'La règle : la parure est permise sauf si elle change durablement la création d’Allah par coquetterie, imite l’autre sexe, trompe, nuit, ou est montrée à ceux qui ne doivent pas la voir.') }
            ]
        },
        {
            id: 'qa', icon: 'help', title: t('Common questions', 'أسئلة شائعة', 'Questions fréquentes'),
            blocks: [
                { qa: [
                    { q: t('Tattoos', 'الوشم', 'Les tatouages'), a: t('A permanent tattoo is forbidden by the hadith above, for men and women. Henna and temporary designs that wash off are allowed. One who had a tattoo before knowing, or before Islam, repents; removing it is required only if it causes no harm, and wudu and ghusl are valid with it.', 'الوشم الدائم محرّم بالحديث السابق للرجال والنساء. والحناء والرسوم المؤقتة التي تزول جائزة. ومن وُشم قبل العلم أو قبل الإسلام تاب، ولا تجب إزالته إن كان فيها ضرر، ووضوؤه وغسله صحيحان.', 'Le tatouage permanent est interdit par le hadith ci-dessus, aux hommes comme aux femmes. Le henné et les dessins temporaires qui partent sont permis. Celui qui s’est fait tatouer avant de savoir, ou avant l’islam, se repent ; l’enlever n’est requis que si cela ne nuit pas, et ses ablutions et son ghousl sont valides.') },
                    { q: t('Plucking the eyebrows', 'النمص', 'L’épilation des sourcils'), a: t('Removing or thinning the eyebrows for beauty is the namas cursed in the hadith. Many scholars allow removing hair between the brows, and treating what is truly abnormal. Other facial hair on a woman (moustache, beard) may be removed.', 'إزالة شعر الحاجبين أو ترقيقهما للتجمّل هو النمص الملعون. وأجاز كثير من العلماء إزالة ما بين الحاجبين، وعلاج ما خرج عن المعتاد. ولها أن تزيل ما ينبت في وجهها من شارب أو لحية.', 'Enlever ou affiner les sourcils par coquetterie est le namas maudit par le hadith. Beaucoup de savants permettent d’enlever les poils entre les sourcils et de traiter ce qui est vraiment anormal. Les autres poils du visage chez la femme (moustache, barbe) peuvent être enlevés.') },
                    { q: t('The beard', 'اللحية', 'La barbe'), a: t('“Differ from the polytheists: let the beard grow and trim the moustache” (Bukhari 5892). Most scholars hold that shaving the beard is not allowed; trimming what is very long is allowed by many, as Ibn ʿUmar took what exceeded a fist.', '«خَالِفُوا الْمُشْرِكِينَ، وَفِّرُوا اللِّحَى، وَأَحْفُوا الشَّوَارِبَ» (البخاري ٥٨٩٢). وعلى قول الجمهور لا يجوز حلق اللحية، وأجاز كثيرون الأخذ مما طال جدًّا، وكان ابن عمر يأخذ ما زاد على القبضة.', '« Distinguez-vous des polythéistes : laissez pousser la barbe et taillez la moustache » (Boukhari 5892). La plupart des savants tiennent que se raser la barbe n’est pas permis ; beaucoup autorisent à tailler ce qui est très long, Ibn ʿOmar coupant ce qui dépassait une poignée.') },
                    { q: t('Dyeing grey hair', 'صبغ الشيب', 'Teindre les cheveux blancs'), a: t('Dyeing grey hair is recommended: “the Jews and Christians do not dye, so differ from them” (Bukhari 5899). Henna, katam, brown and other colours are fine. Pure black was forbidden by many scholars because of a hadith in Muslim (2102); some allowed it, especially between husband and wife.', 'صبغ الشيب مستحب: «إِنَّ الْيَهُودَ وَالنَّصَارَى لَا يَصْبُغُونَ فَخَالِفُوهُمْ» (البخاري ٥٨٩٩). والحناء والكتم والبني وغيرها جائزة. والسواد الخالص منعه كثير من العلماء لحديث مسلم (٢١٠٢)، وأجازه بعضهم وخاصة للزوجين.', 'Teindre les cheveux blancs est recommandé : « les juifs et les chrétiens ne teignent pas, alors distinguez-vous d’eux » (Boukhari 5899). Henné, katam, brun et autres couleurs conviennent. Le noir pur est interdit par beaucoup de savants selon un hadith de Mouslim (2102) ; certains l’ont permis, surtout entre époux.') },
                    { q: t('Nail polish and wudu', 'طلاء الأظافر والوضوء', 'Le vernis et les ablutions'), a: t('Ordinary nail polish forms a layer that stops water reaching the nail, so wudu is not valid over it: remove it before wudu. Henna leaves only a colour and does not prevent wudu. "Breathable" polishes are disputed; take care. Long nails go against the fitra: cut them.', 'طلاء الأظافر المعتاد طبقة تمنع وصول الماء، فلا يصح الوضوء معه، فأزيليه قبل الوضوء. والحناء لون لا يمنع. والطلاء «المسامي» مختلف فيه فاحتاطي. وإطالة الأظافر خلاف الفطرة فقصّيها.', 'Le vernis ordinaire forme une couche qui empêche l’eau d’atteindre l’ongle, donc les ablutions ne sont pas valides par-dessus : enlevez-le avant. Le henné ne laisse qu’une couleur et n’empêche pas les ablutions. Les vernis « respirants » sont discutés ; soyez prudente. Les ongles longs vont contre la fitra : coupez-les.') },
                    { q: t('Perfume for women', 'تعطّر المرأة', 'Le parfum pour les femmes'), a: t('A woman perfumes herself at home, for her husband and among women. Going out perfumed so that men notice it is forbidden: “if a woman puts on perfume and passes by people so they smell it, she is such-and-such” (Abu Dawud 4173).', 'تتعطّر المرأة في بيتها ولزوجها وبين النساء. ويحرم خروجها متعطّرة ليجد الرجال ريحها: «إِذَا اسْتَعْطَرَتِ الْمَرْأَةُ فَمَرَّتْ عَلَى الْقَوْمِ لِيَجِدُوا رِيحَهَا فَهِيَ كَذَا وَكَذَا» (أبو داود ٤١٧٣).', 'La femme se parfume chez elle, pour son mari et entre femmes. Sortir parfumée pour que les hommes le remarquent est interdit : « si une femme se parfume et passe près des gens pour qu’ils sentent son odeur, elle est ceci et cela » (Abou Daoud 4173).') },
                    { q: t('Imitating the other sex', 'التشبّه بالجنس الآخر', 'Imiter l’autre sexe'), a: t('“The Messenger of Allah ﷺ cursed men who imitate women and women who imitate men” (Bukhari 5885): in dress, adornment and manner that are particular to the other sex in your culture.', '«لَعَنَ رَسُولُ اللَّهِ ﷺ الْمُتَشَبِّهِينَ مِنَ الرِّجَالِ بِالنِّسَاءِ، وَالْمُتَشَبِّهَاتِ مِنَ النِّسَاءِ بِالرِّجَالِ» (البخاري ٥٨٨٥)، في اللباس والزينة والهيئة الخاصة بالجنس الآخر في عرف بلدك.', '« Le Messager d’Allah ﷺ a maudit les hommes qui imitent les femmes et les femmes qui imitent les hommes » (Boukhari 5885) : dans les vêtements, la parure et les manières propres à l’autre sexe dans votre culture.') },
                    { q: t('Gold and silk for men', 'الذهب والحرير للرجال', 'L’or et la soie pour les hommes'), a: t('Gold and natural silk are allowed for women and forbidden for men. A silver ring is the Sunnah for men; other metals are allowed by most scholars.', 'الذهب والحرير الطبيعي حلال للنساء حرام على الرجال. وخاتم الفضة سنة للرجل، وغيره من المعادن جائز عند أكثر العلماء.', 'L’or et la soie naturelle sont permis aux femmes et interdits aux hommes. La bague en argent est la Sunna pour l’homme ; les autres métaux sont permis selon la plupart des savants.') },
                    { q: t('Cosmetic surgery', 'جراحة التجميل', 'La chirurgie esthétique'), a: t('Surgery to treat a defect, an injury or a deformity is allowed. Surgery only to change a normal feature for beauty is changing Allah’s creation and is not allowed in the view of the fiqh councils.', 'الجراحة لعلاج عيب أو إصابة أو تشوّه جائزة، والجراحة لتغيير خلقة معتادة لمجرد التجمّل من تغيير خلق الله، ولا تجوز في قرارات المجامع الفقهية.', 'La chirurgie pour traiter un défaut, une blessure ou une malformation est permise. Celle qui ne vise qu’à changer un trait normal par coquetterie est un changement de la création d’Allah et n’est pas permise selon les conseils de fiqh.') }
                ] }
            ]
        },
        {
            id: 'fitra', icon: 'spa', title: t('The fitra', 'سنن الفطرة', 'La fitra'),
            blocks: [
                { list: [
                    t('Five are of the fitra: circumcision, removing the pubic hair, trimming the moustache, cutting the nails and plucking the armpits (Bukhari 5889).', 'خمس من الفطرة: الختان، والاستحداد، وقص الشارب، وتقليم الأظفار، ونتف الإبط (البخاري ٥٨٨٩).', 'Cinq choses relèvent de la fitra : la circoncision, l’épilation du pubis, tailler la moustache, couper les ongles et épiler les aisselles (Boukhari 5889).'),
                    t('Do not leave them more than forty days.', 'ولا تُترك أكثر من أربعين يومًا.', 'Ne les laissez pas plus de quarante jours.'),
                    t('Siwak, clean clothes, and a good scent are part of the Sunnah.', 'والسواك ونظافة الثياب والطيب من السنة.', 'Le siwak, des vêtements propres et une bonne odeur font partie de la Sunna.')
                ] },
                { links: [
                    { href: '/adab-al-libas/', icon: 'checkroom', label: t('Clothing', 'آداب اللباس', 'Le vêtement') },
                    { href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') },
                    { href: '/al-jism-war-riyada/', icon: 'fitness_center', label: t('Body and sport', 'الجسد والرياضة', 'Le corps et le sport') }] }
            ]
        }
    ]
};

makeGuideApp('adorn', DOC, { ar: 'أحكام الزينة', en: 'Adornment rulings', fr: 'Règles de la parure' }, { saveProgress });
