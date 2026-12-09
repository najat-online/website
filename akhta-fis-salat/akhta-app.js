import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Common mistakes in the prayer, each with the hadith that corrects it.
const DOC = {
    lead: t('Small habits that spoil or lessen the prayer, and what the Sunnah says about each.',
        'عادات صغيرة تُفسد الصلاة أو تُنقصها، وما تقوله السنة في كل منها.',
        'De petites habitudes qui gâchent ou amoindrissent la prière, et ce que la Sunna dit de chacune.'),
    sections: [
        {
            id: 'mistakes', icon: 'report', title: t('Mistakes to avoid', 'أخطاء تجنّبها', 'Erreurs à éviter'),
            blocks: [
                { cards: [
                    { icon: 'speed', title: t('Rushing', 'العجلة ونقر الصلاة', 'La précipitation'), text: t('Bowing and prostrating without stillness: “Go back and pray, for you have not prayed” (Bukhari 757).', 'الركوع والسجود بلا طمأنينة: «ارجع فصلِّ فإنك لم تصلِّ» (البخاري ٧٥٧).', 'S’incliner et se prosterner sans calme : « Retourne prier, car tu n’as pas prié » (Boukhari 757).'),
                        go: [{ href: '/at-tumanina-fis-salat/', label: t('Stillness', 'الطمأنينة', 'Le calme') }] },
                    { icon: 'fast_forward', title: t('Racing the imam', 'مسابقة الإمام', 'Devancer l’imam'), text: t('“Does the one who raises his head before the imam not fear that Allah will turn his head into a donkey’s?” (Bukhari 691, Muslim 427).', '«أما يخشى الذي يرفع رأسه قبل الإمام أن يحوّل الله رأسه رأس حمار؟» (البخاري ٦٩١، مسلم ٤٢٧).', '« Celui qui lève la tête avant l’imam ne craint-il pas qu’Allah transforme sa tête en tête d’âne ? » (Boukhari 691, Mouslim 427).') },
                    { icon: 'visibility', title: t('Looking up', 'رفع البصر إلى السماء', 'Lever les yeux au ciel'), text: t('“Let people stop raising their eyes to the sky in prayer, or their sight will be snatched away” (Bukhari 750).', '«لينتهينّ أقوام يرفعون أبصارهم إلى السماء في الصلاة أو لتُخطفنّ أبصارهم» (البخاري ٧٥٠).', '« Que des gens cessent de lever les yeux au ciel dans la prière, ou leur vue leur sera ravie » (Boukhari 750).') },
                    { icon: 'turn_left', title: t('Turning around', 'الالتفات', 'Se retourner'), text: t('“It is a snatch Satan takes from the servant’s prayer” (Bukhari 751).', '«هو اختلاس يختلسه الشيطان من صلاة العبد» (البخاري ٧٥١).', '« C’est un larcin que Satan dérobe à la prière du serviteur » (Boukhari 751).') },
                    { icon: 'do_not_step', title: t('Passing in front of one praying', 'المرور بين يدي المصلي', 'Passer devant celui qui prie'), text: t('“If the one passing knew what is on him, standing forty would be better for him than passing” (Bukhari 510).', '«لو يعلم المارّ بين يدي المصلي ماذا عليه لكان أن يقف أربعين خيراً له من أن يمرّ بين يديه» (البخاري ٥١٠).', '« Si celui qui passe savait ce qui pèse sur lui, attendre quarante vaudrait mieux pour lui que de passer » (Boukhari 510).'),
                        go: [{ href: '/sutrat-al-musalli/', label: t('The sutra', 'السترة', 'La soutra') }] },
                    { icon: 'restaurant', title: t('Praying distracted by food or need', 'الصلاة بحضرة طعام أو مع مدافعة الأخبثين', 'Prier distrait par la faim ou un besoin'), text: t('“There is no prayer when food is served, nor while holding back the two needs” (Muslim 560).', '«لا صلاة بحضرة طعام، ولا وهو يدافعه الأخبثان» (مسلم ٥٦٠).', '« Pas de prière quand le repas est servi, ni en se retenant d’un besoin » (Mouslim 560).') },
                    { icon: 'schedule', title: t('Delaying it past its time', 'تأخيرها عن وقتها', 'La retarder après son temps'), text: t('“Woe to those who pray, who are heedless of their prayer” (107:4–5): putting it off until its time is gone.', '﴿فَوَيْلٌ لِلْمُصَلِّينَ الَّذِينَ هُمْ عَنْ صَلَاتِهِمْ سَاهُونَ﴾ (الماعون: ٤–٥): تأخيرها حتى يخرج وقتها.', '« Malheur à ceux qui prient tout en négligeant leur prière » (107:4-5) : la repousser jusqu’à ce que son temps soit passé.') },
                    { icon: 'record_voice_over', title: t('Not moving the tongue', 'القراءة بالقلب دون اللسان', 'Ne pas bouger la langue'), text: t('The recitation and the words of the prayer are said with the tongue, even in a low voice, not only thought.', 'القراءة والأذكار تكون باللسان ولو سرّاً، لا بالقلب وحده.', 'La récitation et les paroles de la prière se disent avec la langue, même à voix basse, pas seulement en pensée.') }
                ] },
                { links: [{ href: '/al-khushu-fis-salat/', icon: 'center_focus_strong', label: t('Khushu in prayer', 'الخشوع في الصلاة', 'Le khouchouʿ') }, { href: '/sujud-as-sahw/', icon: 'undo', label: t('Prostration of forgetfulness', 'سجود السهو', 'Prosternation de l’oubli') }] }
            ]
        }
    ]
};

makeGuideApp('akhta', DOC, { ar: 'أخطاء في الصلاة', en: 'Common mistakes in the prayer', fr: 'Erreurs fréquentes dans la prière' }, { saveProgress });
