import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// A Muslim at work and school: earning as worship, praying on time, Friday, fasting, honesty and halal work,
// rights of the worker and the employer, and colleagues. Hadith numbers checked in /api/hadith; Muslim is cited by
// its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Work and study done with a good intention are worship. The office, the classroom and the workshop are places to pray on time, keep trusts and show good character.',
        'العمل والدراسة بنية صالحة عبادة. والمكتب والفصل والورشة أماكن لأداء الصلاة في وقتها، وحفظ الأمانة، وحسن الخلق.',
        'Le travail et les études faits avec une bonne intention sont une adoration. Le bureau, la classe et l’atelier sont des lieux pour prier à l’heure, garder les dépôts et montrer un bon caractère.'),
    sections: [
        {
            id: 'earning', icon: 'work', title: t('Earning is worship', 'الكسب عبادة', 'Gagner sa vie est une adoration'),
            blocks: [
                H('“No one has ever eaten better food than what he eats from the work of his own hands, and the Prophet of Allah Dawud ate from the work of his hands.”', '«مَا أَكَلَ أَحَدٌ طَعَامًا قَطُّ خَيْرًا مِنْ أَنْ يَأْكُلَ مِنْ عَمَلِ يَدِهِ، وَإِنَّ نَبِيَّ اللَّهِ دَاوُدَ عَلَيْهِ السَّلَامُ كَانَ يَأْكُلُ مِنْ عَمَلِ يَدِهِ».', '« Personne n’a jamais mangé meilleure nourriture que celle qu’il mange du travail de ses mains, et le prophète d’Allah Dawoud mangeait du travail de ses mains. »',
                    t('Bukhari 2072 (al-Miqdam)', 'البخاري ٢٠٧٢ (المقدام)', 'Boukhari 2072 (al-Miqdam)')),
                { verse: [62, 10] },
                { verse: [28, 26] },
                { p: t('“Strong and trustworthy” is the Quran’s description of a good worker: skill and honesty together. Studying hard, for a student, is part of the same trust.',
                    '﴿الْقَوِيُّ الْأَمِينُ﴾ وصف القرآن للعامل الصالح: كفاءة وأمانة معًا. والاجتهاد في الدراسة للطالب من الأمانة نفسها.',
                    '« Fort et digne de confiance » : c’est ainsi que le Coran décrit le bon travailleur, compétence et honnêteté ensemble. Pour un étudiant, bien étudier fait partie du même dépôt.') }
            ]
        },
        {
            id: 'prayer', icon: 'schedule', title: t('Praying at work', 'الصلاة في العمل', 'Prier au travail'),
            blocks: [
                { verse: [4, 103] },
                { list: [
                    t('Each prayer has a window, often an hour or more: you rarely have to leave a meeting, only to plan it.', 'لكل صلاة وقت واسع غالبًا ساعة أو أكثر، فقلّما تحتاج أن تترك اجتماعًا، بل أن تخطّط له.', 'Chaque prière a une plage, souvent une heure ou plus : il faut rarement quitter une réunion, seulement la prévoir.'),
                    t('Any clean place is a mosque: “the earth has been made a place of prayer for me” (Bukhari 335). A corner, a meeting room, a car park.', 'وكل مكان طاهر مسجد: «وَجُعِلَتْ لِيَ الْأَرْضُ مَسْجِدًا» (البخاري ٣٣٥). زاوية، أو قاعة اجتماعات، أو موقف سيارات.', 'Tout lieu propre est une mosquée : « la terre a été faite pour moi lieu de prière » (Boukhari 335). Un coin, une salle de réunion, un parking.'),
                    t('Ask your employer or school calmly and early; most allow a few minutes, like any break.', 'استأذن صاحب العمل أو المدرسة بهدوء ومبكرًا، فأكثرهم يسمح بدقائق كأي استراحة.', 'Demandez à votre employeur ou école calmement et tôt ; la plupart accordent quelques minutes, comme toute pause.'),
                    t('Real need, such as a surgeon in an operation or an exam with no break: many scholars allow combining Dhuhr with ʿAsr or Maghrib with ʿIsha. Ibn ʿAbbas reported that the Prophet ﷺ combined in Madina “without fear or rain” so as not to burden his community (Muslim 705). Do not make it a habit.', 'عند الحاجة الحقيقية كجرّاح في عملية أو امتحان بلا استراحة: يجيز كثير من العلماء الجمع بين الظهر والعصر أو المغرب والعشاء، فقد روى ابن عباس أن النبي ﷺ جمع بالمدينة «مِنْ غَيْرِ خَوْفٍ وَلَا مَطَرٍ» لئلا يحرج أمته (مسلم ٧٠٥). ولا يُتخذ عادة.', 'En vrai besoin, comme un chirurgien en opération ou un examen sans pause : beaucoup de savants permettent de combiner Dhouhr et ʿAsr ou Maghrib et ʿIcha. Ibn ʿAbbas rapporte que le Prophète ﷺ combina à Médine « sans peur ni pluie » pour ne pas gêner sa communauté (Mouslim 705). N’en faites pas une habitude.'),
                    t('Wudu at a sink with socks on: wiping over socks (khuffs) is allowed for those who put them on in wudu.', 'والوضوء في المغسلة مع الجوارب: يجوز المسح على الجوربين لمن لبسهما على طهارة.', 'Les ablutions au lavabo avec des chaussettes : passer la main sur les chaussettes est permis à qui les a mises en état d’ablution.')
                ] },
                { links: [
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
                    { href: '/ittijah-al-qibla/', icon: 'explore', label: t('Qibla', 'اتجاه القبلة', 'Qibla') }] }
            ]
        },
        {
            id: 'friday', icon: 'mosque', title: t('Friday and Ramadan', 'الجمعة ورمضان', 'Le vendredi et le Ramadan'),
            blocks: [
                { verse: [62, 9] },
                { list: [
                    t('Jumuʿa is obligatory for men: take a longer lunch, swap hours, or work from a place near a mosque that day.', 'الجمعة واجبة على الرجال: خذ استراحة أطول، أو بادل ساعات العمل، أو اعمل يومها قرب مسجد.', 'La Joumouʿa est obligatoire pour les hommes : prenez une pause plus longue, échangez des heures, ou travaillez ce jour-là près d’une mosquée.'),
                    t('In Ramadan, fasting stays obligatory with work; plan the hardest tasks for the morning, and keep up your performance: it is part of the trust.', 'وفي رمضان يبقى الصيام واجبًا مع العمل، فاجعل الأعمال الشاقة صباحًا، وحافظ على جودة عملك فهي من الأمانة.', 'Pendant le Ramadan, le jeûne reste obligatoire avec le travail ; placez les tâches les plus dures le matin, et gardez votre efficacité : cela fait partie du dépôt.'),
                    t('Truly heavy work that makes fasting impossible on a given day: some scholars allow breaking that day and making it up, if no other work can be found.', 'والعمل الشاق حقًّا الذي يستحيل معه الصيام يومًا ما: أجاز بعض العلماء الفطر فيه والقضاء، إن لم يجد عملًا غيره.', 'Un travail vraiment pénible qui rend le jeûne impossible un jour donné : certains savants permettent de rompre ce jour-là et de rattraper, s’il n’y a pas d’autre travail.')
                ] },
                { links: [{ href: '/salat-al-jumua/', icon: 'mosque', label: t('Friday prayer', 'صلاة الجمعة', 'La prière du vendredi') }] }
            ]
        },
        {
            id: 'honesty', icon: 'verified', title: t('Honest work', 'العمل الحلال', 'Un travail honnête'),
            blocks: [
                H('“Whoever cheats us is not one of us.”', '«مَنْ غَشَّنَا فَلَيْسَ مِنَّا».', '« Celui qui nous trompe n’est pas des nôtres. »',
                    t('Muslim 101 (Abu Hurayra)', 'مسلم ١٠١ (أبو هريرة)', 'Mouslim 101 (Abou Hourayra)')),
                { verse: [83, 1, 3] },
                { list: [
                    t('Hours paid are hours owed: time stolen from work is like money stolen from a scale.', 'الساعات المدفوعة حق لصاحب العمل، والوقت المسروق من العمل كالمال المطفف في الميزان.', 'Les heures payées sont des heures dues : le temps volé au travail est comme l’argent volé sur la balance.'),
                    t('No bribes, no false sick days, no copying in exams, no taking the office’s things for home.', 'لا رشوة، ولا إجازة مرضية كاذبة، ولا غش في الامتحان، ولا أخذ أغراض العمل إلى البيت.', 'Pas de pots-de-vin, pas de faux arrêts maladie, pas de triche aux examens, pas de fournitures du bureau à la maison.'),
                    t('Work that is itself forbidden (selling alcohol, riba, gambling) is avoided; where part of a job is doubtful, ask a scholar and look for a way out.', 'ويُجتنب العمل المحرّم في ذاته (بيع الخمر، والربا، والقمار)، وما اشتبه بعضه فاسأل عالمًا وابحث عن مخرج.', 'Le travail interdit en soi (vente d’alcool, riba, jeux de hasard) s’évite ; quand une partie d’un emploi est douteuse, demandez à un savant et cherchez une issue.')
                ] },
                { links: [
                    { href: '/khatar-ar-riba/', icon: 'warning', label: t('Riba', 'خطر الربا', 'Le riba') },
                    { href: '/as-sidq-wal-ghish/', icon: 'verified', label: t('Honesty and cheating', 'الصدق والغش', 'Honnêteté et tromperie') }] }
            ]
        },
        {
            id: 'rights', icon: 'handshake', title: t('Worker and employer', 'العامل وصاحب العمل', 'Salarié et employeur'),
            blocks: [
                H('“Give the worker his wage before his sweat dries.”', '«أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ».', '« Donnez à l’ouvrier son salaire avant que sa sueur ne sèche. »',
                    t('Ibn Majah 2443 (Ibn ʿUmar), hasan by its chains', 'ابن ماجه ٢٤٤٣ (ابن عمر)، حسن بطرقه', 'Ibn Maja 2443 (Ibn ʿOmar), hasan par ses voies')),
                { verse: [17, 34] },
                { list: [
                    t('Keep the contract and its confidentiality, even after you leave.', 'أوفِ بالعقد وسرّيته، ولو بعد أن تترك العمل.', 'Respectez le contrat et sa confidentialité, même après votre départ.'),
                    t('As a manager: pay on time, do not load anyone beyond his strength, and be fair between staff.', 'وإن كنت مديرًا: ادفع في الوقت، ولا تحمّل أحدًا فوق طاقته، واعدل بين الموظفين.', 'Comme responsable : payez à temps, ne chargez personne au-delà de ses forces, et soyez juste entre les employés.')
                ] }
            ]
        },
        {
            id: 'colleagues', icon: 'groups', title: t('Colleagues and classmates', 'الزملاء', 'Collègues et camarades'),
            blocks: [
                { list: [
                    t('Greet, smile, help: good character is the best daʿwa, and many will know Islam only through you.', 'سلّم، وابتسم، وأعِن: فحسن الخلق خير دعوة، وكثيرون لن يعرفوا الإسلام إلا منك.', 'Saluez, souriez, aidez : le bon caractère est la meilleure daʿwa, et beaucoup ne connaîtront l’islam qu’à travers vous.'),
                    t('Decline alcohol and what is forbidden politely, with no lecture; offer to bring something else to the celebration.', 'اعتذر عن الخمر والمحرّم بلطف دون وعظ، واعرض أن تحضر شيئًا آخر للمناسبة.', 'Déclinez l’alcool et l’interdit poliment, sans sermon ; proposez d’apporter autre chose à la fête.'),
                    t('Keep professional limits with the other sex: no seclusion, a respectful tone, and modest dress.', 'والتزم حدود المهنة مع الجنس الآخر: لا خلوة، وكلام محترم، ولباس ساتر.', 'Gardez des limites professionnelles avec l’autre sexe : pas d’isolement, un ton respectueux, une tenue pudique.'),
                    t('Avoid gossip about the boss and colleagues: backbiting at work is still backbiting.', 'اجتنب الحديث عن المدير والزملاء في غيبتهم، فالغيبة في العمل غيبة.', 'Évitez les commérages sur le chef et les collègues : la médisance au travail reste de la médisance.')
                ] },
                { links: [{ href: '/al-amana-wal-ahd/', icon: 'verified_user', label: t('Trust and promises', 'الأمانة والوفاء', 'Confiance et promesses') }, { href: '/amal-al-mara/', icon: 'work_outline', label: t('A woman working', 'عمل المرأة', 'Le travail de la femme') }, 
                    { href: '/muamalat-ghayr-al-muslimin/', icon: 'diversity_3', label: t('Dealing with non-Muslims', 'معاملة غير المسلمين', 'Relations avec les non-musulmans') },
                    { href: '/al-amal-was-say/', icon: 'work', label: t('Work and striving', 'العمل والسعي', 'Le travail et l’effort') },
                    { href: '/adiyat-al-amal-wad-dirasa/', icon: 'school', label: t('Duas for work and study', 'أدعية العمل والدراسة', 'Invocations pour le travail et les études') }] }
            ]
        }
    ]
};

makeGuideApp('work', DOC, { ar: 'المسلم في العمل والدراسة', en: 'At work and school', fr: 'Au travail et à l’école' }, { saveProgress });
