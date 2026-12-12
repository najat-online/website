import { JuzApp, juzStrings } from '../lib/juz-app.js';

// Juz ʿAmma: the 37 surahs of the thirtieth part (78 an-Naba’ to 114 an-Nas), the one most people learn
// first, so the list starts from an-Nas.
export class JuzammaApp extends JuzApp {
    static juz = { id: 'juzamma', first: 78, last: 114, order: 'nas' };

    static strings = juzStrings({
        en: {
            title: 'Juz ʿAmma', fromEnd: 'From an-Nas',
            lead: 'The 37 short surahs of the last part of the Quran, from an-Naba’ to an-Nas: read them, listen verse by verse and tick each one you know by heart.'
        },
        ar: {
            title: 'جزء عمّ', fromEnd: 'من الناس',
            lead: 'السور القصار السبع والثلاثون في آخر المصحف، من النبأ إلى الناس: اقرأها، واستمع إليها آيةً آية، وعلّم على كل سورة تحفظها.'
        },
        fr: {
            title: 'Juz ʿAmma', fromEnd: 'Depuis an-Nas',
            lead: 'Les 37 courtes sourates de la dernière partie du Coran, d’an-Naba’ à an-Nas : lisez-les, écoutez-les verset par verset et cochez celles que vous savez par cœur.'
        }
    });
}

customElements.get('juzamma-app') || customElements.define('juzamma-app', JuzammaApp);
