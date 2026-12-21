import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Menstruation and postnatal bleeding: what they are, what is set aside and what is made up, what remains
// allowed, istihada, and purification. The agreed rulings, with the main difference noted. Hadith numbers checked
// in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Menstruation is “something Allah has written for the daughters of Adam” (Bukhari 294): not an impurity of the person, not a punishment. A few rulings change during it, and the bond with Allah stays.',
        'الحيض «شَيْءٌ كَتَبَهُ اللَّهُ عَلَى بَنَاتِ آدَمَ» (البخاري ٢٩٤): ليس نجاسة للمرأة ولا عقوبة. تتغيّر فيه أحكام قليلة، وتبقى الصلة بالله.',
        'Les règles sont « une chose qu’Allah a prescrite aux filles d’Adam » (Boukhari 294) : ni une impureté de la personne, ni une punition. Quelques règles changent, et le lien avec Allah demeure.'),
    sections: [
        {
            id: 'what', icon: 'info', title: t('What they are', 'ما هما', 'Ce que c’est'),
            blocks: [
                { verse: [2, 222, 222] },
                { list: [
                    t('Hayd: the monthly bleeding. Most scholars set no fixed minimum or maximum for the cycle beyond what is usual for each woman.', 'الحيض: الدم الذي يعتاد المرأة كل شهر، والمعتبر عادة كل امرأة.', 'Le hayd : le saignement mensuel ; on se réfère à l’habitude de chaque femme.'),
                    t('Nifas: the bleeding after childbirth. “Women in nifas would sit forty days” (Abu Dawud 311, graded hasan); if it stops earlier, she purifies herself and prays.', 'النفاس: الدم بعد الولادة، و«كَانَتِ النُّفَسَاءُ تَجْلِسُ عَلَى عَهْدِ رَسُولِ اللَّهِ ﷺ أَرْبَعِينَ يَوْمًا» (أبو داود ٣١١، وحسّنه)، وإن طهرت قبلها اغتسلت وصلّت.', 'Le nifas : le saignement après l’accouchement. « Les femmes en nifas restaient quarante jours » (Abou Daoud 311, jugé hasan) ; s’il s’arrête plus tôt, elle se purifie et prie.')
                ] }
            ]
        },
        {
            id: 'set', icon: 'pause_circle', title: t('Set aside, and made up', 'ما يُترك وما يُقضى', 'Ce qu’on suspend, et ce qu’on rattrape'),
            blocks: [
                H('ʿAʾisha was asked why a menstruating woman makes up the fast and not the prayer. She said: “That happened to us, and we were commanded to make up the fast, and we were not commanded to make up the prayer.”',
                    'سُئلت عائشة: ما بال الحائض تقضي الصوم ولا تقضي الصلاة؟ فقالت: «كَانَ يُصِيبُنَا ذَلِكَ فَنُؤْمَرُ بِقَضَاءِ الصَّوْمِ وَلَا نُؤْمَرُ بِقَضَاءِ الصَّلَاةِ».',
                    'On demanda à ʿAïcha pourquoi la femme réglée rattrape le jeûne et non la prière. Elle dit : « Cela nous arrivait, et on nous ordonnait de rattraper le jeûne, et non la prière. »',
                    t('Muslim 335', 'مسلم ٣٣٥', 'Mouslim 335')),
                { list: [
                    t('The prayer: left, and not made up.', 'الصلاة: تُترك ولا تُقضى.', 'La prière : suspendue, et non rattrapée.'),
                    t('Fasting: left, and made up after Ramadan.', 'الصوم: يُترك ويُقضى بعد رمضان.', 'Le jeûne : suspendu, et rattrapé après le Ramadan.'),
                    t('Tawaf around the Kaʿba: “Do all that the pilgrim does, except the tawaf until you are pure” (Bukhari 305).', 'الطواف بالبيت: «افْعَلِي مَا يَفْعَلُ الْحَاجُّ، غَيْرَ أَنْ لَا تَطُوفِي بِالْبَيْتِ حَتَّى تَطْهُرِي» (البخاري ٣٠٥).', 'Le tawaf autour de la Kaʿba : « Fais tout ce que fait le pèlerin, sauf le tawaf jusqu’à ta purification » (Boukhari 305).'),
                    t('Intercourse (2:222); and divorce during it is forbidden (Bukhari 5251).', 'الجماع (البقرة: ٢٢٢)، ويحرم الطلاق فيه (البخاري ٥٢٥١).', 'Les rapports (2:222) ; et le divorce pendant cette période est interdit (Boukhari 5251).')
                ] }
            ]
        },
        {
            id: 'allowed', icon: 'check_circle', title: t('What remains', 'ما يبقى لها', 'Ce qui reste'),
            blocks: [
                H('ʿAʾisha said: “The Prophet ﷺ would recline in my lap while I was menstruating, and recite the Quran.”',
                    'قالت عائشة: «كَانَ النَّبِيُّ ﷺ يَتَّكِئُ فِي حَجْرِي وَأَنَا حَائِضٌ، ثُمَّ يَقْرَأُ الْقُرْآنَ».',
                    'ʿAïcha dit : « Le Prophète ﷺ s’appuyait sur mes genoux alors que j’étais réglée, puis récitait le Coran. »',
                    t('Bukhari 297', 'البخاري ٢٩٧', 'Boukhari 297')),
                { list: [
                    t('All dhikr, duʿa, istighfar and blessings on the Prophet ﷺ, and the morning and evening adhkar.', 'الذكر كله، والدعاء، والاستغفار، والصلاة على النبي ﷺ، وأذكار الصباح والمساء.', 'Tout le dhikr, l’invocation, la demande de pardon, la prière sur le Prophète ﷺ, et les adhkar du matin et du soir.'),
                    t('Listening to the Quran, learning, and charity.', 'الاستماع إلى القرآن، وطلب العلم، والصدقة.', 'Écouter le Coran, apprendre, et faire l’aumône.'),
                    t('“Your menstruation is not in your hand” (Muslim 298): she may hand things, cook, touch and be touched.', '«إِنَّ حَيْضَتَكِ لَيْسَتْ فِي يَدِكِ» (مسلم ٢٩٨): تناول، وتطبخ، وتلامس.', '« Tes règles ne sont pas dans ta main » (Mouslim 298) : elle peut tendre les choses, cuisiner, toucher et être touchée.')
                ] },
                { tip: t('Reciting the Quran from memory and touching the mushaf: the scholars differ. Many forbid touching the mushaf; some allow reciting, especially for a teacher, a student or one who fears forgetting. Follow a scholar you trust.', 'قراءة القرآن عن ظهر قلب ومسّ المصحف: فيهما خلاف بين العلماء؛ فالأكثر على منع مسّ المصحف، وأجاز بعضهم القراءة، ولا سيما للمعلّمة والطالبة ومن تخشى النسيان. فاتّبعي من تثقين بعلمه.', 'Réciter le Coran de mémoire et toucher le mushaf : les savants divergent. Beaucoup interdisent de toucher le mushaf ; certains permettent la récitation, surtout pour l’enseignante, l’étudiante ou celle qui craint d’oublier. Suis un savant de confiance.') }
            ]
        },
        {
            id: 'istihada', icon: 'water_drop', title: t('Istihada', 'الاستحاضة', 'L’istihada'),
            blocks: [
                H('Fatima bint Abi Hubaysh said: “I bleed continuously and am not pure; shall I leave the prayer?” He said: “No, that is a vein, not menstruation. When your period comes, leave the prayer; when it goes, wash the blood from yourself and pray.”',
                    'قالت فاطمة بنت أبي حبيش: إني امرأة أُستحاض فلا أطهر، أفأدع الصلاة؟ فقال: «لَا، إِنَّمَا ذَلِكِ عِرْقٌ وَلَيْسَ بِالْحَيْضَةِ، فَإِذَا أَقْبَلَتِ الْحَيْضَةُ فَدَعِي الصَّلَاةَ، وَإِذَا أَدْبَرَتْ فَاغْسِلِي عَنْكِ الدَّمَ وَصَلِّي».',
                    'Fatima bint Abi Houbaych dit : « Je saigne sans cesse et ne suis jamais pure ; dois-je laisser la prière ? » Il dit : « Non, c’est une veine, non les règles. Quand tes règles viennent, laisse la prière ; quand elles partent, lave le sang et prie. »',
                    t('Bukhari 306', 'البخاري ٣٠٦', 'Boukhari 306')),
                { p: t('Bleeding outside her usual days is istihada: she prays and fasts, making wudu for each prayer once its time has come.', 'والدم في غير أيام عادتها استحاضة: تصلّي وتصوم، وتتوضّأ لكل صلاة بعد دخول وقتها.', 'Le saignement hors de ses jours habituels est une istihada : elle prie et jeûne, en faisant ses ablutions pour chaque prière une fois son heure venue.') }
            ]
        },
        {
            id: 'ghusl', icon: 'shower', title: t('Purification', 'الطهر والغسل', 'La purification'),
            blocks: [
                { steps: [
                    { title: t('The sign of purity', 'علامة الطهر', 'Le signe de pureté'), text: t('The bleeding stops: dryness, or the white discharge.', 'انقطاع الدم: الجفاف، أو القصّة البيضاء.', 'L’arrêt du saignement : la sécheresse, ou les pertes blanches.') },
                    { title: t('The ghusl', 'الغسل', 'Le ghusl'), text: t('Intention, then water over the whole body, as in the ghusl of janaba.', 'النية، ثم تعميم الجسد بالماء، كغسل الجنابة.', 'L’intention, puis l’eau sur tout le corps, comme le ghusl de janaba.') },
                    { title: t('The prayer of that time', 'صلاة الوقت', 'La prière du moment'), text: t('If she becomes pure before a prayer’s time ends, she prays it.', 'إن طهرت قبل خروج وقت صلاة صلّتها.', 'Si elle devient pure avant la fin du temps d’une prière, elle la prie.') }
                ] },
                { links: [{ href: '/hajj-al-mara/', icon: 'mosque', label: t('Hajj and Umrah for women', 'حج المرأة وعمرتها', 'Hajj et ʿOmra pour les femmes') }, { href: '/daftar-al-hayd/', icon: 'event_note', label: t('Period log', 'دفتر الحيض', 'Carnet des règles') }, 
                    { href: '/at-tahara/', icon: 'clean_hands', label: t('Purity', 'الطهارة', 'La purification') },
                    { href: '/al-mara-fil-islam/', icon: 'woman', label: t('Women in Islam', 'المرأة في الإسلام', 'La femme en islam') }
                ] }
            ]
        }
    ]
};

makeGuideApp('hayd', DOC, { ar: 'أحكام الحيض والنفاس', en: 'Menstruation and nifas', fr: 'Les règles et le nifas' }, { saveProgress });
