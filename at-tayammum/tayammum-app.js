import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Tayammum and wiping over socks: when tayammum is allowed and how (the hadith of ʿAmmar), what breaks it, then
// wiping over leather socks (khuffs) and socks: the conditions, the duration, how, and wiping over a splint.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('“Allah does not want to place hardship on you” (5:6). No water, or water that would harm you? The earth purifies. Wearing socks in winter? Wipe over them.',
        '«مَا يُرِيدُ اللَّهُ لِيَجْعَلَ عَلَيْكُم مِّنْ حَرَجٍ» (المائدة: ٦). لا ماء، أو ماء يضرّك؟ الأرض طهور. تلبس الخفّين في الشتاء؟ امسح عليهما.',
        '« Allah ne veut pas vous imposer de gêne » (5:6). Pas d’eau, ou une eau qui te nuirait ? La terre purifie. Des chaussettes en hiver ? Essuie-les.'),
    sections: [
        {
            id: 'when', icon: 'help', title: t('When tayammum is allowed', 'متى يُشرع التيمم؟', 'Quand le tayammoum est permis'),
            blocks: [
                { verse: [5, 6, 6] },
                { list: [
                    t('No water, after looking for it reasonably, or not enough for wudu and drinking.', 'فقد الماء بعد طلبه، أو قلّته عن الوضوء والشرب.', 'Pas d’eau, après l’avoir cherchée raisonnablement, ou pas assez pour les ablutions et la boisson.'),
                    t('Illness or a wound that water would worsen or slow to heal.', 'المرض أو الجرح الذي يزيده الماء أو يؤخّر برأه.', 'Une maladie ou une blessure que l’eau aggraverait ou ralentirait.'),
                    t('Extreme cold with no way to heat the water: ʿAmr ibn al-ʿAs did tayammum after a wet dream on a freezing night, and the Prophet ﷺ smiled and said nothing (Abu Dawud 334).', 'البرد الشديد مع العجز عن تسخين الماء: تيمّم عمرو بن العاص من الجنابة في ليلة باردة، فضحك النبي ﷺ ولم يقل شيئًا (أبو داود ٣٣٤).', 'Un froid extrême sans moyen de chauffer l’eau : ʿAmr ibn al-ʿAs fit le tayammoum après une pollution nocturne par une nuit glaciale, et le Prophète ﷺ sourit sans rien dire (Abou Daoud 334).'),
                    t('It replaces both wudu and ghusl.', 'ويقوم مقام الوضوء والغسل معًا.', 'Il remplace les ablutions comme le grand lavage.')
                ] },
                { p: t('“The earth has been made for me a place of prayer and a means of purification” (Bukhari 335).', '«وَجُعِلَتْ لِيَ الْأَرْضُ مَسْجِدًا وَطَهُورًا» (البخاري ٣٣٥).', '« La terre m’a été faite lieu de prière et moyen de purification » (Boukhari 335).') }
            ]
        },
        {
            id: 'how', icon: 'back_hand', title: t('How', 'كيفيته', 'Comment'),
            blocks: [
                H('ʿAmmar rolled in the dust to purify himself from janaba. The Prophet ﷺ said: “It would have been enough for you to do this”: he struck the earth with his palms once, blew on them, then wiped his face and his hands.',
                    'تمرّغ عمار في الصعيد للجنابة، فقال النبي ﷺ: «إِنَّمَا كَانَ يَكْفِيكَ هَكَذَا»، فضرب بكفّيه الأرض ونفخ فيهما، ثم مسح بهما وجهه وكفّيه.',
                    'ʿAmmar se roula dans la poussière pour se purifier de la janaba. Le Prophète ﷺ dit : « Il t’aurait suffi de faire ceci » : il frappa la terre de ses paumes une fois, souffla dessus, puis s’essuya le visage et les mains.',
                    t('Bukhari 347', 'البخاري ٣٤٧', 'Boukhari 347')),
                { steps: [
                    { title: t('Intend and say Bismillah', 'انوِ وسمِّ', 'Prends l’intention et dis Bismillah'), text: t('The intention is in the heart, not said aloud.', 'النية في القلب ولا يُتلفّظ بها.', 'L’intention est dans le cœur, sans la prononcer.') },
                    { title: t('Strike the earth once', 'اضرب الأرض ضربة واحدة', 'Frappe la terre une fois'), text: t('With both palms, on clean earth, sand, stone or a dusty surface.', 'بكفّيك، على تراب طاهر أو رمل أو حجر أو ما عليه غبار.', 'Des deux paumes, sur une terre propre, du sable, une pierre ou une surface poussiéreuse.') },
                    { title: t('Wipe the face', 'امسح وجهك', 'Essuie le visage'), text: t('Once, the whole face.', 'مرة واحدة، الوجه كله.', 'Une fois, tout le visage.') },
                    { title: t('Wipe the hands', 'امسح كفّيك', 'Essuie les mains'), text: t('The back of each hand with the other palm, up to the wrists.', 'ظاهر كل كفّ بباطن الأخرى، إلى الرسغين.', 'Le dos de chaque main avec l’autre paume, jusqu’aux poignets.') }
                ] },
                { list: [
                    t('It is broken by whatever breaks wudu, and by finding water, or being able to use it again.', 'ينقضه ما ينقض الوضوء، ووجود الماء أو القدرة على استعماله.', 'Il est annulé par ce qui annule les ablutions, et par la découverte de l’eau, ou la capacité de l’utiliser à nouveau.'),
                    t('A prayer prayed with tayammum is not repeated if water is found after it.', 'ومن صلّى بالتيمم ثم وجد الماء بعد الصلاة لم يُعِد.', 'Une prière faite avec le tayammoum n’est pas refaite si l’on trouve l’eau ensuite.')
                ] }
            ]
        },
        {
            id: 'khuff', icon: 'steps', title: t('Wiping over socks', 'المسح على الخفّين', 'Essuyer les chaussettes'),
            blocks: [
                H('Al-Mughira went to remove the Prophet’s khuffs as he made wudu. He said: “Leave them, for I put them on while pure,” and wiped over them.',
                    'أهوى المغيرة لينزع خفّي النبي ﷺ وهو يتوضّأ، فقال: «دَعْهُمَا، فَإِنِّي أَدْخَلْتُهُمَا طَاهِرَتَيْنِ»، فمسح عليهما.',
                    'Al-Moughira voulut retirer les khuffs du Prophète ﷺ pendant ses ablutions. Il dit : « Laisse-les, je les ai mis en état de pureté », et les essuya.',
                    t('Bukhari 206', 'البخاري ٢٠٦', 'Boukhari 206')),
                { steps: [
                    { title: t('Condition', 'الشرط', 'La condition'), text: t('Put them on after a complete wudu with water.', 'أن تلبسهما بعد وضوء كامل بالماء.', 'Les mettre après des ablutions complètes à l’eau.') },
                    { title: t('Duration', 'المدة', 'La durée'), text: t('A day and a night at home, three days and nights when travelling (Muslim 276). Most scholars count it from the first time wudu is broken after putting them on; others from the first wiping.', 'يوم وليلة للمقيم، وثلاثة أيام بلياليهن للمسافر (مسلم ٢٧٦). وتبدأ عند الجمهور من أول حدث بعد اللبس، وعند آخرين من أول مسح.', 'Un jour et une nuit chez soi, trois jours et nuits en voyage (Mouslim 276). La plupart la comptent depuis la première invalidation des ablutions après les avoir mis ; d’autres depuis le premier essuyage.') },
                    { title: t('How', 'الكيفية', 'Comment'), text: t('Wet your hands and wipe once over the top of each foot, from the toes towards the shin. Not underneath: “if religion were by opinion, the underside would be more worth wiping” (Abu Dawud 162).', 'تبلّ يديك وتمسح ظاهر كل خفّ مرة، من الأصابع إلى الساق، لا أسفله: «لَوْ كَانَ الدِّينُ بِالرَّأْيِ لَكَانَ أَسْفَلُ الْخُفِّ أَوْلَى بِالْمَسْحِ مِنْ أَعْلَاهُ» (أبو داود ١٦٢).', 'Mouille tes mains et essuie une fois le dessus de chaque pied, des orteils vers la jambe. Pas en dessous : « si la religion était affaire d’opinion, le dessous mériterait plus d’être essuyé » (Abou Daoud 162).') },
                    { title: t('Ends with', 'ينتهي بـ', 'Prend fin par'), text: t('The end of the duration, taking them off, or janaba (which needs a full ghusl).', 'انتهاء المدة، أو خلعهما، أو الجنابة فلا بدّ من الغسل.', 'La fin de la durée, le fait de les retirer, ou la janaba (qui demande le grand lavage).') }
                ] },
                { list: [
                    t('Cloth socks: many scholars allow wiping over them as over leather ones, as several Companions did.', 'الجوارب: أجاز كثير من العلماء المسح عليها كالخفّين، وقد فعله جمع من الصحابة.', 'Chaussettes en tissu : beaucoup de savants permettent de les essuyer comme les khuffs, comme le firent plusieurs Compagnons.'),
                    t('A cast, splint or bandage: wipe over it in wudu and ghusl, with no time limit, as long as it is needed.', 'الجبيرة أو اللفافة: تمسح عليها في الوضوء والغسل بلا توقيت ما دامت الحاجة.', 'Un plâtre, une attelle ou un bandage : on l’essuie dans les ablutions et le grand lavage, sans limite de temps, tant qu’il le faut.')
                ] },
                { links: [
                    { href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') },
                    { href: '/at-tahara/', icon: 'clean_hands', label: t('Purity', 'الطهارة', 'La purification') }
                ] }
            ]
        }
    ]
};

makeGuideApp('tayammum', DOC, { ar: 'التيمم والمسح على الخفين', en: 'Tayammum and wiping over socks', fr: 'Le tayammoum et l’essuyage des chaussettes' }, { saveProgress });
