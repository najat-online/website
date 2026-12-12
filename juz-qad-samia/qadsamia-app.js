import { JuzApp, juzStrings } from '../lib/juz-app.js';

// Juz Qad Samiʿa: the 9 Medinan surahs of the twenty-eighth part, from al-Mujadila (58) to at-Tahrim (66),
// longer than those of the last two parts and often learnt with them.
export class QadsamiaApp extends JuzApp {
    static juz = { id: 'qadsamia', first: 58, last: 66, order: 'mushaf' };

    static strings = juzStrings({
        en: {
            title: 'Juz Qad Samiʿa', fromEnd: 'From at-Tahrim',
            lead: 'The 9 Medinan surahs of the 28th part, from al-Mujadila to at-Tahrim: read them, listen verse by verse and tick each one you know by heart.'
        },
        ar: {
            title: 'جزء قد سمع', fromEnd: 'من التحريم',
            lead: 'السور المدنية التسع في الجزء الثامن والعشرين، من المجادلة إلى التحريم: اقرأها، واستمع إليها آيةً آية، وعلّم على كل سورة تحفظها.'
        },
        fr: {
            title: 'Juz Qad Samiʿa', fromEnd: 'Depuis at-Tahrim',
            lead: 'Les 9 sourates médinoises de la 28e partie, d’al-Mujadila à at-Tahrim : lisez-les, écoutez-les verset par verset et cochez celles que vous savez par cœur.'
        }
    });
}

customElements.get('qadsamia-app') || customElements.define('qadsamia-app', QadsamiaApp);
