// The morning and evening adhkar in English and French, by their place in /api/azkar/azkar.json: the meaning
// of each (m and e where the morning and evening wordings differ) and its virtue in short, with the source and,
// where the scholars weakened it, the grade. The Arabic virtue of the data stays for an Arabic reader, except
// where it was wrong (24: the istighfar had the virtue of the tahlil). Hadith numbers checked in /api/hadith.
const t = (en, fr) => ({ en, fr });

export const AZKAR_TR = [
    {   // Ayat al-Kursi
        meaning: t('Allah: there is no god but Him, the Ever-Living, the Sustainer of all. Neither drowsiness nor sleep overtakes Him. To Him belongs whatever is in the heavens and the earth. Who could intercede with Him except by His leave? He knows what is before them and what is behind them, and they grasp nothing of His knowledge except what He wills. His Kursi extends over the heavens and the earth, and guarding them does not tire Him. He is the Most High, the Most Great. (2:255)',
            'Allah : point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui appartient tout ce qui est dans les cieux et sur la terre. Qui peut intercéder auprès de Lui sans Sa permission ? Il sait ce qui est devant eux et derrière eux, et ils n’embrassent de Sa science que ce qu’Il veut. Son Kursi s’étend sur les cieux et la terre, et leur garde ne Lui coûte aucune peine. Il est le Très-Haut, l’Immense. (2:255)'),
        fadl: t('Whoever says it in the morning is protected from the jinn until evening, and whoever says it in the evening, until morning (al-Nasaʾi in al-Kubra and al-Hakim; graded sahih by al-Albani).',
            'Qui la dit le matin est protégé des djinns jusqu’au soir, et le soir, jusqu’au matin (an-Nasaʾi dans al-Koubra et al-Hakim ; jugé authentique par al-Albani).')
    },
    {   // The end of al-Baqara
        meaning: t('The Messenger believes in what was sent down to him from his Lord, and so do the believers: each believes in Allah, His angels, His Books and His messengers — “we make no distinction between any of His messengers” — and they say: “We hear and obey. Your forgiveness, our Lord; to You is the return.” Allah burdens no soul beyond its capacity… “Our Lord, do not take us to task if we forget or err… pardon us, forgive us, have mercy on us. You are our Protector, so help us against the disbelieving people.” (2:285–286)',
            'Le Messager a cru en ce qui lui a été descendu de son Seigneur, ainsi que les croyants : tous ont cru en Allah, en Ses anges, en Ses Livres et en Ses messagers — « nous ne faisons de distinction entre aucun de Ses messagers » — et ils ont dit : « Nous avons entendu et obéi. Ton pardon, notre Seigneur ; c’est vers Toi qu’est le retour. » Allah n’impose à aucune âme plus qu’elle ne peut… « Notre Seigneur, ne nous châtie pas si nous oublions ou commettons une erreur… efface nos fautes, pardonne-nous, fais-nous miséricorde. Tu es notre Maître, donne-nous la victoire sur les gens mécréants. » (2:285–286)'),
        fadl: t('Whoever recites the last two verses of al-Baqara at night, they suffice him (Bukhari 5009).', 'Qui récite la nuit les deux derniers versets d’al-Baqara, ils lui suffisent (Boukhari 5009).')
    },
    {   // al-Ikhlas
        meaning: t('Say: He is Allah, One. Allah, the Self-Sufficient on whom all depend. He does not beget, nor was He begotten, and there is none comparable to Him. (112)', 'Dis : Il est Allah, Unique. Allah, Celui dont tous ont besoin. Il n’engendre pas et n’a pas été engendré, et nul n’est égal à Lui. (112)'),
        fadl: t('Al-Ikhlas, al-Falaq and al-Nas, three times morning and evening, suffice you against everything (Abu Dawud 5082, Tirmidhi 3575; hasan).', 'Al-Ikhlas, al-Falaq et an-Nas, trois fois matin et soir, te suffisent contre toute chose (Abou Daoud 5082, Tirmidhi 3575 ; hasan).')
    },
    {   // al-Falaq
        meaning: t('Say: I seek refuge in the Lord of the daybreak, from the evil of what He created, from the evil of the darkness when it settles, from the evil of those who blow on knots, and from the evil of an envier when he envies. (113)', 'Dis : je cherche refuge auprès du Seigneur de l’aube, contre le mal de ce qu’Il a créé, contre le mal de l’obscurité quand elle s’étend, contre le mal de celles qui soufflent sur les nœuds, et contre le mal de l’envieux quand il envie. (113)'),
        fadl: t('Al-Ikhlas, al-Falaq and al-Nas, three times morning and evening, suffice you against everything (Abu Dawud 5082, Tirmidhi 3575; hasan).', 'Al-Ikhlas, al-Falaq et an-Nas, trois fois matin et soir, te suffisent contre toute chose (Abou Daoud 5082, Tirmidhi 3575 ; hasan).')
    },
    {   // al-Nas
        meaning: t('Say: I seek refuge in the Lord of people, the King of people, the God of people, from the evil of the whisperer who withdraws, who whispers in the hearts of people, from among jinn and people. (114)', 'Dis : je cherche refuge auprès du Seigneur des hommes, le Roi des hommes, le Dieu des hommes, contre le mal du tentateur qui se dérobe, qui souffle le mal dans les poitrines des hommes, qu’il soit djinn ou homme. (114)'),
        fadl: t('Al-Ikhlas, al-Falaq and al-Nas, three times morning and evening, suffice you against everything (Abu Dawud 5082, Tirmidhi 3575; hasan).', 'Al-Ikhlas, al-Falaq et an-Nas, trois fois matin et soir, te suffisent contre toute chose (Abou Daoud 5082, Tirmidhi 3575 ; hasan).')
    },
    {
        m: t('We have reached the morning, and the dominion belongs to Allah, and praise is for Allah. There is no god but Allah alone, without partner; His is the dominion and His the praise, and He has power over all things. My Lord, I ask You for the good of this day and the good after it, and I seek refuge in You from the evil of this day and the evil after it. My Lord, I seek refuge in You from laziness and the misery of old age; my Lord, I seek refuge in You from a punishment in the Fire and a punishment in the grave.',
            'Nous voici au matin, et la royauté appartient à Allah, et la louange est à Allah. Point de divinité à part Allah, seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose. Mon Seigneur, je Te demande le bien de ce jour et le bien de ce qui le suit, et je cherche refuge auprès de Toi contre le mal de ce jour et de ce qui le suit. Mon Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse ; mon Seigneur, je cherche refuge auprès de Toi contre un châtiment dans le Feu et un châtiment dans la tombe.'),
        e: t('We have reached the evening, and the dominion belongs to Allah, and praise is for Allah. There is no god but Allah alone, without partner; His is the dominion and His the praise, and He has power over all things. My Lord, I ask You for the good of this night and the good after it, and I seek refuge in You from the evil of this night and the evil after it. My Lord, I seek refuge in You from laziness and the misery of old age; my Lord, I seek refuge in You from a punishment in the Fire and a punishment in the grave.',
            'Nous voici au soir, et la royauté appartient à Allah, et la louange est à Allah. Point de divinité à part Allah, seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose. Mon Seigneur, je Te demande le bien de cette nuit et le bien de ce qui la suit, et je cherche refuge auprès de Toi contre le mal de cette nuit et de ce qui la suit. Mon Seigneur, je cherche refuge auprès de Toi contre la paresse et les maux de la vieillesse ; mon Seigneur, je cherche refuge auprès de Toi contre un châtiment dans le Feu et un châtiment dans la tombe.'),
        fadl: t('The Prophet ﷺ said it every evening, and in the morning with “we have reached the morning” (Muslim 2723).', 'Le Prophète ﷺ la disait chaque soir, et le matin avec « nous voici au matin » (Mouslim 2723).')
    },
    {
        m: t('We have reached the morning, and the dominion belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this day: its opening, its victory, its light, its blessing and its guidance; and I seek refuge in You from the evil in it and the evil after it.', 'Nous voici au matin, et la royauté appartient à Allah, Seigneur des mondes. Ô Allah, je Te demande le bien de ce jour : son ouverture, sa victoire, sa lumière, sa bénédiction et sa guidée ; et je cherche refuge auprès de Toi contre le mal qu’il contient et le mal qui le suit.'),
        e: t('We have reached the evening, and the dominion belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this night: its opening, its victory, its light, its blessing and its guidance; and I seek refuge in You from the evil in it and the evil after it.', 'Nous voici au soir, et la royauté appartient à Allah, Seigneur des mondes. Ô Allah, je Te demande le bien de cette nuit : son ouverture, sa victoire, sa lumière, sa bénédiction et sa guidée ; et je cherche refuge auprès de Toi contre le mal qu’elle contient et le mal qui la suit.'),
        fadl: t('Taught for the morning and the evening (Abu Dawud 5084; its chain is weak, the meaning is good).', 'Enseignée pour le matin et le soir (Abou Daoud 5084 ; chaîne faible, le sens est bon).')
    },
    {
        m: t('O Allah, by You we reach the morning and by You we reach the evening, by You we live and by You we die, and to You is the rising.', 'Ô Allah, c’est par Toi que nous atteignons le matin et par Toi le soir, par Toi que nous vivons et par Toi que nous mourons, et vers Toi est la résurrection.'),
        e: t('O Allah, by You we reach the evening and by You we reach the morning, by You we live and by You we die, and to You is the return.', 'Ô Allah, c’est par Toi que nous atteignons le soir et par Toi le matin, par Toi que nous vivons et par Toi que nous mourons, et vers Toi est le retour.'),
        fadl: t('He ﷺ taught his Companions to say it morning and evening (Abu Dawud 5068, Tirmidhi 3391; sahih).', 'Il ﷺ enseignait à ses Compagnons de la dire matin et soir (Abou Daoud 5068, Tirmidhi 3391 ; authentique).')
    },
    {
        m: t('O Allah, whatever blessing has come to me this morning, or to any of Your creation, is from You alone, without partner; so Yours is the praise and Yours the thanks.', 'Ô Allah, tout bienfait qui m’atteint ce matin, ou atteint l’une de Tes créatures, vient de Toi seul, sans associé ; à Toi donc la louange et à Toi la gratitude.'),
        e: t('O Allah, whatever blessing has come to me this evening, or to any of Your creation, is from You alone, without partner; so Yours is the praise and Yours the thanks.', 'Ô Allah, tout bienfait qui m’atteint ce soir, ou atteint l’une de Tes créatures, vient de Toi seul, sans associé ; à Toi donc la louange et à Toi la gratitude.'),
        fadl: t('“Whoever says it in the morning has given thanks for his day, and in the evening, for his night” (Abu Dawud 5073; graded weak by al-Albani, hasan by others).', '« Qui la dit le matin a rendu grâce pour sa journée, et le soir, pour sa nuit » (Abou Daoud 5073 ; jugé faible par al-Albani, hasan par d’autres).')
    },
    {
        m: t('O Allah, this morning I call You to witness, and the bearers of Your Throne, Your angels and all Your creation, that You are Allah, there is no god but You alone, without partner, and that Muhammad is Your servant and Messenger.', 'Ô Allah, ce matin je Te prends à témoin, ainsi que les porteurs de Ton Trône, Tes anges et toute Ta création, que Tu es Allah, point de divinité à part Toi, seul, sans associé, et que Mouhammad est Ton serviteur et Messager.'),
        e: t('O Allah, this evening I call You to witness, and the bearers of Your Throne, Your angels and all Your creation, that You are Allah, there is no god but You alone, without partner, and that Muhammad is Your servant and Messenger.', 'Ô Allah, ce soir je Te prends à témoin, ainsi que les porteurs de Ton Trône, Tes anges et toute Ta création, que Tu es Allah, point de divinité à part Toi, seul, sans associé, et que Mouhammad est Ton serviteur et Messager.'),
        fadl: t('Said four times, “Allah frees him from the Fire” (Abu Dawud 5069; graded weak by al-Albani, hasan by others).', 'Dite quatre fois, « Allah l’affranchit du Feu » (Abou Daoud 5069 ; jugé faible par al-Albani, hasan par d’autres).')
    },
    {
        m: t('We have reached the morning upon the natural way of Islam, the word of sincerity, the religion of our Prophet Muhammad ﷺ, and the creed of our father Ibrahim, upright and submitting, who was not of those who associate.', 'Nous voici au matin sur la nature saine de l’islam, la parole du monothéisme pur, la religion de notre Prophète Mouhammad ﷺ et la voie de notre père Ibrahim, droit et soumis, qui n’était pas des associateurs.'),
        e: t('We have reached the evening upon the natural way of Islam, the word of sincerity, the religion of our Prophet Muhammad ﷺ, and the creed of our father Ibrahim, upright and submitting, who was not of those who associate.', 'Nous voici au soir sur la nature saine de l’islam, la parole du monothéisme pur, la religion de notre Prophète Mouhammad ﷺ et la voie de notre père Ibrahim, droit et soumis, qui n’était pas des associateurs.'),
        fadl: t('The Prophet ﷺ said it on waking (Ahmad, from ʿAbd al-Rahman ibn Abza; sahih).', 'Le Prophète ﷺ la disait au réveil (Ahmad, d’ʿAbd ar-Rahman ibn Abza ; authentique).')
    },
    {   // Sayyid al-istighfar
        meaning: t('O Allah, You are my Lord; there is no god but You. You created me and I am Your servant, and I keep Your covenant and promise as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your blessing upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.', 'Ô Allah, Tu es mon Seigneur ; point de divinité à part Toi. Tu m’as créé et je suis Ton serviteur, et je tiens Ton pacte et Ta promesse autant que je le peux. Je cherche refuge auprès de Toi contre le mal de ce que j’ai fait. Je reconnais Ton bienfait envers moi et je reconnais mon péché ; pardonne-moi donc, car nul ne pardonne les péchés que Toi.'),
        fadl: t('The master of the prayers for forgiveness: whoever says it with certainty in the day and dies before evening, or at night and dies before morning, is of the people of Paradise (Bukhari 6306).', 'Le maître des demandes de pardon : qui la dit avec certitude le jour et meurt avant le soir, ou la nuit et meurt avant le matin, est des gens du Paradis (Boukhari 6306).')
    },
    {
        meaning: t('O Allah, You are my Lord; there is no god but You. In You I trust, and You are the Lord of the Mighty Throne. What Allah wills happens, and what He does not will does not. There is no power or strength except by Allah, the Most High, the Most Great. I know that Allah has power over all things and that Allah encompasses all things in knowledge. O Allah, I seek refuge in You from the evil of my soul and the evil of every creature You hold by the forelock; my Lord is on a straight path.', 'Ô Allah, Tu es mon Seigneur ; point de divinité à part Toi. En Toi je place ma confiance, et Tu es le Seigneur du Trône immense. Ce qu’Allah veut arrive, et ce qu’Il ne veut pas n’arrive pas. Il n’y a de force ni de puissance qu’en Allah, le Très-Haut, l’Immense. Je sais qu’Allah est capable de toute chose et qu’Il embrasse toute chose de Sa science. Ô Allah, je cherche refuge auprès de Toi contre le mal de mon âme et le mal de toute créature que Tu tiens par le toupet ; mon Seigneur est sur un droit chemin.'),
        fadl: t('Its hadith is weak; it is a good dhikr to say in hope, without holding it a Sunnah or counting on the reward named in it.', 'Son hadith est faible ; c’est une bonne évocation à dire avec espoir, sans la tenir pour Sunna ni compter sur la récompense qui y est citée.')
    },
    {
        meaning: t('O Allah, Originator of the heavens and the earth, Knower of the unseen and the seen, Lord and Sovereign of all things: I bear witness that there is no god but You. I seek refuge in You from the evil of my soul and the evil of Satan and his call to associate, and from doing wrong to myself or bringing it upon a Muslim.', 'Ô Allah, Créateur des cieux et de la terre, Connaisseur de l’invisible et du visible, Seigneur et Possesseur de toute chose : j’atteste qu’il n’y a de divinité que Toi. Je cherche refuge auprès de Toi contre le mal de mon âme, le mal de Satan et son appel à l’association, et contre le fait de me faire du tort ou d’en causer à un musulman.'),
        fadl: t('Taught to Abu Bakr for the morning, the evening and bedtime (Abu Dawud 5067, Tirmidhi 3392; sahih).', 'Enseignée à Abou Bakr pour le matin, le soir et le coucher (Abou Daoud 5067, Tirmidhi 3392 ; authentique).')
    },
    {
        meaning: t('O Allah, I ask You for pardon and well-being in this world and the next. O Allah, I ask You for pardon and well-being in my religion, my worldly life, my family and my wealth. O Allah, cover my faults and calm my fears. O Allah, guard me from before me and behind me, on my right and my left, and from above me; and I seek refuge in Your greatness from being struck down from beneath me.', 'Ô Allah, je Te demande le pardon et la préservation ici-bas et dans l’au-delà. Ô Allah, je Te demande le pardon et la préservation dans ma religion, ma vie, ma famille et mes biens. Ô Allah, couvre mes défauts et apaise mes craintes. Ô Allah, protège-moi par-devant et par-derrière, à ma droite et à ma gauche, et d’en haut ; et je cherche refuge auprès de Ta grandeur contre une attaque d’en bas.'),
        fadl: t('The Prophet ﷺ never left these words morning and evening (Abu Dawud 5074, Ibn Majah 3871; sahih).', 'Le Prophète ﷺ ne délaissait jamais ces paroles matin et soir (Abou Daoud 5074, Ibn Maja 3871 ; authentique).')
    },
    {
        meaning: t('O Allah, grant me well-being in my body; O Allah, grant me well-being in my hearing; O Allah, grant me well-being in my sight; there is no god but You. O Allah, I seek refuge in You from disbelief and poverty, and I seek refuge in You from the punishment of the grave; there is no god but You.', 'Ô Allah, préserve mon corps ; ô Allah, préserve mon ouïe ; ô Allah, préserve ma vue ; point de divinité à part Toi. Ô Allah, je cherche refuge auprès de Toi contre la mécréance et la pauvreté, et contre le châtiment de la tombe ; point de divinité à part Toi.'),
        fadl: t('Abu Bakra said it three times morning and evening, following the Prophet ﷺ (Abu Dawud 5090; its chain is graded hasan by al-Albani).', 'Abou Bakra la disait trois fois matin et soir, suivant le Prophète ﷺ (Abou Daoud 5090 ; chaîne jugée bonne par al-Albani).')
    },
    {
        meaning: t('I seek refuge in the perfect words of Allah from the evil of what He created.', 'Je cherche refuge dans les paroles parfaites d’Allah contre le mal de ce qu’Il a créé.'),
        fadl: t('Whoever says it where he stops, nothing harms him until he leaves (Muslim 2708); said in the evening, it protects that night (Muslim 2709).', 'Qui la dit là où il fait halte, rien ne lui nuit jusqu’à son départ (Mouslim 2708) ; dite le soir, elle protège cette nuit (Mouslim 2709).')
    },
    {
        meaning: t('In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.', 'Au nom d’Allah, avec le nom de qui rien ne peut nuire sur la terre ni dans le ciel, et Il est Celui qui entend tout, qui sait tout.'),
        fadl: t('Three times in the morning and the evening: nothing will harm him (Abu Dawud 5088, Tirmidhi 3388; sahih).', 'Trois fois le matin et le soir : rien ne lui nuira (Abou Daoud 5088, Tirmidhi 3388 ; authentique).')
    },
    {
        meaning: t('O Ever-Living, O Sustainer of all, by Your mercy I seek help: set right all my affairs, and do not leave me to myself for the blink of an eye.', 'Ô Vivant, ô Toi qui subsistes par Toi-même, c’est par Ta miséricorde que j’implore secours : arrange toutes mes affaires et ne me confie pas à moi-même, ne serait-ce le temps d’un clin d’œil.'),
        fadl: t('He ﷺ taught it to Fatima for the morning and the evening (al-Nasaʾi in al-Kubra; graded hasan by al-Albani).', 'Il ﷺ l’enseigna à Fatima pour le matin et le soir (an-Nasaʾi dans al-Koubra ; jugé hasan par al-Albani).')
    },
    {
        meaning: t('Allah is enough for me; there is no god but Him. In Him I trust, and He is the Lord of the Mighty Throne.', 'Allah me suffit ; point de divinité à part Lui. En Lui je place ma confiance, et Il est le Seigneur du Trône immense.'),
        fadl: t('Its words are from the Quran (9:129). The reward named for seven times comes from Abu al-Dardaʾ (Abu Dawud 5081), graded fabricated as the Prophet’s word by al-Albani: say it as a Quranic dhikr.', 'Ses mots sont du Coran (9:129). La récompense citée pour sept fois vient d’Abou ad-Dardaʾ (Abou Daoud 5081), jugée inventée comme parole du Prophète par al-Albani : dis-la comme une évocation coranique.')
    },
    {
        meaning: t('I am pleased with Allah as Lord, with Islam as religion, and with Muhammad ﷺ as Prophet.', 'J’agrée Allah comme Seigneur, l’islam comme religion et Mouhammad ﷺ comme Prophète.'),
        fadl: t('Its reward for the morning and evening comes with weak chains (Abu Dawud 5072, Tirmidhi 3389); the same words after the adhan bring forgiveness (Muslim 386).', 'Sa récompense pour le matin et le soir vient par des chaînes faibles (Abou Daoud 5072, Tirmidhi 3389) ; les mêmes mots après l’adhan apportent le pardon (Mouslim 386).')
    },
    {
        meaning: t('Glory and praise be to Allah, as many times as the number of His creation, as much as pleases Him, as much as the weight of His Throne, and as much as the ink of His words.', 'Gloire et louange à Allah, autant que le nombre de Ses créatures, autant qu’il Lui plaît, autant que le poids de Son Trône et autant que l’encre de Ses paroles.'),
        fadl: t('Said three times, these words outweigh a whole morning of dhikr (Muslim 2726, from Juwayriya).', 'Dites trois fois, ces paroles pèsent plus qu’une matinée entière d’évocation (Mouslim 2726, de Jouwayriya).')
    },
    {
        meaning: t('O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from cowardice and miserliness, and from being overcome by debt and overpowered by men.', 'Ô Allah, je cherche refuge auprès de Toi contre le souci et la tristesse, l’impuissance et la paresse, la lâcheté et l’avarice, et contre le poids des dettes et la domination des hommes.'),
        fadl: t('The Prophet ﷺ used to say it (Bukhari 6369). The story of Abu Umama, told to say it morning and evening for his debts, is weak (Abu Dawud 1555).', 'Le Prophète ﷺ la disait (Boukhari 6369). L’histoire d’Abou Oumama, à qui l’on aurait dit de la réciter matin et soir pour ses dettes, est faible (Abou Daoud 1555).')
    },
    {
        meaning: t('There is no god but Allah alone, without partner; His is the dominion and His the praise, and He has power over all things.', 'Point de divinité à part Allah, seul, sans associé ; à Lui la royauté et la louange, et Il est capable de toute chose.'),
        fadl: t('A hundred times in a day: the reward of freeing ten slaves, a hundred good deeds written, a hundred sins erased, and protection from Satan until evening (Bukhari 3293).', 'Cent fois dans la journée : la récompense de l’affranchissement de dix esclaves, cent bonnes actions inscrites, cent péchés effacés, et une protection contre Satan jusqu’au soir (Boukhari 3293).')
    },
    {
        meaning: t('I seek the forgiveness of Allah the Most Great, besides whom there is no god, the Ever-Living, the Sustainer of all, and I turn to Him in repentance.', 'Je demande pardon à Allah l’Immense, à part qui il n’y a point de divinité, le Vivant, Celui qui subsiste par Lui-même, et je me repens à Lui.'),
        fadl: t('The Prophet ﷺ sought Allah’s forgiveness a hundred times a day (Muslim 2702).', 'Le Prophète ﷺ demandait pardon à Allah cent fois par jour (Mouslim 2702).'),
        fadlAr: 'كان النبي ﷺ يستغفر الله في اليوم مائة مرة (مسلم 2702).'
    },
    {
        meaning: t('O Allah, send prayers, peace and blessings upon our Prophet Muhammad.', 'Ô Allah, prie sur notre Prophète Mouhammad, accorde-lui la paix et bénis-le.'),
        fadl: t('“Whoever prays on me ten times in the morning and ten in the evening will have my intercession” (al-Tabarani; its chain is disputed). Every prayer on him is answered tenfold by Allah (Muslim 408).', '« Qui prie sur moi dix fois le matin et dix fois le soir aura mon intercession » (at-Tabarani ; chaîne discutée). Chaque prière sur lui, Allah la rend dix fois (Mouslim 408).')
    },
    {
        meaning: t('Glory and praise be to Allah.', 'Gloire et louange à Allah.'),
        fadl: t('A hundred times a day: one’s sins are wiped away, even if like the foam of the sea (Bukhari 6405); morning and evening, none brings better on the Day of Resurrection except one who said as much or more (Muslim 2692).', 'Cent fois par jour : les péchés sont effacés, fussent-ils comme l’écume de la mer (Boukhari 6405) ; matin et soir, nul n’apportera mieux au Jour de la Résurrection, sauf celui qui en a dit autant ou plus (Mouslim 2692).')
    }
];
