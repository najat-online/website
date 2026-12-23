import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Hadiths that are not authentic: the warning, well-known sayings wrongly given to the Prophet ﷺ (with what is
// authentic instead, when there is), and how to check before sharing. Gradings are those of the hadith masters
// named; hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });
const Q = (q, a) => ({ q, a });

const DOC = {
    lead: t('Many sayings travel in messages, videos and sermons with “the Prophet ﷺ said” in front of them, and he never said them. Lying about him is not like any other lie; repeating it without checking is a share in it.',
        'تنتشر في الرسائل والمقاطع والخطب أقوال يُقدَّم لها بـ«قال النبي ﷺ» ولم يقلها. والكذب عليه ليس ككذب على غيره، ونشره دون تثبّت مشاركة فيه.',
        'Beaucoup de paroles circulent dans les messages, les vidéos et les sermons précédées de « le Prophète ﷺ a dit », alors qu’il ne les a jamais dites. Mentir sur lui n’est pas un mensonge comme un autre ; le répéter sans vérifier, c’est y prendre part.'),
    sections: [
        {
            id: 'warning', icon: 'gpp_bad', title: t('The warning', 'التحذير', 'L’avertissement'),
            blocks: [
                H('“Whoever lies about me deliberately, let him take his seat in the Fire.”',
                    '«وَمَنْ كَذَبَ عَلَيَّ مُتَعَمِّدًا فَلْيَتَبَوَّأْ مَقْعَدَهُ مِنَ النَّارِ».',
                    '« Quiconque ment sur moi délibérément, qu’il prenne sa place dans le Feu. »',
                    t('Bukhari 110 (Abu Hurayra); narrated by many Companions', 'البخاري ١١٠ (أبو هريرة)، ورواه جمع من الصحابة', 'Boukhari 110 (Abou Hourayra) ; rapporté par de nombreux Compagnons')),
                H('“It is enough of a sin for a person to repeat everything he hears.”',
                    '«كَفَى بِالْمَرْءِ إِثْمًا أَنْ يُحَدِّثَ بِكُلِّ مَا سَمِعَ».',
                    '« Il suffit comme péché à une personne de répéter tout ce qu’elle entend. »',
                    t('Abu Dawud 4992 (Abu Hurayra)', 'أبو داود ٤٩٩٢ (أبو هريرة)', 'Abou Daoud 4992 (Abou Hourayra)')),
                { verse: [49, 6] }
            ]
        },
        {
            id: 'list', icon: 'report', title: t('Well-known, but not his words', 'مشهورة وليست من كلامه', 'Célèbres, mais pas ses paroles'),
            blocks: [
                { p: t('Each of these is judged weak, fabricated or without any chain by the hadith masters. Some have a sound meaning from elsewhere; even so, they may not be said in his name.',
                    'كل هذه حكم عليها أئمة الحديث بالضعف أو الوضع أو أنها لا أصل لها. وبعضها معناه صحيح من أدلة أخرى، ومع ذلك لا يجوز نسبتها إليه.',
                    'Chacune est jugée faible, inventée ou sans aucune chaîne par les maîtres du hadith. Certaines ont un sens juste par d’autres preuves ; même alors, on ne peut les dire en son nom.') },
                { qa: [
                    Q(t('“Seek knowledge even if it is in China.”', '«اطلبوا العلم ولو بالصين».', '« Cherchez la science, fût-ce en Chine. »'), t('Not authentic: Ibn Hibban called it false, and many judged it fabricated. Authentic instead: “Seeking knowledge is an obligation on every Muslim” (Ibn Majah 224), and “whoever takes a path seeking knowledge, Allah makes easy for him a path to Paradise” (Muslim 2699).', 'لا يصح: قال ابن حبان باطل، وحكم عليه كثيرون بالوضع. والصحيح بدله: «طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ» (ابن ماجه ٢٢٤)، و«مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ» (مسلم ٢٦٩٩).', 'Non authentique : Ibn Hibban l’a dit faux, et beaucoup l’ont jugé inventé. Authentique à la place : « Chercher la science est une obligation pour tout musulman » (Ibn Maja 224), et « quiconque prend un chemin en quête de science, Allah lui facilite un chemin vers le Paradis » (Mouslim 2699).')),
                    Q(t('“The disagreement of my Umma is a mercy.”', '«اختلاف أمتي رحمة».', '« La divergence de ma communauté est une miséricorde. »'), t('No chain at all: as-Subki said he knew of none, sound or weak. The Quran praises unity: “hold fast to the rope of Allah all together” (3:103).', 'لا إسناد له: قال السبكي لم أقف له على سند صحيح ولا ضعيف. والقرآن يحمد الاجتماع: ﴿وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا﴾ (آل عمران ١٠٣).', 'Aucune chaîne : as-Soubki a dit n’en connaître aucune, ni sûre ni faible. Le Coran loue l’union : « attachez-vous tous ensemble au câble d’Allah » (3:103).')),
                    Q(t('“Paradise is under the feet of mothers.”', '«الجنة تحت أقدام الأمهات».', '« Le Paradis est sous les pieds des mères. »'), t('This wording is weak. Authentic instead: a man wished to go out to fight and the Prophet ﷺ asked: “Do you have a mother?” — “Yes.” — “Then stay with her, for Paradise is under her feet” (an-Nasaʾi 3104).', 'بهذا اللفظ ضعيف. والصحيح بدله: أراد رجل الجهاد فقال ﷺ: «هَلْ لَكَ مِنْ أُمٍّ؟» قال: نعم، قال: «فَالْزَمْهَا فَإِنَّ الْجَنَّةَ تَحْتَ رِجْلَيْهَا» (النسائي ٣١٠٤).', 'Cette formulation est faible. Authentique à la place : un homme voulait partir combattre, le Prophète ﷺ demanda : « As-tu une mère ? » — « Oui. » — « Reste auprès d’elle, car le Paradis est sous ses pieds » (an-Nasaʾi 3104).')),
                    Q(t('“Cleanliness is half of faith.”', '«النظافة من الإيمان».', '« La propreté fait partie de la foi. »'), t('Not with this wording. Authentic: “Purity (aṭ-ṭuhūr) is half of faith” (Muslim 223), which is about wudu and ghusl, and more.', 'لا يصح بهذا اللفظ. والصحيح: «الطُّهُورُ شَطْرُ الْإِيمَانِ» (مسلم ٢٢٣)، وهو الوضوء والغسل وما في معناهما.', 'Pas sous cette forme. Authentique : « La purification (at-touhour) est la moitié de la foi » (Mouslim 223), qui concerne les ablutions, le ghousl, et plus.')),
                    Q(t('“Love of the homeland is part of faith.”', '«حب الوطن من الإيمان».', '« L’amour de la patrie fait partie de la foi. »'), t('Fabricated, as as-Saghani and others said. Loving one’s land is natural; the Prophet ﷺ said of Mecca that it was the dearest land to him, but this saying is not his.', 'موضوع كما قال الصغاني وغيره. وحب البلد فطري، وقد قال ﷺ عن مكة إنها أحب البلاد إليه، لكن هذه العبارة ليست من كلامه.', 'Inventé, comme l’ont dit as-Saghani et d’autres. Aimer sa terre est naturel ; le Prophète ﷺ a dit de La Mecque qu’elle lui était la terre la plus chère, mais cette phrase n’est pas de lui.')),
                    Q(t('“We have returned from the lesser jihad to the greater jihad (of the soul).”', '«رجعنا من الجهاد الأصغر إلى الجهاد الأكبر».', '« Nous revenons du petit jihad au grand jihad (celui de l’âme). »'), t('No basis according to Ibn Taymiyya; al-Bayhaqi called its chain weak. Striving against the soul is real and praised, but not with these words.', 'لا أصل له عند ابن تيمية، وضعّف البيهقي إسناده. ومجاهدة النفس حق ممدوح، لكن لا بهذا اللفظ.', 'Sans fondement selon Ibn Taymiyya ; al-Bayhaqi a jugé sa chaîne faible. Lutter contre l’âme est réel et louable, mais pas avec ces mots.')),
                    Q(t('“Whoever knows himself knows his Lord.”', '«من عرف نفسه فقد عرف ربه».', '« Qui se connaît soi-même connaît son Seigneur. »'), t('Not a hadith, as an-Nawawi and Ibn Taymiyya said.', 'ليس بحديث، كما قال النووي وابن تيمية.', 'Ce n’est pas un hadith, comme l’ont dit an-Nawawi et Ibn Taymiyya.')),
                    Q(t('“Work for your world as if you will live forever, and for your hereafter as if you will die tomorrow.”', '«اعمل لدنياك كأنك تعيش أبدًا، واعمل لآخرتك كأنك تموت غدًا».', '« Travaille pour ton monde comme si tu vivais éternellement, et pour ton au-delà comme si tu mourais demain. »'), t('Not authentic from the Prophet ﷺ; at most a saying attributed to some of the early Muslims.', 'لا يصح مرفوعًا إلى النبي ﷺ، وغايته أن يُنسب إلى بعض السلف.', 'Non authentique du Prophète ﷺ ; tout au plus une parole attribuée à certains des premiers musulmans.')),
                    Q(t('“The ink of the scholar is holier than the blood of the martyr.”', '«مداد العلماء أفضل من دم الشهداء».', '« L’encre du savant est plus sainte que le sang du martyr. »'), t('Fabricated according to the hadith critics. The virtue of knowledge is proven by many authentic texts; this one is not among them.', 'موضوع عند النقاد. وفضل العلم ثابت بنصوص صحيحة كثيرة، ليس هذا منها.', 'Inventé selon les critiques du hadith. Le mérite du savoir est établi par de nombreux textes authentiques ; celui-ci n’en fait pas partie.')),
                    Q(t('“Send this to ten people and you will hear good news…”', '«انشرها لعشرة أشخاص وستسمع خبرًا سارًا…»', '« Envoie ce message à dix personnes et tu recevras une bonne nouvelle… »'), t('Chain messages that promise reward or threaten misfortune have no basis: reward and protection are known only from Allah and His Messenger, and never by a number of forwards.', 'رسائل السلسلة التي تعد بالثواب أو تتوعّد بالمصيبة لا أصل لها: فالثواب والحفظ لا يُعرفان إلا من الله ورسوله، لا بعدد مرات الإرسال.', 'Les messages en chaîne qui promettent une récompense ou menacent d’un malheur n’ont aucun fondement : la récompense et la protection ne se connaissent que par Allah et Son Messager, jamais par un nombre de transferts.'))
                ] }
            ]
        },
        {
            id: 'check', icon: 'fact_check', title: t('Check before you share', 'تثبّت قبل أن تنشر', 'Vérifie avant de partager'),
            blocks: [
                { steps: [
                    { title: t('Ask: where is it?', 'اسأل: أين هو؟', 'Demande : où se trouve-t-il ?'), text: t('A hadith without a book and a number (“Bukhari 6018”, “Muslim 2699”) is a claim. Search it in the Hadith app of this site.', 'الحديث بلا كتاب ولا رقم دعوى. ابحث عنه في تطبيق الحديث في هذا الموقع.', 'Un hadith sans livre ni numéro est une affirmation. Cherche-le dans l’application Hadith de ce site.') },
                    { title: t('Look for the grading', 'ابحث عن الحكم', 'Cherche le jugement'), text: t('Being in a book is not enough: outside al-Bukhari and Muslim, look for the grade (sahih, hasan, daʿif, mawduʿ) given by a hadith scholar.', 'وجوده في كتاب لا يكفي: فخارج الصحيحين ابحث عن الحكم الذي أعطاه محدّث.', 'Être dans un livre ne suffit pas : hors d’al-Boukhari et de Mouslim, cherche le jugement donné par un spécialiste du hadith.') },
                    { title: t('Beware of what is too good or too strange', 'احذر الغريب والمبالغ فيه', 'Méfie-toi de l’étrange et de l’excessif'), text: t('Huge rewards for a tiny deed, precise dates and numbers, or a threat of disaster: the signs of fabrication the scholars named.', 'الأجر العظيم على عمل يسير، والتواريخ والأعداد الدقيقة، والتهديد بالمصائب: من علامات الوضع التي ذكرها العلماء.', 'Des récompenses énormes pour une action minime, des dates et des nombres précis, ou une menace de malheur : des signes d’invention relevés par les savants.') },
                    { title: t('When in doubt, do not', 'إن شككت فلا تنشر', 'Dans le doute, abstiens-toi'), text: t('Share the meaning from the Quran or an authentic hadith, or ask someone of knowledge. Silence is safe; a lie in his name is not.', 'انشر المعنى من القرآن أو من حديث صحيح، أو اسأل أهل العلم. فالسكوت سلامة، والكذب عليه ليس كذلك.', 'Partage le sens à partir du Coran ou d’un hadith authentique, ou demande à quelqu’un de savoir. Le silence est sûr ; un mensonge en son nom ne l’est pas.') }
                ] },
                { links: [{ href: '/al-hadith-an-nabawi/', icon: 'history_edu', label: t('Hadith', 'الحديث النبوي', 'Hadith') }, { href: '/mustalah-al-hadith/', icon: 'fact_check', label: t('Hadith science basics', 'مبادئ علم الحديث', 'Les bases de la science du hadith') }] }
            ]
        }
    ]
};

makeGuideApp('mawdu', DOC, { ar: 'أحاديث لا تصح', en: 'Hadiths that are not authentic', fr: 'Hadiths non authentiques' }, { saveProgress });
