import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import { everyMonth } from '../lib/month-common.js';

// The month of Rabiʿ al-Akhir (4): its name, that no deed is singled out for it, and a month to keep up the
// steady deeds. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Rabiʿ al-Akhir, also called Rabiʿ ath-Thani, is the fourth month. No act of worship is singled out for it by a text: it is a month for the steady deeds that carry a believer through the whole year.',
        'ربيع الآخر، ويُقال ربيع الثاني، هو الشهر الرابع. لم يخصّه نص بعبادة، فهو شهر للأعمال الدائمة التي تحمل المؤمن طوال العام.',
        'Rabiʿ al-Akhir, aussi appelé Rabiʿ ath-Thani, est le quatrième mois. Aucun acte d’adoration ne lui est réservé par un texte : c’est un mois pour les œuvres régulières qui portent le croyant toute l’année.'),
    sections: [
        {
            id: 'name', icon: 'eco', title: t('The name', 'التسمية', 'Le nom'),
            blocks: [
                { p: t('The two Rabiʿs take their name from spring (rabīʿ), the season in which the months were named. “Al-Akhir” means the later one; scholars preferred it to “ath-Thani” (the second), since a second suggests a third.',
                    'سُمّي الربيعان بالربيع، الفصل الذي سُمّيت فيه الشهور. و«الآخر» أي المتأخر، وفضّله بعض العلماء على «الثاني» لأن الثاني يوهم ثالثًا.',
                    'Les deux Rabiʿ tirent leur nom du printemps (rabîʿ), la saison où les mois furent nommés. « Al-Akhir » signifie le dernier des deux ; des savants le préféraient à « ath-Thani » (le second), car un second laisse penser à un troisième.') }
            ]
        },
        {
            id: 'steady', icon: 'trending_up', title: t('A month for steady deeds', 'شهر للعمل الدائم', 'Un mois pour les œuvres régulières'),
            blocks: [
                H('“The deeds most beloved to Allah are the most constant, even if they are few.”', '«أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ».', '« Les œuvres les plus aimées d’Allah sont les plus constantes, même si elles sont peu nombreuses. »', t('Bukhari 6464 (ʿAʾisha)', 'البخاري ٦٤٦٤ (عائشة)', 'Boukhari 6464 (ʿAʾicha)')),
                { list: [
                    t('Far from the great seasons, check your daily wird: the five prayers on time, the adhkar, a portion of Quran.', 'بعيدًا عن المواسم الكبرى، راجع وردك اليومي: الصلوات في وقتها، والأذكار، وحزبًا من القرآن.', 'Loin des grandes saisons, vérifie ton wird quotidien : les cinq prières à l’heure, les adhkar, une portion de Coran.'),
                    t('Choose one small new habit and keep it until Ramadan: two rakʿas of Duha, a page a day, a weekly charity.', 'اختر عادة صغيرة جديدة والزمها حتى رمضان: ركعتا الضحى، أو صفحة كل يوم، أو صدقة أسبوعية.', 'Choisis une petite habitude nouvelle et garde-la jusqu’au Ramadan : deux rakʿas de Doha, une page par jour, une aumône hebdomadaire.'),
                    t('Make up any fasts still owed from last Ramadan, without waiting for Shaʿban.', 'اقضِ ما عليك من رمضان الماضي، ولا تنتظر شعبان.', 'Rattrape les jeûnes encore dus du dernier Ramadan, sans attendre Chaʿban.')
                ] },
                { links: [{ href: '/al-wird-al-yawmi/', icon: 'checklist', label: t('My daily wird', 'وردي اليومي', 'Mon wird quotidien') }, { href: '/salat-ad-duha/', icon: 'wb_sunny', label: t('The Duha prayer', 'صلاة الضحى', 'La prière de Doha') }] }
            ]
        },
        {
            id: 'not', icon: 'gpp_bad', title: t('Not established', 'ما لا يثبت', 'Non établi'),
            blocks: [
                { p: t('No particular prayer, fast or night of Rabiʿ al-Akhir is established. Anniversaries of saints held in this month, with vows and visits to their tombs, are not from the Sunnah.', 'لا تثبت صلاة ولا صيام ولا ليلة خاصة بربيع الآخر. وما يُقام فيه من موالد الأولياء والنذور لهم وزيارة أضرحتهم ليس من السنة.', 'Aucune prière, aucun jeûne ni aucune nuit propre à Rabiʿ al-Akhir n’est établi. Les anniversaires de saints célébrés ce mois-là, avec des vœux et des visites à leurs tombeaux, ne font pas partie de la Sunna.') },
                { links: [{ href: '/ziyarat-al-qubur/', icon: 'grass', label: t('Visiting graves', 'زيارة القبور', 'Visiter les tombes') }] }
            ]
        },
        everyMonth(4)
    ]
};

makeGuideApp('rabi2', DOC, { ar: '٠٤ · شهر ربيع الآخر', en: '04 · The month of Rabiʿ al-Akhir', fr: '04 · Le mois de Rabiʿ al-Akhir' }, { saveProgress });
