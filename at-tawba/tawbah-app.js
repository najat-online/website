import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Repentance: Allah's joy at it, its conditions, rights owed to people, what to say, until when the door is
// open, and starting again after a relapse. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('No sin is bigger than Allah’s forgiveness, and no one is too far to come back. Tawba is not only for great sinners: the Prophet ﷺ himself turned to Allah more than seventy times a day.',
        'لا ذنب أكبر من عفو الله، ولا أحد أبعد من أن يرجع. والتوبة ليست للعصاة الكبار وحدهم: فقد كان النبي ﷺ يتوب إلى الله في اليوم أكثر من سبعين مرة.',
        'Aucun péché n’est plus grand que le pardon d’Allah, et personne n’est trop loin pour revenir. La tawba n’est pas réservée aux grands pécheurs : le Prophète ﷺ lui-même se repentait plus de soixante-dix fois par jour.'),
    sections: [
        {
            id: 'joy', icon: 'favorite', title: t('Allah’s joy', 'فرح الله بالتوبة', 'La joie d’Allah'),
            blocks: [
                { verse: [39, 53, 53] },
                H('“Allah is more joyful at the repentance of His servant than one of you who lost his camel, with his food and drink on it, in a barren land, and then found it.”',
                    '«لَلَّهُ أَشَدُّ فَرَحًا بِتَوْبَةِ عَبْدِهِ حِينَ يَتُوبُ إِلَيْهِ مِنْ أَحَدِكُمْ كَانَ عَلَى رَاحِلَتِهِ بِأَرْضِ فَلَاةٍ، فَانْفَلَتَتْ مِنْهُ وَعَلَيْهَا طَعَامُهُ وَشَرَابُهُ… ثُمَّ وَجَدَهَا».',
                    '« Allah se réjouit davantage du repentir de Son serviteur que l’un de vous qui, ayant perdu dans le désert sa monture chargée de sa nourriture et de sa boisson, la retrouve. »',
                    t('Muslim 2747', 'مسلم ٢٧٤٧', 'Mouslim 2747')),
                { p: t('“All the children of Adam make mistakes, and the best of those who make mistakes are those who repent” (al-Tirmidhi 2499, graded hasan). “By Allah, I seek Allah’s forgiveness and turn to Him more than seventy times a day” (Bukhari 6307).', '«كُلُّ ابْنِ آدَمَ خَطَّاءٌ، وَخَيْرُ الْخَطَّائِينَ التَّوَّابُونَ» (الترمذي ٢٤٩٩، وحسّنه). و«وَاللَّهِ إِنِّي لَأَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ فِي الْيَوْمِ أَكْثَرَ مِنْ سَبْعِينَ مَرَّةً» (البخاري ٦٣٠٧).', '« Tous les fils d’Adam commettent des fautes, et les meilleurs des fautifs sont ceux qui se repentent » (at-Tirmidhi 2499, jugé hasan). « Par Allah, je demande pardon à Allah et me repens à Lui plus de soixante-dix fois par jour » (Boukhari 6307).') }
            ]
        },
        {
            id: 'how', icon: 'checklist', title: t('Its conditions', 'شروطها', 'Ses conditions'),
            blocks: [
                { steps: [
                    { title: t('Stop', 'الإقلاع', 'Arrêter'), text: t('Leave the sin now, not tomorrow.', 'ترك الذنب الآن لا غدًا.', 'Quitter le péché maintenant, pas demain.') },
                    { title: t('Regret', 'الندم', 'Regretter'), text: t('Feel sorry, sincerely, for Allah, not only for the consequences.', 'الندم الصادق لله، لا لعواقب الذنب وحدها.', 'Regretter sincèrement, pour Allah, pas seulement pour les conséquences.') },
                    { title: t('Resolve', 'العزم', 'Décider'), text: t('Intend firmly never to return to it.', 'العزم الصادق ألّا تعود إليه.', 'Avoir la ferme intention de ne jamais y revenir.') },
                    { title: t('Return what is owed', 'ردّ الحقوق', 'Rendre ce qui est dû'), text: t('If the sin wronged a person: give back what was taken, or ask their pardon; for backbiting, praise them where you spoke ill and pray for them.', 'إن كان الذنب في حق آدمي: ردّ المظلمة أو استحلّه، وفي الغيبة اذكره بخير حيث اغتبته وادعُ له.', 'Si le péché a lésé quelqu’un : rends ce qui a été pris, ou demande son pardon ; pour la médisance, dis du bien de lui là où tu as médit et invoque pour lui.') }
                ] },
                { tip: t('The prayer of repentance: wudu, two rakʿas, then ask forgiveness.', 'صلاة التوبة: وضوء، وركعتان، ثم استغفار.', 'La prière du repentir : ablutions, deux rakʿas, puis la demande de pardon.') },
                { links: [
                    { href: '/salat-at-tawba/', icon: 'self_improvement', label: t('The prayer of repentance', 'صلاة التوبة', 'La prière du repentir') },
                    { href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-Istighfar', 'سيد الاستغفار', 'Sayyid al-Istighfar') }
                ] }
            ]
        },
        {
            id: 'door', icon: 'door_open', title: t('Until when?', 'متى يُغلق الباب؟', 'Jusqu’à quand ?'),
            blocks: [
                { list: [
                    t('“Allah accepts the repentance of the servant until his soul reaches the throat” (al-Tirmidhi 3537, graded hasan).', '«إِنَّ اللَّهَ يَقْبَلُ تَوْبَةَ الْعَبْدِ مَا لَمْ يُغَرْغِرْ» (الترمذي ٣٥٣٧، وحسّنه).', '« Allah accepte le repentir du serviteur tant que son âme n’a pas atteint la gorge » (at-Tirmidhi 3537, jugé hasan).'),
                    t('“Whoever repents before the sun rises from the west, Allah accepts his repentance” (Muslim 2703).', '«مَنْ تَابَ قَبْلَ أَنْ تَطْلُعَ الشَّمْسُ مِنْ مَغْرِبِهَا تَابَ اللَّهُ عَلَيْهِ» (مسلم ٢٧٠٣).', '« Celui qui se repent avant que le soleil se lève à l’ouest, Allah accepte son repentir » (Mouslim 2703).'),
                    t('Allah may turn evil deeds into good ones for those who repent, believe and do good (25:70).', 'ويبدّل الله سيئات التائبين حسنات (الفرقان: ٧٠).', 'Allah peut changer les mauvaises actions en bonnes pour ceux qui se repentent, croient et font le bien (25:70).')
                ] }
            ]
        },
        {
            id: 'again', icon: 'replay', title: t('If you fall again', 'إذا عدت إلى الذنب', 'Si tu retombes'),
            blocks: [
                { p: t('Repent again, every time. The one who kept sinning and repenting was told by his Lord: “My servant knows he has a Lord who forgives sins and holds to account for them: I have forgiven My servant” (Bukhari 7507). Shaytan wants you to despair; Allah wants you to return.', 'تُب في كل مرة. فالذي أذنب ثم تاب مرارًا قال الله فيه: «أَعَلِمَ عَبْدِي أَنَّ لَهُ رَبًّا يَغْفِرُ الذَّنْبَ وَيَأْخُذُ بِهِ؟ غَفَرْتُ لِعَبْدِي» (البخاري ٧٥٠٧). الشيطان يريد يأسك، والله يريد رجوعك.', 'Repens-toi encore, à chaque fois. De celui qui péchait puis se repentait à maintes reprises, Allah dit : « Mon serviteur sait-il qu’il a un Seigneur qui pardonne les péchés et en demande compte ? J’ai pardonné à Mon serviteur » (Boukhari 7507). Satan veut ton désespoir ; Allah veut ton retour.') },
                { list: [
                    t('Change the place, the company and the screen that led to the sin.', 'غيّر المكان والصحبة والشاشة التي قادتك إلى الذنب.', 'Change le lieu, la compagnie et l’écran qui ont mené au péché.'),
                    t('Follow a bad deed with a good one: it erases it (al-Tirmidhi 1987).', 'أتبع السيئة الحسنة تمحها (الترمذي ١٩٨٧).', 'Fais suivre une mauvaise action d’une bonne : elle l’efface (at-Tirmidhi 1987).'),
                    t('Keep the five prayers and the adhkar: they protect.', 'حافظ على الصلوات والأذكار فإنها حصن.', 'Garde les cinq prières et les adhkar : ils protègent.')
                ] },
                { links: [{ href: '/at-takhallus-min-al-idman/', icon: 'self_improvement', label: t('Breaking an addiction', 'التخلص من الإدمان', 'Se libérer d’une addiction') }, { href: '/as-saghair-wal-mukaffirat/', icon: 'cleaning_services', label: t('Small sins and their expiation', 'الصغائر ومكفّراتها', 'Les petits péchés et leur expiation') }] }
            ]
        }
    ]
};

makeGuideApp('tawbah', DOC, { ar: 'التوبة', en: 'Repentance', fr: 'Le repentir' }, { saveProgress });
