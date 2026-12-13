import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './idda-calc.js';

// The ʿidda calculator (<idda-calc>), then the rulings: its kinds, where she stays, mourning after a death,
// and what is allowed during it. Verses checked in /api/quran, hadith numbers in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('The ʿidda is the waiting period after a husband’s death or a divorce, before a woman may remarry: a time to honour the marriage that was, make sure of the womb, and leave room for return.',
        'العدة مدة تتربّصها المرأة بعد وفاة زوجها أو طلاقها قبل أن تتزوج: وفاءً للزواج الذي كان، واستبراءً للرحم، وفسحةً للمراجعة.',
        'La ʿidda est le délai d’attente après le décès du mari ou un divorce, avant qu’une femme puisse se remarier : pour honorer le mariage passé, s’assurer de l’utérus, et laisser place au retour.'),
    sections: [
        {
            id: 'calc', icon: 'calculate', title: t('Calculator', 'الحاسبة', 'Calculateur'),
            blocks: [{ html: html`<idda-calc></idda-calc>` }]
        },
        {
            id: 'kinds', icon: 'hourglass_top', title: t('How long', 'مدّتها', 'Sa durée'),
            blocks: [
                { verse: [2, 234, 234] },
                { list: [
                    t('After a divorce, for one who menstruates: three cycles (2:228).', 'المطلّقة التي تحيض: ثلاثة قروء (البقرة: ٢٢٨).', 'Après un divorce, pour celle qui a ses règles : trois cycles (2:228).'),
                    t('For one who does not menstruate, young or past menopause: three months (65:4).', 'التي لا تحيض لصغر أو يأس: ثلاثة أشهر (الطلاق: ٤).', 'Pour celle qui n’a pas de règles, jeune ou ménopausée : trois mois (65:4).'),
                    t('A pregnant woman, widowed or divorced: until she gives birth (65:4).', 'الحامل، متوفى عنها أو مطلّقة: حتى تضع حملها (الطلاق: ٤).', 'La femme enceinte, veuve ou divorcée : jusqu’à l’accouchement (65:4).'),
                    t('Divorced before the marriage was consummated: no ʿidda (33:49).', 'المطلّقة قبل الدخول: لا عدة عليها (الأحزاب: ٤٩).', 'Divorcée avant la consommation : pas de ʿidda (33:49).'),
                    t('It begins on the day of the death or the divorce, even if she learns of it later.', 'وتبدأ من يوم الوفاة أو الطلاق، ولو لم تعلم إلا بعده.', 'Elle commence le jour du décès ou du divorce, même si elle ne l’apprend qu’après.')
                ] }
            ]
        },
        {
            id: 'death', icon: 'local_florist', title: t('After a death: mourning', 'عدة الوفاة والإحداد', 'Après un décès : le deuil'),
            blocks: [
                H('“It is not lawful for a woman who believes in Allah and the Last Day to mourn a dead person more than three nights, except for a husband: four months and ten days.”',
                    '«لَا يَحِلُّ لِامْرَأَةٍ تُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ أَنْ تُحِدَّ عَلَى مَيِّتٍ فَوْقَ ثَلَاثٍ، إِلَّا عَلَى زَوْجٍ أَرْبَعَةَ أَشْهُرٍ وَعَشْرًا».',
                    '« Il n’est pas permis à une femme qui croit en Allah et au Jour dernier de porter le deuil d’un mort plus de trois nuits, sauf pour un mari : quatre mois et dix jours. »',
                    t('Bukhari 1280', 'البخاري ١٢٨٠', 'Boukhari 1280')),
                { list: [
                    t('She stays in the home where she lived with him: “Stay in your house until the term is complete” (Abu Dawud 2300, graded sahih).', 'تلزم البيت الذي كانت تسكنه معه: «امْكُثِي فِي بَيْتِكِ حَتَّى يَبْلُغَ الْكِتَابُ أَجَلَهُ» (أبو داود ٢٣٠٠، وصححه).', 'Elle reste dans la maison où elle vivait avec lui : « Reste dans ta maison jusqu’au terme » (Abou Daoud 2300, jugé authentique).'),
                    t('She avoids adornment: perfume, make-up, jewellery and decorative clothes.', 'وتجتنب الزينة: الطيب والكحل والحلي وثياب الزينة.', 'Elle évite la parure : parfum, maquillage, bijoux et vêtements d’apparat.'),
                    t('She may go out by day for a need — work, study, the doctor, shopping — and return to sleep at home.', 'ولها الخروج نهارًا لحاجتها: عمل أو دراسة أو طبيب أو شراء، وتبيت في بيتها.', 'Elle peut sortir le jour pour un besoin — travail, études, médecin, courses — et rentrer dormir chez elle.'),
                    t('She may wash, comb her hair, speak to people and answer the phone: none of the superstitions about black clothes or silence come from the Sunnah.', 'ولها أن تغتسل وتمتشط وتكلّم الناس وترد على الهاتف، وليس لبس السواد أو الصمت من السنة.', 'Elle peut se laver, se coiffer, parler aux gens et répondre au téléphone : les superstitions sur le noir ou le silence ne viennent pas de la Sunna.'),
                    t('A proposal may only be hinted at, not made, during it (2:235).', 'ولا يُصرَّح بخطبتها فيها، ويجوز التعريض (البقرة: ٢٣٥).', 'Une demande en mariage ne peut qu’être suggérée, non formulée, pendant ce temps (2:235).')
                ] }
            ]
        },
        {
            id: 'divorce', icon: 'home', title: t('After a divorce', 'عدة الطلاق', 'Après un divorce'),
            blocks: [
                { verse: [65, 1, 1] },
                { list: [
                    t('After a first or second divorce, she stays in the marital home and he provides for her; he may take her back before the end without a new contract.', 'بعد الطلقة الأولى أو الثانية تبقى في بيت الزوجية وعليه نفقتها، وله مراجعتها قبل انقضاء العدة دون عقد جديد.', 'Après un premier ou deuxième divorce, elle reste au foyer et il pourvoit à ses besoins ; il peut la reprendre avant la fin sans nouveau contrat.'),
                    t('“Perhaps Allah will bring about a new situation after that” (65:1): the waiting is a chance to reconcile.', '«لَا تَدْرِي لَعَلَّ اللَّهَ يُحْدِثُ بَعْدَ ذَٰلِكَ أَمْرًا» (الطلاق: ١): العدة فرصة للصلح.', '« Tu ne sais pas : peut-être qu’Allah fera survenir quelque chose de nouveau » (65:1) : l’attente est une chance de se réconcilier.'),
                    t('For a real case — doubts about the cycles, a miscarriage, a long absence — ask a scholar.', 'وفي الحالات الخاصة، كالشك في الحيض أو السقط أو غياب الزوج، اسأل أهل العلم.', 'Pour un cas réel — doute sur les cycles, fausse couche, longue absence — consulte un savant.')
                ] },
                { links: [
                    { href: '/at-talaq/', icon: 'heart_broken', label: t('Divorce', 'الطلاق', 'Le divorce') },
                    { href: '/al-hayd-wan-nifas/', icon: 'water_drop', label: t('Menstruation and postnatal bleeding', 'الحيض والنفاس', 'Les règles et les lochies') }
                ] }
            ]
        }
    ]
};

makeGuideApp('idda', DOC, { ar: 'حاسبة العدة: الوفاة والطلاق والحامل', en: 'ʿIdda calculator: death, divorce, pregnancy', fr: 'Calculateur de ʿidda : décès, divorce, grossesse' }, { saveProgress });
