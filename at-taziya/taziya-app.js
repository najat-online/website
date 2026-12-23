import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Consoling the bereaved: what to say to them and what they say, patience at the first shock, food for the
// family, mourning (three days, four months and ten for a widow), and what to avoid. Hadith numbers checked in
// /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Consoling is standing beside someone in the hardest hour: a few true words, a hand that helps, and a duʿa for the one who left and the ones who stay.',
        'التعزية وقوف إلى جانب أخيك في أصعب ساعة: كلمات صادقة قليلة، ويد تعين، ودعاء للراحل ولمن بقي.',
        'Présenter ses condoléances, c’est se tenir près de quelqu’un à l’heure la plus dure : quelques mots vrais, une main qui aide, et une invocation pour celui qui est parti et ceux qui restent.'),
    sections: [
        {
            id: 'say', icon: 'record_voice_over', title: t('What to say', 'ماذا تقول', 'Que dire'),
            blocks: [
                H('He ﷺ sent word to his daughter whose child was dying: “To Allah belongs what He took and to Him belongs what He gave, and everything with Him has a set term; so let her be patient and hope for the reward.”', 'أرسل ﷺ إلى ابنته وابنها في الموت: «إِنَّ لِلَّهِ مَا أَخَذَ، وَلَهُ مَا أَعْطَى، وَكُلٌّ عِنْدَهُ بِأَجَلٍ مُسَمًّى، فَلْتَصْبِرْ وَلْتَحْتَسِبْ».', 'Il ﷺ fit dire à sa fille dont l’enfant mourait : « À Allah appartient ce qu’Il a pris et ce qu’Il a donné, et toute chose a auprès de Lui un terme fixé ; qu’elle soit patiente et espère la récompense. »',
                    t('Bukhari 1284 (Usama ibn Zayd)', 'البخاري ١٢٨٤ (أسامة بن زيد)', 'Boukhari 1284 (Oussama ibn Zayd)')),
                { list: [
                    t('“May Allah make your reward great, give you patience and forgive your dead.” Short and sincere is best.', '«أعظم الله أجرك، وأحسن عزاءك، وغفر لميتك». والقليل الصادق أحسن.', '« Qu’Allah rende ta récompense immense, te donne la patience et pardonne à ton défunt. » Court et sincère vaut mieux.'),
                    t('Say something good you knew of the one who died: it comforts, and it is a testimony.', 'اذكر خيرًا عرفته عن الميت، ففيه سلوى وشهادة.', 'Dites un bien que vous connaissiez du défunt : cela console, et c’est un témoignage.'),
                    t('Then listen. Silence beside someone is also consolation.', 'ثم أنصت، فالصمت بجانب أخيك عزاء أيضًا.', 'Puis écoutez. Le silence à côté de quelqu’un console aussi.')
                ] }
            ]
        },
        {
            id: 'bereaved', icon: 'favorite', title: t('For the one who grieves', 'لصاحب المصيبة', 'Pour celui qui est en deuil'),
            blocks: [
                { verse: [2, 155, 157] },
                H('“No Muslim is struck by a calamity and says what Allah commanded — We belong to Allah and to Him we return; O Allah, reward me in my calamity and replace it for me with something better — but Allah replaces it for him with something better.”', '«مَا مِنْ مُسْلِمٍ تُصِيبُهُ مُصِيبَةٌ فَيَقُولُ مَا أَمَرَهُ اللَّهُ: إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ، اللَّهُمَّ أْجُرْنِي فِي مُصِيبَتِي وَأَخْلِفْ لِي خَيْرًا مِنْهَا، إِلَّا أَخْلَفَ اللَّهُ لَهُ خَيْرًا مِنْهَا».', '« Aucun musulman frappé d’un malheur ne dit ce qu’Allah a ordonné — Nous sommes à Allah et c’est vers Lui que nous retournons ; ô Allah, récompense-moi dans mon malheur et donne-moi mieux à la place — sans qu’Allah ne lui donne mieux à la place. »',
                    t('Muslim 918 (Umm Salama)', 'مسلم ٩١٨ (أم سلمة)', 'Mouslim 918 (Oumm Salama)')),
                H('He ﷺ passed a woman weeping at a grave and said: “Fear Allah and be patient.” … Later he said: “Patience is at the first blow.”', 'مرّ ﷺ بامرأة تبكي عند قبر فقال: «اتَّقِي اللَّهَ وَاصْبِرِي»… ثم قال: «إِنَّمَا الصَّبْرُ عِنْدَ الصَّدْمَةِ الْأُولَى».', 'Il ﷺ passa près d’une femme qui pleurait sur une tombe et dit : « Crains Allah et sois patiente. » … Puis il dit : « La patience, c’est au premier choc. »',
                    t('Bukhari 1283 (Anas)', 'البخاري ١٢٨٣ (أنس)', 'Boukhari 1283 (Anas)')),
                { p: t('Tears are a mercy, not impatience: the Prophet ﷺ wept for his son Ibrahim and said “The eye weeps and the heart grieves, and we say only what pleases our Lord” (Bukhari 1303).',
                    'والدمع رحمة لا جزع: بكى النبي ﷺ على ابنه إبراهيم وقال: «إِنَّ الْعَيْنَ تَدْمَعُ، وَالْقَلْبَ يَحْزَنُ، وَلَا نَقُولُ إِلَّا مَا يَرْضَى رَبُّنَا» (البخاري ١٣٠٣).',
                    'Les larmes sont une miséricorde, non de l’impatience : le Prophète ﷺ pleura son fils Ibrahim et dit « L’œil pleure et le cœur s’attriste, et nous ne disons que ce qui agrée notre Seigneur » (Boukhari 1303).') }
            ]
        },
        {
            id: 'help', icon: 'restaurant', title: t('Help that counts', 'العون الحقيقي', 'L’aide qui compte'),
            blocks: [
                H('When news came of Jaʿfar’s death, he ﷺ said: “Make food for the family of Jaʿfar, for something has come to them that keeps them busy.”', 'لمّا جاء نعي جعفر قال ﷺ: «اصْنَعُوا لِآلِ جَعْفَرٍ طَعَامًا، فَإِنَّهُ قَدْ أَتَاهُمْ أَمْرٌ شَغَلَهُمْ».', 'Quand vint la nouvelle de la mort de Jaʿfar, il ﷺ dit : « Préparez de la nourriture pour la famille de Jaʿfar, car il leur est arrivé ce qui les occupe. »',
                    t('Abu Dawud 3132 (ʿAbd Allah ibn Jaʿfar)', 'أبو داود ٣١٣٢ (عبد الله بن جعفر)', 'Abou Daoud 3132 (ʿAbd Allah ibn Jaʿfar)')),
                { list: [
                    t('Neighbours and relatives feed the family; the family is not burdened with feeding guests.', 'الجيران والأقارب يطعمون أهل الميت، ولا يُثقل أهل الميت بإطعام المعزّين.', 'Voisins et proches nourrissent la famille ; on n’alourdit pas la famille en la faisant nourrir les visiteurs.'),
                    t('Take a task: the children, the paperwork, the debts to be listed, the will to be read.', 'تولَّ عملًا: الأولاد، أو الأوراق، أو حصر الديون، أو قراءة الوصية.', 'Prenez une tâche : les enfants, les papiers, la liste des dettes, la lecture du testament.'),
                    t('Pray the funeral prayer, follow the burial, and pray for the dead after it.', 'صلِّ الجنازة، واتبعها إلى الدفن، وادعُ للميت بعده.', 'Faites la prière funéraire, suivez l’enterrement, et priez pour le défunt ensuite.'),
                    t('Come back after the first days, when the visitors are gone: that is when loneliness begins.', 'وعُد بعد الأيام الأولى حين ينصرف الناس، فهناك تبدأ الوحشة.', 'Revenez après les premiers jours, quand les visiteurs sont partis : c’est là que commence la solitude.')
                ] }
            ]
        },
        {
            id: 'mourning', icon: 'event', kids: false, title: t('Mourning', 'الإحداد', 'Le deuil'),
            blocks: [
                H('“It is not lawful for a woman who believes in Allah and the Last Day to mourn for a dead person more than three days, except for a husband: four months and ten days.”', '«لَا يَحِلُّ لِامْرَأَةٍ تُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ أَنْ تُحِدَّ عَلَى مَيِّتٍ فَوْقَ ثَلَاثٍ، إِلَّا عَلَى زَوْجٍ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا».', '« Il n’est pas permis à une femme qui croit en Allah et au Jour dernier de porter le deuil d’un mort plus de trois jours, sauf pour un mari : quatre mois et dix jours. »',
                    t('Bukhari 1280 (Umm Habiba)', 'البخاري ١٢٨٠ (أم حبيبة)', 'Boukhari 1280 (Oumm Habiba)')),
                { list: [
                    t('Condolences are usually offered in the first three days; later, for one who was absent or did not know, is fine.', 'تكون التعزية غالبًا في الأيام الثلاثة الأولى، ولا بأس بعدها لمن غاب أو لم يعلم.', 'Les condoléances se présentent généralement dans les trois premiers jours ; plus tard, pour qui était absent ou ne savait pas, c’est bien.'),
                    t('The widow’s mourning: she stays in her home, avoids adornment and perfume, and goes out for her needs.', 'إحداد المتوفى عنها: تلزم بيتها، وتجتنب الزينة والطيب، وتخرج لحاجتها.', 'Le deuil de la veuve : elle reste chez elle, évite la parure et le parfum, et sort pour ses besoins.')
                ] },
                { links: [{ href: '/hasibat-al-idda/', icon: 'calculate', label: t('ʿIdda calculator', 'حاسبة العدة', 'Calculateur de ʿidda') }] }
            ]
        },
        {
            id: 'avoid', icon: 'block', title: t('What to avoid', 'ما يُجتنب', 'Ce qu’il faut éviter'),
            blocks: [
                H('“He is not one of us who strikes his cheeks, tears his clothes and calls out with the calls of ignorance.”', '«لَيْسَ مِنَّا مَنْ لَطَمَ الْخُدُودَ، وَشَقَّ الْجُيُوبَ، وَدَعَا بِدَعْوَى الْجَاهِلِيَّةِ».', '« N’est pas des nôtres celui qui se frappe les joues, déchire ses vêtements et lance les cris de l’ignorance. »',
                    t('Bukhari 1294 (Ibn Masʿud)', 'البخاري ١٢٩٤ (ابن مسعود)', 'Boukhari 1294 (Ibn Masʿoud)')),
                { list: [
                    t('“At least he is at rest”, “You are young, you will remarry”, “Be strong for the children”: well meant, but they hurt.', '«على الأقل ارتاح»، «ما زلتِ صغيرة وستتزوجين»، «كن قويًّا لأجل الأولاد»: حسنة النية لكنها تؤلم.', '« Au moins il est en paix », « Tu es jeune, tu te remarieras », « Sois fort pour les enfants » : bien intentionnées, mais elles blessent.'),
                    t('Questions about how he died, blame for what was or was not done.', 'السؤال عن تفاصيل الوفاة، واللوم على ما فُعل أو لم يُفعل.', 'Les questions sur la façon dont il est mort, les reproches sur ce qui a été fait ou non.'),
                    t('Gatherings that burden the family with expense, or practices with no basis in the Sunnah.', 'المجالس التي تحمّل أهل الميت النفقات، والعادات التي لا أصل لها في السنة.', 'Les rassemblements qui chargent la famille de dépenses, ou les pratiques sans fondement dans la Sunna.')
                ] },
                { links: [{ href: '/as-siqt/', icon: 'favorite_border', label: t('Miscarriage and stillbirth', 'الإسقاط وفقد الجنين', 'Fausse couche et enfant mort-né') }, 
                    { href: '/al-janaza/', icon: 'local_florist', label: t('The funeral', 'الجنازة', 'Les funérailles') },
                    { href: '/al-hamm-wal-huzn/', icon: 'healing', label: t('Worry and grief', 'الهم والحزن', 'Le souci et la tristesse') },
                    { href: '/al-wasiyya/', icon: 'description', label: t('The will', 'الوصية', 'Le testament') }] }
            ]
        }
    ]
};

makeGuideApp('taziya', DOC, { ar: 'التعزية', en: 'Condolences', fr: 'Les condoléances' }, { saveProgress });
