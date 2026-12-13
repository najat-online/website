import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './now-board.js';

// «Now» (<now-board>): what is on at this moment, and every other moment of the day, the week and the year.
const DOC = {
    lead: t('What fits this moment, and everything else the day holds: each prayer hour, the adhkar, the night, then the week and the seasons — what is on now in colour, the rest greyed until its time.',
        'ما يناسب هذه اللحظة، وكل ما يحمله اليوم: وقت كل صلاة، والأذكار، والليل، ثم الأسبوع والمواسم — ما حان وقته ملوّن، والباقي باهت حتى يحين.',
        'Ce qui convient à ce moment, et tout ce que contient la journée : chaque heure de prière, les adhkar, la nuit, puis la semaine et les saisons — ce qui est en cours en couleur, le reste grisé jusqu’à son heure.'),
    sections: [
        { id: 'now', icon: 'schedule', title: t('Now', 'الآن', 'Maintenant'), blocks: [{ html: html`<now-board></now-board>` }] }
    ]
};

makeGuideApp('alan', DOC, { ar: 'الآن', en: 'Now', fr: 'Maintenant' }, { saveProgress });
