import { JuzApp, juzStrings } from '../lib/juz-app.js';

// Juz Tabārak: the 11 surahs of the twenty-ninth part, from al-Mulk (67) to al-Mursalat (77), Meccan
// surahs on creation, the Hereafter and the Day of Judgement, usually learnt after Juz ʿAmma.
export class TabarakApp extends JuzApp {
    static juz = { id: 'tabarak', first: 67, last: 77, order: 'mushaf' };

    static strings = juzStrings({
        en: {
            title: 'Juz Tabārak', fromEnd: 'From al-Mursalat',
            lead: 'The 11 surahs of the 29th part, from al-Mulk to al-Mursalat, on creation and the Day of Judgement: read them, listen verse by verse and tick each one you know by heart.'
        },
        ar: {
            title: 'جزء تبارك', fromEnd: 'من المرسلات',
            lead: 'السور الإحدى عشرة في الجزء التاسع والعشرين، من الملك إلى المرسلات، في الخلق واليوم الآخر: اقرأها، واستمع إليها آيةً آية، وعلّم على كل سورة تحفظها.'
        },
        fr: {
            title: 'Juz Tabārak', fromEnd: 'Depuis al-Mursalat',
            lead: 'Les 11 sourates de la 29e partie, d’al-Mulk à al-Mursalat, sur la création et le Jour du Jugement : lisez-les, écoutez-les verset par verset et cochez celles que vous savez par cœur.'
        }
    });
}

customElements.get('tabarak-app') || customElements.define('tabarak-app', TabarakApp);
