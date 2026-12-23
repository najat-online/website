import { t } from './guide.js';

/**
 * What the words of the common adhkar mean: one short explanation per phrase, for the pages that count or teach them
 * (the misbaha, salli ʿala an-Nabi, the seven treasures). meaningsSection(ids) gives a guide section
 * (lib/guide.js) with the phrases asked for, in that order, each a question that opens on its meaning.
 * Hadith numbers checked in /api/hadith; Muslim is cited by its usual (ʿAbd al-Baqi) numbers.
 */
export const MEANINGS = {
    subhanallah: {
        q: t('subḥān Allāh — Glory be to Allah', 'سُبْحَانَ اللَّهِ', 'soubhân Allâh — Gloire à Allah'),
        a: t('Tasbih is declaring Allah far above every flaw, every weakness, every partner and anything unworthy of Him. The word comes from sabḥ, to be far and swift: you set Him apart from all that does not befit Him. It is the dhikr of the angels (2:30) and of all creation: “there is nothing that does not glorify His praise” (17:44).',
            'التسبيح تنزيه الله عن كل نقص وعيب وشريك وعن كل ما لا يليق به. وأصله من السَّبْح وهو البُعد والإسراع: تُبعده عن كل ما لا يليق بجلاله. وهو ذكر الملائكة (البقرة ٣٠) وذكر الخلق كلهم: ﴿وَإِنْ مِنْ شَيْءٍ إِلَّا يُسَبِّحُ بِحَمْدِهِ﴾ (الإسراء ٤٤).',
            'Le tasbih, c’est déclarer Allah exempt de tout défaut, de toute faiblesse, de tout associé et de tout ce qui ne Lui convient pas. Le mot vient de sabh, s’éloigner, aller vite : tu L’élèves au-dessus de ce qui n’est pas digne de Lui. C’est le dhikr des anges (2:30) et de toute la création : « il n’est rien qui ne célèbre Sa louange » (17:44).')
    },
    alhamdulillah: {
        q: t('al-ḥamdu lillāh — All praise is for Allah', 'الْحَمْدُ لِلَّهِ', 'al-hamdou lillâh — La louange est à Allah'),
        a: t('Ḥamd is praise with love and reverence: for who Allah is (His perfect Names and attributes) and for what He gives. The «al-» makes it all praise: every praise, wherever it is, belongs to Him. It opens the Quran (1:2), it is said in ease and in hardship, and “it fills the scale” (Muslim 223).',
            'الحمد ثناء مع محبة وتعظيم: على ما هو أهله من الأسماء الحسنى والصفات العلى، وعلى نعمه. و«ال» للاستغراق: كل حمد حيثما كان فهو لله. به افتُتح القرآن (الفاتحة ٢)، ويُقال في السراء والضراء، و«تَمْلَأُ الْمِيزَانَ» (مسلم ٢٢٣).',
            'Le hamd est une louange faite d’amour et de révérence : pour ce qu’Allah est (Ses Noms et attributs parfaits) et pour ce qu’Il donne. Le « al- » en fait toute la louange : toute louange, où qu’elle soit, Lui revient. Il ouvre le Coran (1:2), se dit dans l’aisance comme dans l’épreuve, et « il remplit la balance » (Mouslim 223).')
    },
    allahuakbar: {
        q: t('Allāhu akbar — Allah is the Greatest', 'اللَّهُ أَكْبَرُ', 'Allâhou akbar — Allah est le plus Grand'),
        a: t('Allah is greater than everything: greater than what you fear, than what you love, than what keeps you busy, and greater than any description. That is why it opens the prayer: whatever was in your hands is set behind you. It is said on the Eids, on high places, and at every rise of the adhan.',
            'الله أكبر من كل شيء: أكبر مما تخاف، ومما تحب، ومما يشغلك، وأكبر من أن يُحاط به وصفًا. ولذلك تُفتتح بها الصلاة، فيُطرح ما في يديك وراءك. وتُقال في العيدين، وعند الصعود، وفي الأذان.',
            'Allah est plus grand que tout : que ce que tu crains, que ce que tu aimes, que ce qui t’occupe, et plus grand que toute description. C’est pourquoi elle ouvre la prière : ce que tu tenais passe derrière toi. On la dit aux Aïds, en montant, et dans l’adhan.')
    },
    tahlil: {
        q: t('lā ilāha illā Allāh — There is no god but Allah', 'لَا إِلَهَ إِلَّا اللَّهُ', 'lâ ilâha illâ Allâh — Nulle divinité excepté Allah'),
        a: t('The word of tawhid, in two halves: a denial, “no god”, which rejects every false object of worship, and an affirmation, “but Allah”, which gives worship to Him alone. It is the first pillar of Islam, the key to Paradise, and “the best remembrance” (Tirmidhi 3383).',
            'كلمة التوحيد، ولها ركنان: نفي «لا إله» يُبطل كل معبود سوى الله، وإثبات «إلا الله» يجعل العبادة له وحده. وهي أول أركان الإسلام، ومفتاح الجنة، و«أَفْضَلُ الذِّكْرِ» (الترمذي ٣٣٨٣).',
            'La parole du tawhid, en deux moitiés : une négation, « nulle divinité », qui rejette tout faux objet d’adoration, et une affirmation, « excepté Allah », qui Lui réserve l’adoration. C’est le premier pilier de l’islam, la clé du Paradis, et « la meilleure évocation » (Tirmidhi 3383).')
    },
    istighfar: {
        q: t('astaghfiru Allāh — I seek the forgiveness of Allah', 'أَسْتَغْفِرُ اللَّهَ', 'astaghfirou Allâh — Je demande pardon à Allah'),
        a: t('Maghfira comes from ghafr, to cover: the mighfar is the helmet that covers and protects the head. So you ask Allah to cover the sin, to pardon it, and to protect you from what it brings, in this world and the next. Said with regret and the will not to return, it is repentance.',
            'المغفرة من الغَفْر وهو الستر، ومنه المِغْفَر: الخوذة تستر الرأس وتقيه. فأنت تسأل الله أن يستر الذنب ويتجاوز عنه ويقيك عاقبته في الدنيا والآخرة. فإن قلته مع الندم والعزم على ألا تعود فهو توبة.',
            'Maghfira vient de ghafr, couvrir : le mighfar est le casque qui couvre et protège la tête. Tu demandes donc à Allah de couvrir le péché, de le pardonner et de te protéger de ses suites, ici-bas et dans l’au-delà. Dite avec regret et la volonté de ne pas recommencer, c’est un repentir.')
    },
    salawat: {
        q: t('Allāhumma ṣalli ʿalā Muḥammad — O Allah, send prayers upon Muhammad', 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', 'Allâhoumma salli ʿalâ Mouhammad — Ô Allah, prie sur Muhammad'),
        a: t('Abu al-ʿAliya explained: “Allah’s prayer on him is His praise of him before the angels” (quoted by al-Bukhari). So you ask Allah to raise the mention of His Prophet ﷺ in the highest company. It is a duʿa for him, and it comes back to you tenfold (Muslim 408).',
            'قال أبو العالية: «صلاة الله ثناؤه عليه عند الملائكة» (ذكره البخاري). فأنت تسأل الله أن يُعلي ذكر نبيه ﷺ في الملأ الأعلى. وهي دعاء له، يعود عليك عشرًا (مسلم ٤٠٨).',
            'Abou al-ʿAliya a expliqué : « La prière d’Allah sur lui est Son éloge de lui devant les anges » (cité par al-Boukhari). Tu demandes donc à Allah d’élever la mention de Son Prophète ﷺ dans la compagnie la plus haute. C’est une invocation pour lui, qui te revient dix fois (Mouslim 408).')
    },
    'salat-nabi': {
        q: t('ṣalli wa sallim — send prayers and peace', 'صَلِّ وَسَلِّمْ', 'salli wa sallim — prie et salue'),
        a: t('To the prayer (ṣalāt, His praise of him) the salām adds peace: you ask that he ﷺ be kept safe, and his honour, his message and his Sunnah with him. Allah commands both together: “send prayers on him and greet him with peace” (33:56).',
            'ويزيد السلام على الصلاة (ثناء الله عليه) معنى السلامة: تسأل أن يُسلَّم ﷺ، وأن تُسلَّم معه حرمته ورسالته وسنته. وقد أمر الله بهما معًا: ﴿صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا﴾ (الأحزاب ٥٦).',
            'À la prière (salât, Son éloge de lui) le salâm ajoute la paix : tu demandes qu’il ﷺ soit préservé, et avec lui son honneur, son message et sa Sunna. Allah ordonne les deux ensemble : « priez sur lui et saluez-le » (33:56).')
    },
    ibrahimiyya: {
        q: t('The Ibrahimi prayer', 'الصلاة الإبراهيمية', 'La prière abrahamique'),
        a: t('It asks for two things for the Prophet ﷺ and his family: the prayer (praise in the highest company) and baraka, blessing that grows and lasts, as Allah gave them to Ibrahim and his family, the father of the prophets. It ends with two Names: al-Ḥamīd, the One praised for all He does, and al-Majīd, vast in glory and generosity.',
            'تسأل للنبي ﷺ وآله أمرين: الصلاة (الثناء في الملأ الأعلى) والبركة، وهي الخير النامي الدائم، كما أعطاهما الله إبراهيم وآله، أبا الأنبياء. وتُختم باسمين: الحميد المحمود في أفعاله كلها، والمجيد الواسع المجد والكرم.',
            'Elle demande deux choses pour le Prophète ﷺ et sa famille : la prière (l’éloge dans la compagnie la plus haute) et la baraka, un bien qui croît et qui dure, comme Allah les a données à Ibrahim et sa famille, le père des prophètes. Elle se termine par deux Noms : al-Hamîd, Celui qui est loué pour tout ce qu’Il fait, et al-Majîd, immense en gloire et en générosité.')
    },
    hawqala: {
        q: t('lā ḥawla wa lā quwwata illā billāh — No might nor power except with Allah', 'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', 'lâ hawla wa lâ qouwwata illâ billâh — Ni force ni puissance qu’en Allah'),
        a: t('Ḥawl is moving from one state to another; quwwa is the strength to do it. So: I cannot turn away from a sin, nor find the strength for a good deed, except by Allah. It admits your weakness and hands the matter to Him. It is the answer to «ḥayya ʿalā aṣ-ṣalāh» in the adhan (Muslim 385).',
            'الحول التحوّل من حال إلى حال، والقوة القدرة عليه. فالمعنى: لا تحوّل لي عن معصية، ولا قوة لي على طاعة، إلا بالله. فهي اعتراف بالعجز وتفويض للأمر إليه. وهي جواب «حي على الصلاة» في الأذان (مسلم ٣٨٥).',
            'Le hawl, c’est passer d’un état à un autre ; la qouwwa, la force de le faire. Donc : je ne peux me détourner d’un péché, ni trouver la force d’une bonne œuvre, que par Allah. Elle avoue ta faiblesse et Lui remet l’affaire. C’est la réponse à « hayya ʿalâ as-salâh » dans l’adhan (Mouslim 385).')
    },
    subhanallahwabihamdihi: {
        q: t('subḥān Allāhi wa bi-ḥamdih — Glory and praise be to Allah', 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', 'soubhân Allâhi wa bi-hamdih — Gloire et louange à Allah'),
        a: t('It joins the two halves of praising Allah: denying every flaw (tasbih) and affirming every perfection (ḥamd). “I glorify Him, and with His praise”: you set Him above all that is not fitting while praising Him for all that is. With «subḥān Allāh al-ʿAẓīm», “light on the tongue, heavy in the scale” (Bukhari 6406).',
            'تجمع شطري الثناء على الله: نفي كل نقص (التسبيح) وإثبات كل كمال (الحمد). «أسبّحه متلبّسًا بحمده»: تنزّهه عما لا يليق، وتحمده على ما هو أهله. ومع «سبحان الله العظيم» «خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ» (البخاري ٦٤٠٦).',
            'Elle réunit les deux moitiés de la louange d’Allah : nier tout défaut (tasbih) et affirmer toute perfection (hamd). « Je Le glorifie, et par Sa louange » : tu L’élèves au-dessus de ce qui ne convient pas tout en Le louant pour ce qu’Il est. Avec « soubhân Allâh al-ʿAzîm », « légères sur la langue, lourdes dans la balance » (Boukhari 6406).')
    },
    subhanallahaladhim: {
        q: t('subḥān Allāh al-ʿAẓīm — Glory be to Allah, the Magnificent', 'سُبْحَانَ اللَّهِ الْعَظِيمِ', 'soubhân Allâh al-ʿAzîm — Gloire à Allah, l’Immense'),
        a: t('Tasbih joined to His Name al-ʿAẓīm: the One whose greatness has no limit, in His essence, His attributes and His acts. It is also said in rukuʿ («subḥāna rabbiya l-ʿaẓīm»): bowing the body while declaring the greatness of the Lord.',
            'تسبيح مقرون باسمه العظيم: الذي لا حدّ لعظمته في ذاته وصفاته وأفعاله. ويُقال في الركوع «سبحان ربي العظيم»: انحناء الجسد مع تعظيم الرب.',
            'Le tasbih joint à Son Nom al-ʿAzîm : Celui dont la grandeur n’a pas de limite, dans Son essence, Ses attributs et Ses actes. On le dit aussi au roukouʿ (« soubhâna rabbiya l-ʿazîm ») : le corps s’incline tandis qu’on proclame la grandeur du Seigneur.')
    }
};

/** A guide section «What the words mean» with the phrases asked for, in that order. */
export function meaningsSection(ids, id = 'meanings') {
    return {
        id, icon: 'lightbulb', title: t('What the words mean', 'معاني الأذكار', 'Ce que veulent dire les mots'),
        blocks: [
            { p: t('Dhikr weighs more when the heart knows what the tongue says. Open a phrase to read its meaning.', 'يعظم الذكر إذا علم القلب ما يقوله اللسان. افتح كل ذكر لتقرأ معناه.', 'Le dhikr pèse davantage quand le cœur sait ce que dit la langue. Ouvre une formule pour lire son sens.') },
            { qa: ids.filter(k => MEANINGS[k]).map(k => MEANINGS[k]) }
        ]
    };
}
