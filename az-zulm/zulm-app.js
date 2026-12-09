import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Injustice (الظلم): forbidden by Allah on Himself, its three kinds, its forms today, the prayer of the wronged,
// and repenting from it, which needs the right given back before the Day when there is no dinar nor dirham.
const DOC = {
    lead: t('Allah forbade injustice to Himself and made it forbidden between us. It is the sin people carry with them to the Day of Resurrection — so settle it today.',
        'حرّم الله الظلم على نفسه وجعله بيننا محرّماً. وهو الذنب الذي يُحمل إلى يوم القيامة، فتحلّل منه اليوم.',
        'Allah S’est interdit l’injustice et l’a rendue interdite entre nous. C’est le péché qu’on emporte au Jour de la Résurrection — alors réglez-le aujourd’hui.'),
    sections: [
        {
            id: 'texts', icon: 'menu_book', title: t('The verses and hadiths', 'الآيات والأحاديث', 'Les versets et hadiths'),
            blocks: [
                { hadith: { text: t('Allah the Exalted said: “O My servants, I have forbidden injustice to Myself and made it forbidden between you, so do not wrong one another.”', 'قال الله تعالى: «يَا عِبَادِي، إِنِّي حَرَّمْتُ الظُّلْمَ عَلَى نَفْسِي، وَجَعَلْتُهُ بَيْنَكُمْ مُحَرَّمًا، فَلَا تَظَالَمُوا».', 'Allah le Très-Haut a dit : « Ô Mes serviteurs, Je Me suis interdit l’injustice et l’ai rendue interdite entre vous ; ne soyez donc pas injustes les uns envers les autres. »'), ref: t('Muslim 2577 (Abu Dharr)', 'مسلم ٢٥٧٧ (أبو ذر)', 'Mouslim 2577 (Abou Dharr)') } },
                { hadith: { text: t('“Beware of injustice, for injustice will be darkness upon darkness on the Day of Resurrection.”', '«اتَّقُوا الظُّلْمَ، فَإِنَّ الظُّلْمَ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ».', '« Gardez-vous de l’injustice, car l’injustice sera ténèbres au Jour de la Résurrection. »'), ref: t('Muslim 2578 (Jabir)', 'مسلم ٢٥٧٨ (جابر)', 'Mouslim 2578 (Jabir)') } },
                { verse: [14, 42] },
                { hadith: { text: t('“Allah gives the wrongdoer time, but when He seizes him He does not let him escape.” Then he recited: “Such is the seizing of your Lord when He seizes the towns while they are doing wrong” (11:102).', '«إِنَّ اللَّهَ لَيُمْلِي لِلظَّالِمِ حَتَّى إِذَا أَخَذَهُ لَمْ يُفْلِتْهُ»، ثم قرأ: «وَكَذَٰلِكَ أَخْذُ رَبِّكَ إِذَا أَخَذَ الْقُرَىٰ وَهِيَ ظَالِمَةٌ» (هود: ١٠٢).', '« Allah accorde un délai à l’injuste, mais quand Il le saisit, Il ne le lâche pas. » Puis il récita : « Telle est la saisie de ton Seigneur quand Il saisit les cités injustes » (11:102).'), ref: t('Bukhari 4686, Muslim 2583 (Abu Musa)', 'البخاري ٤٦٨٦، مسلم ٢٥٨٣ (أبو موسى)', 'Boukhari 4686, Mouslim 2583 (Abou Moussa)') } }
            ]
        },
        {
            id: 'kinds', icon: 'category', title: t('Its three kinds', 'أنواعه الثلاثة', 'Ses trois formes'),
            blocks: [
                { cards: [
                    { icon: 'mosque', title: t('Against Allah', 'ظلم في حق الله', 'Envers Allah'), text: t('Shirk: “Indeed, association is a great injustice” (31:13).', 'الشرك: «إِنَّ الشِّرْكَ لَظُلْمٌ عَظِيمٌ» (لقمان: ١٣).', 'Le shirk : « L’association est une injustice énorme » (31:13).') },
                    { icon: 'person', title: t('Against oneself', 'ظلم النفس', 'Envers soi-même'), text: t('Every sin wrongs its doer: “and whoever transgresses the limits of Allah has wronged himself” (65:1).', 'كل معصية ظلم لصاحبها: «وَمَن يَتَعَدَّ حُدُودَ اللَّهِ فَقَدْ ظَلَمَ نَفْسَهُ» (الطلاق: ١).', 'Tout péché lèse son auteur : « quiconque transgresse les limites d’Allah s’est fait du tort à lui-même » (65:1).') },
                    { icon: 'groups', title: t('Against others', 'ظلم العباد', 'Envers les autres'), text: t('In their blood, wealth and honour (Bukhari 67). Allah may forgive what is between you and Him; this needs the right returned.', 'في دمائهم وأموالهم وأعراضهم (البخاري ٦٧). وما بينك وبين الله قد يغفره، وأما هذا فلا بد فيه من ردّ الحق.', 'Dans leur sang, leurs biens et leur honneur (Boukhari 67). Allah peut pardonner ce qui est entre vous et Lui ; ici il faut rendre le droit.') }] },
                { hadith: { text: t('“Do you know who the bankrupt is?” … “The bankrupt of my nation comes on the Day of Resurrection with prayer, fasting and zakat, but he insulted this one, slandered that one, took this one’s wealth, shed that one’s blood and struck this one. So they are given of his good deeds; and if his good deeds run out before what he owes is paid, their sins are thrown on him, then he is thrown into the Fire.”', '«أَتَدْرُونَ مَا الْمُفْلِسُ؟»… «إِنَّ الْمُفْلِسَ مِنْ أُمَّتِي يَأْتِي يَوْمَ الْقِيَامَةِ بِصَلَاةٍ وَصِيَامٍ وَزَكَاةٍ، وَيَأْتِي قَدْ شَتَمَ هَذَا، وَقَذَفَ هَذَا، وَأَكَلَ مَالَ هَذَا، وَسَفَكَ دَمَ هَذَا، وَضَرَبَ هَذَا، فَيُعْطَى هَذَا مِنْ حَسَنَاتِهِ وَهَذَا مِنْ حَسَنَاتِهِ، فَإِنْ فَنِيَتْ حَسَنَاتُهُ قَبْلَ أَنْ يُقْضَى مَا عَلَيْهِ أُخِذَ مِنْ خَطَايَاهُمْ فَطُرِحَتْ عَلَيْهِ، ثُمَّ طُرِحَ فِي النَّارِ».', '« Savez-vous qui est le failli ? » … « Le failli de ma communauté vient au Jour de la Résurrection avec prière, jeûne et zakat, mais il a insulté celui-ci, calomnié celui-là, pris les biens de l’un, versé le sang de l’autre et frappé un troisième. On leur donne de ses bonnes actions ; et si elles s’épuisent avant que sa dette soit payée, on prend de leurs péchés qu’on jette sur lui, puis il est jeté au Feu. »'), ref: t('Muslim 2581 (Abu Hurayra)', 'مسلم ٢٥٨١ (أبو هريرة)', 'Mouslim 2581 (Abou Hourayra)') } }
            ]
        },
        {
            id: 'today', icon: 'checklist', title: t('Injustice close to home', 'ظلم قريب منا', 'L’injustice tout près de nous'),
            blocks: [
                { list: [
                    t('A wife, a husband or children wronged in their rights, their feelings or their share of an inheritance (4:11–14).', 'ظلم الزوجة أو الزوج أو الأولاد في حقوقهم أو مشاعرهم أو نصيبهم من الميراث (النساء: ١١–١٤).', 'Une épouse, un mari ou des enfants lésés dans leurs droits, leurs sentiments ou leur part d’héritage (4:11–14).'),
                    t('A worker’s wage held back or cut: “Give the worker his wage before his sweat dries” (Ibn Majah 2443).', 'حبس أجر العامل أو إنقاصه: «أَعْطُوا الْأَجِيرَ أَجْرَهُ قَبْلَ أَنْ يَجِفَّ عَرَقُهُ» (ابن ماجه ٢٤٤٣).', 'Le salaire d’un ouvrier retenu ou réduit : « Donnez à l’ouvrier son salaire avant que sa sueur ne sèche » (Ibn Maja 2443).'),
                    t('A debt delayed by one who can pay: “The delay of the rich is injustice” (Bukhari 2287, Muslim 1564).', 'مطل الدين مع القدرة: «مَطْلُ الْغَنِيِّ ظُلْمٌ» (البخاري ٢٢٨٧، مسلم ١٥٦٤).', 'Une dette retardée par qui peut payer : « Le retard du riche est une injustice » (Boukhari 2287, Mouslim 1564).'),
                    t('A hand-span of land taken (Bukhari 2453), a borrowed thing not returned, a lost thing kept.', 'شبر من الأرض يُغتصب (البخاري ٢٤٥٣)، وعارية لا تُردّ، ولُقطة تُكتم.', 'Un empan de terre pris (Boukhari 2453), un objet emprunté non rendu, un objet trouvé gardé.'),
                    t('Honour: backbiting, mockery, a rumour passed on, a post shared without checking (49:6).', 'الأعراض: الغيبة والسخرية، وإشاعة تُنقل، ومنشور يُشارك دون تثبّت (الحجرات: ٦).', 'L’honneur : la médisance, la moquerie, une rumeur relayée, une publication partagée sans vérifier (49:6).'),
                    t('Animals too: a woman entered the Fire for a cat she locked up, neither feeding it nor letting it eat (Bukhari 3318).', 'والحيوان أيضاً: دخلت امرأة النار في هرّة حبستها، لا هي أطعمتها ولا تركتها تأكل (البخاري ٣٣١٨).', 'Les animaux aussi : une femme entra au Feu à cause d’une chatte qu’elle enferma, sans la nourrir ni la laisser manger (Boukhari 3318).')] }
            ]
        },
        {
            id: 'wronged', icon: 'pan_tool', title: t('If you are wronged — or see it', 'إن ظُلمت أو رأيت ظلماً', 'Si l’on vous fait du tort — ou si vous le voyez'),
            blocks: [
                { hadith: { text: t('“Fear the prayer of the wronged, for there is no veil between it and Allah.”', '«وَاتَّقِ دَعْوَةَ الْمَظْلُومِ، فَإِنَّهُ لَيْسَ بَيْنَهَا وَبَيْنَ اللَّهِ حِجَابٌ».', '« Crains l’invocation de l’opprimé, car il n’y a pas de voile entre elle et Allah. »'), ref: t('Bukhari 1496, Muslim 19 (Ibn ʿAbbas)', 'البخاري ١٤٩٦، مسلم ١٩ (ابن عباس)', 'Boukhari 1496, Mouslim 19 (Ibn ʿAbbas)') } },
                { hadith: { text: t('“Help your brother, whether he is a wrongdoer or wronged.” They said: “We help him when he is wronged, but how do we help him when he is the wrongdoer?” He said: “Hold his hand back.”', '«انْصُرْ أَخَاكَ ظَالِمًا أَوْ مَظْلُومًا»، قَالُوا: يَا رَسُولَ اللَّهِ، هَذَا نَنْصُرُهُ مَظْلُومًا، فَكَيْفَ نَنْصُرُهُ ظَالِمًا؟ قَالَ: «تَأْخُذُ فَوْقَ يَدَيْهِ».', '« Aide ton frère, qu’il soit injuste ou opprimé. » Ils dirent : « Nous l’aidons opprimé, mais comment l’aider injuste ? » Il dit : « Retiens sa main. »'), ref: t('Bukhari 2444 (Anas)', 'البخاري ٢٤٤٤ (أنس)', 'Boukhari 2444 (Anas)') } },
                { p: t('You may take your right back in justice, and pardoning is better: “The recompense of an evil is an evil like it, but whoever pardons and makes peace, his reward is with Allah” (42:40).', 'لك أن تأخذ حقك بالعدل، والعفو أفضل: «وَجَزَاءُ سَيِّئَةٍ سَيِّئَةٌ مِّثْلُهَا ۖ فَمَنْ عَفَا وَأَصْلَحَ فَأَجْرُهُ عَلَى اللَّهِ» (الشورى: ٤٠).', 'Vous pouvez reprendre votre droit avec justice, et pardonner est meilleur : « La rétribution d’un mal est un mal identique, mais quiconque pardonne et réconcilie, sa récompense incombe à Allah » (42:40).') }
            ]
        },
        {
            id: 'back', icon: 'restart_alt', title: t('Settle it today', 'تحلّل منه اليوم', 'Réglez-le aujourd’hui'),
            blocks: [
                { hadith: { text: t('“Whoever has wronged his brother in his honour or anything else, let him settle it with him today, before there is no dinar and no dirham.”', '«مَنْ كَانَتْ لَهُ مَظْلَمَةٌ لِأَخِيهِ مِنْ عِرْضِهِ أَوْ شَيْءٍ فَلْيَتَحَلَّلْهُ مِنْهُ الْيَوْمَ، قَبْلَ أَنْ لَا يَكُونَ دِينَارٌ وَلَا دِرْهَمٌ».', '« Celui qui a fait du tort à son frère dans son honneur ou autre chose, qu’il s’en acquitte auprès de lui aujourd’hui, avant qu’il n’y ait plus ni dinar ni dirham. »'), ref: t('Bukhari 2449 (Abu Hurayra)', 'البخاري ٢٤٤٩ (أبو هريرة)', 'Boukhari 2449 (Abou Hourayra)') } },
                { steps: [
                    { title: t('Stop and regret', 'أقلع واندم', 'Arrêtez et regrettez'), text: t('As with every sin.', 'كسائر الذنوب.', 'Comme pour tout péché.') },
                    { title: t('Give back the right', 'ردّ الحق', 'Rendez le droit'), text: t('Return what you took, or its value; if the owner has died, give it to his heirs; if you cannot find them, give it in charity on his behalf.', 'ردّ ما أخذت أو قيمته، فإن مات صاحبه فلورثته، فإن لم تجدهم فتصدّق به عنه.', 'Rendez ce que vous avez pris, ou sa valeur ; si le propriétaire est mort, à ses héritiers ; si vous ne les trouvez pas, donnez-le en aumône pour lui.') },
                    { title: t('Ask their pardon', 'اطلب العفو', 'Demandez pardon'), text: t('For words that hurt, ask pardon if it does not cause greater harm; otherwise speak well of the person where you spoke ill, and pray for them.', 'وفي الكلام المؤذي: اطلب العفو إن لم يترتب عليه ضرر أكبر، وإلا فاذكره بخير حيث ذكرته بسوء، وادعُ له.', 'Pour les paroles blessantes, demandez pardon si cela ne cause pas un plus grand mal ; sinon dites du bien de la personne là où vous en avez dit du mal, et priez pour elle.') }] },
                { links: [{ href: '/salat-at-tawba/', icon: 'restart_alt', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') }, { href: '/hifz-al-lisan/', icon: 'voice_over_off', label: t('Guarding the tongue', 'حفظ اللسان', 'Garder sa langue') }] }
            ]
        }
    ]
};

makeGuideApp('zulm', DOC, { ar: 'الظلم', en: 'Injustice', fr: 'L’injustice' }, { saveProgress });
