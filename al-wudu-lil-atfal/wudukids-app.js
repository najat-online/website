import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './wudu-steps.js';

// Wudu for children: the steps one at a time (<wudu-steps>), then why we make wudu, and a word for parents.
// Hadith numbers checked in /api/hadith.
const DOC = {
    lead: t('Before we pray, we make wudu: we wash with water so we are clean to stand before Allah. Tap through the steps while you do it!',
        'قبل الصلاة نتوضّأ: نغسل أعضاءنا بالماء لنقف بين يدي الله طاهرين. اضغط على الخطوات وأنت تتوضّأ!',
        'Avant de prier, on fait les ablutions : on se lave avec de l’eau pour être propre devant Allah. Touche les étapes pendant que tu les fais !'),
    sections: [
        {
            id: 'steps', icon: 'water_drop', title: t('Step by step', 'خطوة خطوة', 'Étape par étape'),
            blocks: [{ html: html`<wudu-steps></wudu-steps>` }]
        },
        {
            id: 'why', icon: 'favorite', title: t('Why wudu?', 'لماذا نتوضّأ؟', 'Pourquoi les ablutions ?'),
            blocks: [
                { list: [
                    t('Allah loves those who keep clean: “Purity is half of faith” (Muslim 223).', 'الله يحب المتطهرين: «الطُّهُورُ شَطْرُ الْإِيمَانِ» (مسلم ٢٢٣).', 'Allah aime ceux qui sont propres : « La pureté est la moitié de la foi » (Mouslim 223).'),
                    t('With the water, small sins go away, even from under the nails (Muslim 244).', 'مع الماء تخرج الخطايا الصغيرة، حتى من تحت الأظافر (مسلم ٢٤٤).', 'Avec l’eau, les petits péchés s’en vont, même de sous les ongles (Mouslim 244).'),
                    t('On the Day of Judgement, the places washed in wudu will shine with light.', 'ويوم القيامة تلمع أعضاء الوضوء نورًا.', 'Le Jour du Jugement, les endroits lavés aux ablutions brilleront de lumière.')
                ] }
            ]
        },
        {
            id: 'parents', icon: 'family_restroom', title: t('For parents', 'للأهل', 'Pour les parents'),
            blocks: [
                { list: [
                    t('Make wudu next to your child: children copy what they see.', 'توضّأ بجانب طفلك: الأطفال يقلّدون ما يرون.', 'Fais tes ablutions à côté de ton enfant : les enfants imitent ce qu’ils voient.'),
                    t('A small step stool at the sink and a towel at their height help a lot.', 'كرسي صغير عند المغسلة ومنشفة في متناوله يساعدان كثيرًا.', 'Un petit marchepied au lavabo et une serviette à sa hauteur aident beaucoup.'),
                    t('Praise the effort, not perfection; correct one thing at a time.', 'امدح الجهد لا الإتقان، وصحّح شيئًا واحدًا في كل مرة.', 'Félicite l’effort, pas la perfection ; corrige une chose à la fois.')
                ] },
                { links: [
                    { href: '/salat-al-atfal/', icon: 'accessibility', label: t('Prayer for kids', 'الصلاة للأطفال', 'La prière pour les enfants') },
                    { href: '/al-wudu/', icon: 'water_drop', label: t('Wudu', 'الوضوء', 'Les ablutions') }
                ] }
            ]
        }
    ]
};

makeGuideApp('wudukids', DOC, { ar: 'الوضوء للأطفال', en: 'Wudu for kids', fr: 'Les ablutions pour les enfants' }, { saveProgress });
