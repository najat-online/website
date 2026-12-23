import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Ayat al-Kursi (al-Baqara 2:255) explained phrase by phrase, after the classical tafsirs (Ibn Kathir,
// al-Saʿdi). The verse itself is shown from /api/quran; hadith references were checked in /api/hadith.
const DOC = {
    lead: t('The greatest verse in the Quran: who Allah is, what belongs to Him, and why nothing in creation compares with Him.',
        'أعظم آية في كتاب الله: من هو الله، وما له، ولماذا لا يشبهه شيء من خلقه.',
        'Le plus grand verset du Coran : qui est Allah, ce qui Lui appartient, et pourquoi rien dans la création ne Lui ressemble.'),
    sections: [
        {
            id: 'why', icon: 'star', title: t('Why it is so important', 'لماذا هي عظيمة', 'Pourquoi il est si important'),
            blocks: [
                { p: t('Ayat al-Kursi is verse 255 of Surah al-Baqara. The Prophet ﷺ asked Ubayy ibn Kaʿb which verse of the Book of Allah is the greatest; he answered: “Allah, there is no god but Him, the Ever-Living, the Sustainer”, and the Prophet ﷺ struck his chest and said: “May knowledge delight you, Abu al-Mundhir.”',
                    'آية الكرسي هي الآية ٢٥٥ من سورة البقرة. سأل النبي ﷺ أُبيَّ بن كعب: أيُّ آيةٍ من كتاب الله معك أعظم؟ فقال: «اللهُ لا إله إلا هو الحيُّ القيوم»، فضرب في صدره وقال: «لِيَهْنِكَ العلمُ أبا المنذر».',
                    'Ayat al-Kursi est le verset 255 de la sourate al-Baqara. Le Prophète ﷺ demanda à Ubayy ibn Kaʿb quel est le plus grand verset du Livre d’Allah ; il répondit : « Allah, point de divinité à part Lui, le Vivant, Celui qui subsiste par Lui-même », et le Prophète ﷺ lui frappa la poitrine en disant : « Que la science te réjouisse, Abou al-Moundhir. »') },
                { hadith: { text: t('“Which verse of the Book of Allah that you know is the greatest?”', '«أَتَدْرِي أَيُّ آيَةٍ مِنْ كِتَابِ اللَّهِ مَعَكَ أَعْظَمُ؟»', '« Sais-tu quel verset du Livre d’Allah que tu connais est le plus grand ? »'),
                    ref: t('Muslim 810', 'مسلم ٨١٠', 'Mouslim 810') } },
                { p: t('It speaks only of Allah: His oneness, His life, His sustaining of all things, His ownership, His knowledge, His power and His greatness. It teaches who Allah is — and so why worship belongs to Him alone.',
                    'لا تتحدث إلا عن الله: توحيده وحياته وقيّوميته وملكه وعلمه وقدرته وعظمته. فهي تعرّفك بربك، ولذلك تعرف لماذا لا تكون العبادة إلا له.',
                    'Il ne parle que d’Allah : Son unicité, Sa vie, Sa subsistance, Sa royauté, Sa science, Sa puissance et Sa grandeur. Il enseigne qui est Allah — et donc pourquoi l’adoration Lui revient à Lui seul.') }
            ]
        },
        {
            id: 'verse', icon: 'menu_book', title: t('The verse', 'الآية', 'Le verset'),
            blocks: [{ verse: [2, 255] }, { links: [
                { href: '/at-tafsir/?s=2&v=255', icon: 'import_contacts', label: t('Read it in the tafsirs', 'اقرأ تفسيرها في كتب التفسير', 'Lire son tafsir') },
                { href: '/al-quran-al-karim/?chapter=2&verse=255&mode=translation', icon: 'menu_book', label: t('Open in the Quran', 'افتحها في المصحف', 'Ouvrir dans le Coran') }] }]
        },
        {
            id: 'tawhid', icon: 'looks_one', title: t('“Allah, there is no god but Him”', '﴿اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ﴾', '« Allah, point de divinité à part Lui »'),
            blocks: [
                { p: t('The verse opens with the testimony of tawhid: none deserves worship except Allah. Everything that follows explains why: He alone is living without end, sustains all things, owns all things, knows all things and is never tired.',
                    'تبدأ الآية بكلمة التوحيد: لا معبود بحق إلا الله. وكل ما بعدها برهانٌ على ذلك: فهو وحده الحي الذي لا يموت، القائم على كل شيء، المالك لكل شيء، العليم بكل شيء، الذي لا يعجزه شيء.',
                    'Le verset s’ouvre sur l’attestation d’unicité : nul ne mérite l’adoration sauf Allah. Tout ce qui suit l’explique : Lui seul vit sans fin, maintient toute chose, possède toute chose, sait toute chose et ne se fatigue jamais.') }
            ]
        },
        {
            id: 'hayy', icon: 'all_inclusive', title: t('The Ever-Living, the Sustainer', 'الحيّ القيّوم', 'Le Vivant, Celui qui subsiste par Lui-même'),
            blocks: [
                { cards: [
                    { icon: 'favorite', title: t('al-Hayy — the Ever-Living', 'الحيّ', 'al-Hayy — le Vivant'),
                        text: t('His life is perfect: no beginning, no end, no weakness, no need.', 'حياته كاملة: لا بداية لها ولا نهاية، ولا يعتريها نقص ولا حاجة.', 'Sa vie est parfaite : sans commencement, sans fin, sans faiblesse, sans besoin.') },
                    { icon: 'public', title: t('al-Qayyum — the Sustainer', 'القيّوم', 'al-Qayyoum — Celui qui maintient tout'),
                        text: t('He stands by Himself and everything stands by Him; all creation needs Him, He needs no one.', 'قائمٌ بنفسه، مقيمٌ لغيره؛ كل الخلق مفتقر إليه، وهو غنيٌّ عن كل أحد.', 'Il subsiste par Lui-même et tout subsiste par Lui ; toute la création a besoin de Lui, Il n’a besoin de personne.') }] },
                { p: t('Scholars said these two names gather the meanings of all the beautiful names: every attribute of perfection goes back to His life, and every act goes back to His sustaining of creation.',
                    'قال العلماء: هذان الاسمان يجمعان معاني الأسماء الحسنى، فصفات الكمال كلها راجعة إلى حياته، وأفعاله كلها راجعة إلى قيّوميته.',
                    'Les savants ont dit que ces deux noms réunissent le sens de tous les beaux noms : chaque attribut de perfection revient à Sa vie, chaque acte à Sa subsistance.') }
            ]
        },
        {
            id: 'sleep', icon: 'bedtime_off', title: t('“Neither drowsiness overtakes Him nor sleep”', '﴿لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ﴾', '« Ni somnolence ni sommeil ne Le saisissent »'),
            blocks: [{ p: t('People grow tired and must sleep; their care for what they own stops while they rest. Allah’s care never stops for a moment: not even a light drowsiness touches Him, let alone sleep.',
                'الإنسان يتعب ويحتاج إلى النوم، فتنقطع رعايته لما يملك وهو نائم. أما الله فلا تنقطع رعايته لخلقه لحظة، لا يأخذه نعاسٌ خفيف فضلاً عن النوم.',
                'L’homme se fatigue et doit dormir ; son soin de ce qu’il possède s’arrête pendant son repos. Le soin d’Allah ne s’arrête jamais : pas même une légère somnolence ne L’atteint, encore moins le sommeil.') },
                { p: t('Why not just “He does not sleep”? Sina is the first drowsiness, the small lapse of attention; nawm is the full absence of sleep. Allah denies both of Himself: no lapse, small or great.',
                    'لماذا لم يقل: لا ينام، فقط؟ السِّنة أول النعاس والغفلة الصغيرة، والنوم هو الغياب الكامل، فنفى الله عن نفسه الغفلة والغياب معًا، صغيرهما وكبيرهما.',
                    'Pourquoi pas seulement « Il ne dort pas » ? La sina est la première somnolence, le petit relâchement de l’attention ; le nawm est l’absence complète du sommeil. Allah nie de Lui les deux : aucun relâchement, petit ou grand.') },
                { tip: t('Some have noticed that the verse’s nine sentences mirror each other around “He knows what is before them and what is behind them”: it opens and closes with His names (the Ever-Living, the Sustainer / the Most High, the Most Great), then His sovereignty answers His Kursi, and intercession answers the limits of their knowledge. A reflection to read the verse by, not a ruling.',
                    'لاحظ بعضهم أن جمل الآية التسع متقابلة كالمرآة حول ﴿يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ﴾: تبدأ بأسمائه (الحي القيوم) وتختم بأسمائه (العلي العظيم)، ويقابل الملكُ الكرسيَّ، وتقابل الشفاعةُ حدودَ علمهم. تأمّلٌ تُقرأ به الآية، لا حكم.',
                    'Certains ont remarqué que les neuf phrases du verset se répondent en miroir autour de « Il sait ce qui est devant eux et derrière eux » : il s’ouvre et se ferme sur Ses noms (le Vivant, Celui qui subsiste / le Très-Haut, l’Immense), Sa royauté répond à Son Kursi, et l’intercession aux limites de leur science. Une réflexion pour lire le verset, pas une règle.'), icon: 'flip' }]
        },
        {
            id: 'owner', icon: 'language', title: t('Everything belongs to Him', 'له ما في السماوات وما في الأرض', 'Tout Lui appartient'),
            blocks: [{ p: t('Every person, every kingdom, every possession is His — and what is in our hands is a trust from Him. So the believer is humble with what he has and patient with what he lacks.',
                'كل إنسان وكل ملك وكل ما يُملك هو لله، وما في أيدينا أمانةٌ منه. فيتواضع المؤمن بما عنده، ويصبر على ما فاته.',
                'Chaque personne, chaque royaume, chaque bien est à Lui — et ce que nous avons en main est un dépôt de Sa part. Le croyant est donc humble dans ce qu’il a et patient dans ce qui lui manque.') }]
        },
        {
            id: 'shafaa', icon: 'gavel', title: t('No intercession except by His permission', 'لا شفاعة إلا بإذنه', 'Pas d’intercession sans Sa permission'),
            blocks: [{ p: t('No one can speak for another before Allah on his own authority. Intercession on the Day of Judgement is real, but only by His permission and for whom He is pleased with — so it is asked of Allah, not of the dead or of idols.',
                'لا يتقدم أحدٌ بالشفاعة عند الله من تلقاء نفسه. والشفاعة يوم القيامة حق، لكن بإذنه ولمن رضي عنه، فتُطلب من الله لا من الأموات ولا من الأصنام.',
                'Nul ne peut intercéder auprès d’Allah de sa propre autorité. L’intercession au Jour du Jugement est réelle, mais seulement avec Sa permission et pour qui Il agrée — on la demande donc à Allah, non aux morts ni aux idoles.') }]
        },
        {
            id: 'knowledge', icon: 'visibility', title: t('His knowledge is complete', 'علمه محيط بكل شيء', 'Sa science est complète'),
            blocks: [{ p: t('“He knows what is before them and what is behind them”: what has passed, what is now and what will come. And creatures “encompass nothing of His knowledge except what He wills”: all we know, He taught us.',
                '﴿يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ﴾: ما مضى وما هو كائن وما سيكون. ﴿وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ﴾: فكل ما نعلمه هو مما علّمنا.',
                '« Il connaît ce qui est devant eux et derrière eux » : le passé, le présent et l’avenir. Et les créatures « n’embrassent de Sa science que ce qu’Il veut » : tout ce que nous savons, Il nous l’a enseigné.') }]
        },
        {
            id: 'kursi', icon: 'public', title: t('“His Kursi extends over the heavens and the earth”', '﴿وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ﴾', '« Son Kursi déborde les cieux et la terre »'),
            blocks: [
                { p: t('The Kursi is a created thing of immense size, which the heavens and the earth do not fill; Ibn ʿAbbas said it is the place of the two feet, and the Throne is greater still. Its greatness points to the greatness of its Creator, who is above His creation without resembling it.',
                    'الكرسي مخلوق عظيم وسع السماوات والأرض، وقال ابن عباس: الكرسي موضع القدمين، والعرش أعظم منه. وعظمته تدل على عظمة خالقه، العليّ فوق خلقه، الذي ليس كمثله شيء.',
                    'Le Kursi est une créature immense, que les cieux et la terre ne remplissent pas ; Ibn ʿAbbas a dit qu’il est l’emplacement des deux pieds, et le Trône est plus grand encore. Sa grandeur montre celle de son Créateur, élevé au-dessus de Sa création sans lui ressembler.') },
                { hadith: { text: t('“The seven heavens beside the Kursi are only like a ring thrown in an open desert.”', '«مَا السَّمَاوَاتُ السَّبْعُ فِي الْكُرْسِيِّ إِلَّا كَحَلْقَةٍ مُلْقَاةٍ بِأَرْضِ فَلَاةٍ».', '« Les sept cieux, auprès du Kursi, ne sont que comme un anneau jeté dans un désert. »'),
                    ref: t('Ibn Hibban 361 (Abu Dharr); al-Albani, al-Silsila al-Sahiha 109', 'ابن حبان ٣٦١ (أبو ذر)؛ الألباني، السلسلة الصحيحة ١٠٩', 'Ibn Hibban 361 (Abou Dharr) ; al-Albani, as-Silsila as-Sahiha 109') } },
                { p: t('“And their preservation does not tire Him”: keeping the heavens and the earth costs Him no effort.', '﴿وَلَا يَئُودُهُ حِفْظُهُمَا﴾: لا يُثقله ولا يُتعبه حفظ السماوات والأرض.', '« Leur garde ne Lui coûte aucune peine » : maintenir les cieux et la terre ne Lui demande aucun effort.') }
            ]
        },
        {
            id: 'aliyy', icon: 'north', title: t('The Most High, the Most Great', 'العليّ العظيم', 'Le Très-Haut, l’Immense'),
            blocks: [{ p: t('The verse closes with two names: al-ʿAliyy, high above His creation in His essence, His rank and His power; and al-ʿAzim, whose greatness nothing can measure. After all that came before, they leave the heart in awe.',
                'تُختم الآية باسمين: العليّ، العالي على خلقه بذاته وقدره وقهره، والعظيم الذي لا يُحيط بعظمته شيء. وبعد كل ما سبق، يمتلئ القلب هيبةً وتعظيماً.',
                'Le verset se clôt sur deux noms : al-ʿAliyy, élevé au-dessus de Sa création par Son essence, Son rang et Sa puissance ; et al-ʿAzim, dont rien ne mesure la grandeur. Après tout ce qui précède, le cœur est saisi de révérence.') }]
        },
        {
            id: 'protection', icon: 'shield_moon', title: t('Protection at night and after the prayer', 'الحفظ في الليل وبعد الصلاة', 'Protection la nuit et après la prière'),
            blocks: [
                { p: t('Abu Hurayra guarded the zakat of Ramadan and caught a thief three nights in a row. The third night the thief taught him: recite Ayat al-Kursi when you go to bed, and a guardian from Allah will stay with you and no devil will come near you until morning. The Prophet ﷺ said: “He told you the truth, though he is a liar. That was a devil.”',
                    'وكّل النبي ﷺ أبا هريرة بحفظ زكاة رمضان، فأتاه آتٍ ثلاث ليال، فقال له في الثالثة: إذا أويت إلى فراشك فاقرأ آية الكرسي، فلن يزال عليك من الله حافظ، ولا يقربك شيطان حتى تصبح. فقال النبي ﷺ: «صدقك وهو كذوب، ذاك شيطان».',
                    'Abou Hourayra gardait la zakat du Ramadan et attrapa un voleur trois nuits de suite. La troisième nuit, celui-ci lui apprit : récite Ayat al-Kursi en te couchant, un gardien d’Allah restera avec toi et aucun diable ne t’approchera jusqu’au matin. Le Prophète ﷺ dit : « Il t’a dit vrai, bien qu’il soit menteur. C’était un diable. »') },
                { hadith: { text: t('“He told you the truth, though he is a liar.”', '«صَدَقَكَ وَهُوَ كَذُوبٌ»', '« Il t’a dit vrai, bien qu’il soit menteur. »'), ref: t('Bukhari 2311', 'البخاري ٢٣١١', 'Boukhari 2311') } },
                { p: t('It is also recited after each obligatory prayer: “Whoever recites Ayat al-Kursi after every prescribed prayer, nothing prevents him from entering Paradise but death.”',
                    'وتُقرأ دبر كل صلاة مكتوبة: «من قرأ آية الكرسي دبر كل صلاة مكتوبة لم يمنعه من دخول الجنة إلا أن يموت».',
                    'On la récite aussi après chaque prière prescrite : « Quiconque récite Ayat al-Kursi après chaque prière prescrite, rien ne l’empêche d’entrer au Paradis sinon la mort. »') },
                { hadith: { text: t('“…nothing prevents him from entering Paradise but death.”', '«…لَمْ يَمْنَعْهُ مِنْ دُخُولِ الْجَنَّةِ إِلَّا أَنْ يَمُوتَ»', '« …rien ne l’empêche d’entrer au Paradis sinon la mort. »'),
                    ref: t('al-Nasaʾi, al-Sunan al-Kubra; sahih according to al-Albani (Sahih al-Jamiʿ 6464)', 'النسائي في السنن الكبرى، وصححه الألباني (صحيح الجامع ٦٤٦٤)', 'an-Nasaï, as-Sunan al-Kubra ; authentique selon al-Albani (Sahih al-Jamiʿ 6464)') } },
                { links: [{ href: '/fadail-as-suwar/', icon: 'verified', label: t('Virtues of surahs and verses', 'فضائل السور والآيات', 'Les mérites des sourates et versets') }, { href: '/adhkar-as-sabah-wal-masa/', icon: 'wb_twilight', label: t('Morning & evening adhkar', 'أذكار الصباح والمساء', 'Adhkar du matin et du soir') },
                    { href: '/hisn-al-muslim/', icon: 'shield_moon', label: t('Hisn al-Muslim', 'حصن المسلم', 'La Citadelle du musulman') },
                    { href: '/ar-ruqya-ash-shariyya/', icon: 'healing', label: t('Ruqya', 'الرقية الشرعية', 'La roqya') }] }
            ]
        },
        {
            id: 'lessons', icon: 'school', title: t('What it teaches you', 'ما تعلّمك إياه', 'Ce qu’il vous enseigne'),
            blocks: [
                { cards: [
                    { icon: 'looks_one', title: t('Tawhid', 'التوحيد', 'L’unicité'), text: t('Allah alone deserves worship.', 'لا يستحق العبادة إلا الله.', 'Allah seul mérite l’adoration.') },
                    { icon: 'link', title: t('Dependence', 'الافتقار', 'La dépendance'), text: t('All creation depends on Him completely.', 'الخلق كلهم مفتقرون إليه.', 'Toute la création dépend entièrement de Lui.') },
                    { icon: 'visibility', title: t('Knowledge', 'العلم', 'La science'), text: t('He knows everything; our knowledge is small.', 'يعلم كل شيء، وعلمنا قليل.', 'Il sait tout ; notre savoir est limité.') },
                    { icon: 'gavel', title: t('Authority', 'السلطان', 'L’autorité'), text: t('Nothing happens without His permission.', 'لا يكون شيء إلا بإذنه.', 'Rien n’arrive sans Sa permission.') },
                    { icon: 'bolt', title: t('Power', 'القدرة', 'La puissance'), text: t('Keeping the heavens and earth does not tire Him.', 'لا يُتعبه حفظ السماوات والأرض.', 'Garder les cieux et la terre ne Le fatigue pas.') },
                    { icon: 'north', title: t('Greatness', 'العظمة', 'La grandeur'), text: t('He is the Most High, the Most Great.', 'هو العليّ العظيم.', 'Il est le Très-Haut, l’Immense.') }] },
                { tip: t('Many Muslims know Ayat al-Kursi by heart. Recite it slowly, knowing what each phrase means: that Allah never sleeps, knows everything, owns everything and keeps you without effort. That understanding grows trust in Him and humility before Him.',
                    'كثير من المسلمين يحفظون آية الكرسي. اقرأها متمهلاً عارفاً بمعنى كل جملة: أن الله لا ينام، ويعلم كل شيء، ويملك كل شيء، ويحفظك بلا تعب. هذا الفهم يزيد التوكل عليه والتواضع بين يديه.',
                    'Beaucoup de musulmans connaissent Ayat al-Kursi par cœur. Récitez-le lentement, en sachant ce que veut dire chaque phrase : qu’Allah ne dort jamais, sait tout, possède tout et vous garde sans effort. Cette compréhension fait grandir la confiance en Lui et l’humilité devant Lui.') }
            ]
        }
    ]
};

makeGuideApp('kursi', DOC, { ar: 'تفسير آية الكرسي', en: 'Ayat al-Kursi explained', fr: 'Ayat al-Kursi expliqué' }, { saveProgress });
