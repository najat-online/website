import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './star-week.js';

// The weekly star chart (<star-week>), then how to use it well. Hadith numbers checked in /api/hadith.
const DOC = {
    lead: t('A star for every good deed, every day of the week. Reach the goal together, and celebrate!',
        'نجمة لكل عمل صالح، كل يوم من أيام الأسبوع. ابلغوا الهدف معًا، واحتفلوا!',
        'Une étoile pour chaque bonne action, chaque jour de la semaine. Atteignez l’objectif ensemble, et fêtez-le !'),
    sections: [
        {
            id: 'chart', icon: 'star', title: t('This week', 'هذا الأسبوع', 'Cette semaine'),
            blocks: [{ html: html`<star-week></star-week>` }]
        },
        {
            id: 'parents', icon: 'family_restroom', title: t('For parents', 'للأهل', 'Pour les parents'),
            blocks: [
                { list: [
                    t('Fill it in together at bedtime: a calm moment to remember the good of the day.', 'املؤوه معًا قبل النوم: لحظة هادئة لتذكّر خير اليوم.', 'Remplissez-le ensemble au coucher : un moment calme pour se rappeler le bien de la journée.'),
                    t('Stars are for effort; never take one away as a punishment.', 'النجوم للجهد، فلا تنزعها عقابًا.', 'Les étoiles récompensent l’effort ; n’en retire jamais une en punition.'),
                    t('Choose a goal they can reach, then raise it little by little: “The most beloved deeds to Allah are the most constant, even if small” (Bukhari 6464).', 'اختر هدفًا يمكن بلوغه، ثم ارفعه شيئًا فشيئًا: «أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ» (البخاري ٦٤٦٤).', 'Choisis un objectif atteignable, puis augmente-le peu à peu : « Les œuvres les plus aimées d’Allah sont les plus constantes, même si elles sont petites » (Boukhari 6464).'),
                    t('Let the reward be time together rather than sweets or screens.', 'اجعل المكافأة وقتًا معًا بدل الحلوى أو الشاشات.', 'Que la récompense soit du temps ensemble plutôt que des bonbons ou des écrans.'),
                    t('Remind them the real reward is with Allah: the stars only help us remember.', 'وذكّرهم أن الأجر الحقيقي عند الله، والنجوم تعيننا على التذكّر فقط.', 'Rappelle-leur que la vraie récompense est auprès d’Allah : les étoiles nous aident seulement à nous souvenir.')
                ] },
                { links: [
                    { href: '/salat-al-atfal/', icon: 'accessibility', label: t('Prayer for kids', 'الصلاة للأطفال', 'La prière pour les enfants') },
                    { href: '/adab-al-atfal/', icon: 'emoji_people', label: t('Manners for kids', 'آداب الأطفال', 'Les bonnes manières') }
                ] }
            ]
        }
    ]
};

makeGuideApp('starweek', DOC, { ar: 'جدول النجوم الأسبوعي', en: 'Weekly star chart', fr: 'Tableau d’étoiles de la semaine' }, { saveProgress });
