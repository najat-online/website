import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Praying on the move: voluntary prayer on a mount facing where it goes (Bukhari 1093, 1105; Muslim 700 with 2:115),
// the obligatory prayer on the ground facing the qibla (Bukhari 400), gestures for rukuʿ and sujud with sujud lower
// (Abu Dawud 1227), standing if you can (Bukhari 1117); applied to the plane, train, car and ship.
const DOC = {
    lead: t('On a camel, in a plane, a train or a ship: how the Prophet ﷺ prayed on the move, and how to pray today.',
        'على الراحلة، وفي الطائرة والقطار والسفينة: كيف صلّى النبي ﷺ وهو يسير، وكيف نصلي اليوم.',
        'À dos de chameau, en avion, en train ou en bateau : comment le Prophète ﷺ priait en route, et comment prier aujourd’hui.'),
    sections: [
        {
            id: 'sunnah', icon: 'pets', title: t('On the back of a camel', 'على ظهر الراحلة', 'À dos de chameau'),
            blocks: [
                { hadith: { text: t('“The Messenger of Allah ﷺ would pray on his mount wherever it faced; when he wanted to pray the obligatory prayer, he dismounted and faced the qibla.”', '«كَانَ رَسُولُ اللَّهِ ﷺ يُصَلِّي عَلَى رَاحِلَتِهِ حَيْثُ تَوَجَّهَتْ، فَإِذَا أَرَادَ الْفَرِيضَةَ نَزَلَ فَاسْتَقْبَلَ الْقِبْلَةَ».', '« Le Messager d’Allah ﷺ priait sur sa monture où qu’elle se dirige ; quand il voulait prier l’obligatoire, il descendait et faisait face à la qibla. »'), ref: t('Bukhari 400 (Jabir)', 'البخاري ٤٠٠ (جابر)', 'Boukhari 400 (Jabir)') } },
                { p: t('Ibn ʿUmar said the verse “Wherever you turn, there is the Face of Allah” (2:115) concerns this voluntary prayer on the mount (Muslim 700). He ﷺ prayed by gestures of the head (Bukhari 1105), making the prostration lower than the bowing (Abu Dawud 1227).',
                    'قال ابن عمر: إن قوله تعالى ﴿فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ﴾ (البقرة: ١١٥) نزل في هذه النافلة على الراحلة (مسلم ٧٠٠). وكان ﷺ يومئ برأسه (البخاري ١١٠٥)، ويجعل السجود أخفض من الركوع (أبو داود ١٢٢٧).',
                    'Ibn ʿOumar dit que le verset « Où que vous vous tourniez, là est la Face d’Allah » (2:115) concerne cette prière surérogatoire sur la monture (Mouslim 700). Il ﷺ priait par des gestes de la tête (Boukhari 1105), faisant la prosternation plus basse que l’inclinaison (Abou Daoud 1227).') }
            ]
        },
        {
            id: 'how', icon: 'format_list_numbered', title: t('How to pray on board', 'كيف تصلي وأنت راكب', 'Comment prier à bord'),
            blocks: [
                { steps: [
                    { title: t('Voluntary prayer: in your seat', 'النافلة: في مقعدك', 'Le surérogatoire : à ta place'), text: t('Pray seated, facing the way you travel; face the qibla at the opening takbir if it is easy.', 'صلِّ جالساً إلى جهة سيرك، واستقبل القبلة عند تكبيرة الإحرام إن تيسّر.', 'Prie assis, dans le sens de la marche ; fais face à la qibla au takbir d’ouverture si c’est facile.') },
                    { title: t('Bow and prostrate by gesture', 'الركوع والسجود إيماءً', 'S’incliner et se prosterner par geste'), text: t('Lean your head forward for rukuʿ, and lower for sujud. Say the same words as always: «Subhana Rabbiya al-ʿAzim», «Subhana Rabbiya al-Aʿla».', 'أومئ برأسك للركوع، واخفض أكثر للسجود، وقل الأذكار نفسها: «سبحان ربي العظيم»، «سبحان ربي الأعلى».', 'Penche la tête en avant pour le roukouʿ, plus bas pour la prosternation. Dis les mêmes paroles : « Soubhana Rabbiya al-ʿAzim », « Soubhana Rabbiya al-Aʿla ».') },
                    { title: t('Obligatory prayer: on the ground if you can', 'الفريضة: على الأرض إن استطعت', 'L’obligatoire : au sol si possible'), text: t('Pray it before boarding or after landing, or combine Dhuhr with ʿAsr and Maghrib with ʿIsha as a traveller.', 'صلِّها قبل الركوب أو بعد النزول، أو اجمع الظهر مع العصر والمغرب مع العشاء جمع المسافر.', 'Prie-la avant d’embarquer ou après l’arrivée, ou réunis Dhohr et ʿAsr, Maghrib et ʿIcha en tant que voyageur.') },
                    { title: t('If its time would end on board', 'إن خشيت خروج وقتها', 'Si son temps finit à bord'), text: t('Pray it on board, do not let it pass: stand and face the qibla if you can — at the back of the plane, in a train corridor, on a ship’s deck — and bow and prostrate fully; if not, sit and gesture. “Pray standing; if you cannot, then sitting; if you cannot, then on your side” (Bukhari 1117).', 'صلِّها في مكانك ولا تفوّتها: قف واستقبل القبلة إن استطعت — في مؤخرة الطائرة أو ممر القطار أو سطح السفينة — واركع واسجد تامّاً، وإلا فاجلس وأومئ. «صلِّ قائماً، فإن لم تستطع فقاعداً، فإن لم تستطع فعلى جنب» (البخاري ١١١٧).', 'Prie-la à bord, ne la laisse pas passer : debout face à la qibla si tu peux — au fond de l’avion, dans le couloir du train, sur le pont du bateau — en t’inclinant et te prosternant pleinement ; sinon assis, par gestes. « Prie debout ; si tu ne peux pas, assis ; si tu ne peux pas, sur le côté » (Boukhari 1117).') },
                    { title: t('Purity on board', 'الطهارة في السفر', 'La pureté à bord'), text: t('Make wudu in the washroom with little water; if there is no water or you cannot use it, tayammum is allowed.', 'توضأ في دورة المياه بقليل من الماء، فإن لم تجده أو عجزت عنه فتيمّم.', 'Fais tes ablutions aux toilettes avec peu d’eau ; s’il n’y a pas d’eau ou que tu ne peux l’utiliser, le tayammoum est permis.') }
                ] },
                { cards: [
                    { icon: 'flight', title: t('Plane', 'الطائرة', 'Avion'), text: t('Follow the sun where you are for the times; the qibla is shown on many in-flight maps.', 'اتبع الشمس حيث أنت في المواقيت، وكثير من خرائط الرحلة تبيّن القبلة.', 'Suis le soleil là où tu es pour les horaires ; beaucoup de cartes de vol indiquent la qibla.') },
                    { icon: 'train', title: t('Train', 'القطار', 'Train'), text: t('A corridor or the space between carriages is often enough to stand and prostrate.', 'يكفي غالباً الممر أو ما بين العربات للقيام والسجود.', 'Un couloir ou l’espace entre les voitures suffit souvent pour se tenir debout et se prosterner.') },
                    { icon: 'directions_car', title: t('Car', 'السيارة', 'Voiture'), text: t('Stop and pray on the ground; the obligatory prayer is not prayed while driving.', 'توقف وصلِّ على الأرض؛ لا تُصلّى الفريضة وأنت تقود.', 'Arrête-toi et prie au sol ; l’obligatoire ne se prie pas en conduisant.') },
                    { icon: 'sailing', title: t('Ship', 'السفينة', 'Bateau'), text: t('Pray standing facing the qibla, turning with the ship if it turns, unless you fear falling.', 'صلِّ قائماً مستقبلاً القبلة، وتحوّل معها إن دارت، إلا أن تخاف السقوط.', 'Prie debout face à la qibla, en tournant si le bateau tourne, sauf si tu crains de tomber.') }
                ] },
                { links: [{ href: '/salat-al-musafir/', icon: 'luggage', label: t('Prayer when travelling', 'صلاة المسافر', 'La prière en voyage') }, { href: '/ittijah-al-qibla/', icon: 'explore', label: t('Qibla', 'القبلة', 'Qibla') }] }
            ]
        }
    ]
};

makeGuideApp('rakib', DOC, { ar: 'الصلاة على المركوب', en: 'Praying on the move', fr: 'Prier en route' }, { saveProgress });
