import { html, css } from '../lib/lit.js';
import { I18nElement, pick } from '../lib/i18n.js';
import { base, icon, toast } from '../lib/ui.js';
import { store, saveProgress } from '../lib/store.js';
import { shareContent } from '../lib/share.js';
import { savedLocation } from '../lib/geo.js';
import { prayerTimes } from '../lib/praytimes.js';
import { appById } from '../lib/apps.js';
import { hijri, utcDay } from '../lib/hijri.js';
import { quranText, verseStyles } from '../lib/verse-links.js';
import '../lib/verse-modal.js';
import { currentWeather, HOT } from '../lib/weather.js';

/*
 * Reminders (/at-tadhkirat/): what a Muslim should not let slip — the five prayers on time (men at the
 * mosque, women at home, as the Sunnah teaches), remembrance, charity, the Quran, seeking forgiveness,
 * the Friday, parents — each with its verse or hadith and a link to the app that helps.
 * "Now" picks the reminder for the moment from the prayer times (the Prayer times app's location), the
 * day and the weather there (lib/weather.js): the duʿas of the adhan in the minutes after it, the duʿas of rain
 * while it rains, Dhuhr when it cools in great heat. Notifications are shown by the browser while this page is open; nothing is sent to a server.
 */
const t = (en, ar, fr) => ({ en, ar, fr });
const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const PRAYER_NAMES = {
    Fajr: t('Fajr', 'الفجر', 'Fajr'), Sunrise: t('Sunrise', 'الشروق', 'Lever du soleil'), Dhuhr: t('Dhuhr', 'الظهر', 'Dhohr'),
    Asr: t('Asr', 'العصر', 'ʿAsr'), Maghrib: t('Maghrib', 'المغرب', 'Maghrib'), Isha: t('Isha', 'العشاء', 'ʿIcha')
};

const inSeason = r => { const d = utcDay(); return r.season(hijri(d), d); };

export const REMINDERS = [
    // Seasonal reminders (season: the Hijri days they belong to, or a Gregorian date) are the reminder of the day in their season,
    // and are shown only then.
    {
        id: 'christmas', icon: 'block', color: '#8a4b4b', href: '/muamalat-ghayr-al-muslimin/#greet',
        season: (h, d) => d.getUTCMonth() === 11 && [24, 25].includes(d.getUTCDate()),
        title: t('Christmas is not our feast: do not celebrate it', 'الكريسماس ليس عيدنا: لا تحتفل به', 'Noël n’est pas notre fête : ne le fête pas'),
        text: t('We honour ʿIsa, peace be on him, as a servant and Messenger of Allah, and we do not celebrate a feast built on his being the son of God. Our feasts are two: al-Fitr and al-Adha. Stay kind and just to those of other faiths, without sharing in the feast.',
            'نُجلّ عيسى عليه السلام عبدًا لله ورسولًا، ولا نحتفل بعيد يقوم على أنه ابن الله. وأعيادنا عيدان: الفطر والأضحى. وابقَ على البر والعدل مع غير المسلمين دون مشاركتهم عيدهم.',
            'Nous honorons ʿIssa, paix sur lui, comme serviteur et Messager d’Allah, et nous ne célébrons pas une fête fondée sur l’idée qu’il serait le fils de Dieu. Nos fêtes sont deux : al-Fitr et al-Adha. Reste bon et juste envers les autres croyants, sans partager leur fête.'),
        links: [{ href: '/muamalat-ghayr-al-muslimin/#greet', icon: 'waving_hand', label: t('Other people’s occasions', 'مناسبات غير المسلمين', 'Les fêtes des autres') }, { href: '/id-al-fitr/', icon: 'celebration', label: t('Eid al-Fitr', 'عيد الفطر', 'Aïd al-Fitr') }, { href: '/id-al-adha/', icon: 'celebration', label: t('Eid al-Adha', 'عيد الأضحى', 'Aïd al-Adha') }],
        proof: t('“He neither begets nor is begotten” (112:3) — “Whoever imitates a people is one of them.” (Abu Dawud 4031); the two Eids: Abu Dawud 1134', '﴿لَمْ يَلِدْ وَلَمْ يُولَدْ﴾ (الإخلاص ٣)، «مَنْ تَشَبَّهَ بِقَوْمٍ فَهُوَ مِنْهُمْ» (أبو داود ٤٠٣١)؛ والعيدان: أبو داود ١١٣٤', '« Il n’a pas engendré et n’a pas été engendré » (112:3) — « Celui qui imite un peuple en fait partie. » (Abou Daoud 4031) ; les deux Aïds : Abou Daoud 1134')
    },
    {
        id: 'yearend', icon: 'hourglass_bottom', color: appById('tawba').color, href: '/at-tawba/',
        season: (h, d) => (d.getUTCMonth() === 11 && d.getUTCDate() === 31) || (d.getUTCMonth() === 0 && d.getUTCDate() === 1),
        title: t('Do not celebrate the New Year: take account of yourself', 'لا تحتفل برأس السنة: حاسب نفسك', 'Ne fête pas le Nouvel An : fais ton bilan'),
        text: t('A year of your life has gone, and its turn is not one of our feasts. We have a religion we are proud of, and principles we do not give up to imitate others. Let the turn of the year be a time to look back, repent and draw near to Allah, not to be busy with what displeases Him. O Allah, help us to remember You, thank You and worship You well.',
            'مضت سنة من عمرك، وليس رأس السنة من أعيادنا. لنا دين نعتز به، ومبادئ لا نتنازل عنها تقليدًا لغيرنا. فاجعل رأس السنة فرصة لمراجعة نفسك والتوبة والتقرب إلى الله، لا للانشغال بما لا يرضيه. اللهم أعنّا على ذكرك وشكرك وحسن عبادتك.',
            'Une année de ta vie s’en est allée, et le Nouvel An n’est pas une de nos fêtes. Nous avons une religion dont nous sommes fiers, et des principes auxquels nous ne renonçons pas pour imiter les autres. Que le passage de l’année soit l’occasion de faire ton bilan, de te repentir et de te rapprocher d’Allah, non de t’occuper de ce qui Lui déplaît. Ô Allah, aide-nous à T’évoquer, à Te remercier et à bien T’adorer.'),
        links: [{ href: '/at-tawba/', icon: 'replay', label: t('Repentance', 'التوبة', 'Le repentir') }, { href: '/muamalat-ghayr-al-muslimin/#greet', icon: 'waving_hand', label: t('Other people’s occasions', 'مناسبات غير المسلمين', 'Les fêtes des autres') }],
        proof: t('“Let every soul look to what it has sent ahead for tomorrow” (59:18) — “Worship in times of turmoil is like emigrating to me.” (Muslim 2948)', '﴿وَلْتَنظُرْ نَفْسٌ مَّا قَدَّمَتْ لِغَدٍ﴾ (الحشر ١٨)، «الْعِبَادَةُ فِي الْهَرْجِ كَهِجْرَةٍ إِلَيَّ» (مسلم ٢٩٤٨)', '« Que chaque âme voie ce qu’elle a avancé pour demain » (59:18) — « Adorer Allah en période de troubles, c’est comme émigrer vers moi. » (Mouslim 2948)')
    },
    {
        id: 'rajab', icon: 'shield_moon', color: appById('rajab').color, href: '/shahr-rajab/', season: h => h.m === 7,
        title: t('Rajab is a sacred month: honour what Allah has honoured', 'رجب شهر حرام: عظّم ما عظّمه الله', 'Rajab est un mois sacré : honore ce qu’Allah a honoré'),
        text: t('One of the four sacred months, in which wrongdoing weighs more. Leave sin, give people their rights, and prepare your heart for Ramadan.', 'أحد الأشهر الحرم الأربعة، والظلم فيها أعظم. فاترك الذنب، وردّ الحقوق إلى أهلها، وهيّئ قلبك لرمضان.', 'L’un des quatre mois sacrés, où l’injustice pèse plus lourd. Quitte le péché, rends aux gens leurs droits, et prépare ton cœur au Ramadan.'),
        links: [{ href: '/shahr-rajab/', icon: 'shield_moon', label: t('The month of Rajab', 'شهر رجب', 'Le mois de Rajab') }],
        proof: t('“Do not wrong yourselves in them” (9:36); Bukhari 4662', '﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنفُسَكُمْ﴾ (التوبة ٣٦)؛ البخاري ٤٦٦٢', '« Ne vous faites pas de tort durant ces mois » (9:36) ; Boukhari 4662')
    },
    {
        id: 'nisf', icon: 'brightness_2', color: appById('shaban').color, href: '/shahr-shaban/#nisf', season: h => h.m === 8 && (h.d === 14 || h.d === 15),
        title: t('The night of mid-Shaʿban: clean your heart', 'ليلة النصف من شعبان: صفِّ قلبك', 'La nuit de la mi-Chaʿban : purifie ton cœur'),
        text: t('Forgiveness is withheld from one who holds hatred: forgive, reconcile, and pray ʿIsha and Fajr in congregation. No special prayer for this night is authentic.', 'يُحرم المغفرةَ المشاحنُ: فسامح وأصلح، وصلِّ العشاء والفجر في جماعة. ولم تصح لهذه الليلة صلاة مخصوصة.', 'Le pardon est retenu à celui qui garde de la haine : pardonne, réconcilie-toi, et prie le ʿIcha et le Fajr en assemblée. Aucune prière particulière n’est authentique pour cette nuit.'),
        links: [{ href: '/shahr-shaban/#nisf', icon: 'brightness_2', label: t('The night of mid-Shaʿban', 'ليلة النصف من شعبان', 'La nuit de la mi-Chaʿban') }],
        proof: t('Ibn Majah 1390; Muslim 2565, 656', 'ابن ماجه ١٣٩٠؛ مسلم ٢٥٦٥، ٦٥٦', 'Ibn Maja 1390 ; Mouslim 2565, 656')
    },
    {
        id: 'qadr', icon: 'auto_awesome', color: appById('qadr').color, href: '/surat-al-qadr/#deeds', season: h => h.m === 9 && h.d >= 20,
        title: t('The last ten nights: Laylat al-Qadr', 'العشر الأواخر: ليلة القدر', 'Les dix dernières nuits : la Nuit du Destin'),
        text: t('A night better than a thousand months is in the odd nights of these ten. Pray Maghrib and ʿIsha in congregation, stand at night, and ask again and again: “O Allah, You are pardoning and love to pardon, so pardon me.”', 'في وتر هذه العشر ليلة خير من ألف شهر: صلِّ المغرب والعشاء في جماعة، وقُم الليل، وأكثر من: «اللهم إنك عفوّ تحب العفو فاعفُ عني».', 'Une nuit meilleure que mille mois se trouve dans les nuits impaires de ces dix. Prie le Maghrib et le ʿIcha en assemblée, veille la nuit, et répète : « Ô Allah, Tu es Celui qui pardonne et Tu aimes le pardon, alors pardonne-moi. »'),
        links: [{ href: '/surat-al-qadr/#deeds', icon: 'auto_awesome', label: t('What to do on the night', 'أعمال ليلة القدر', 'Que faire cette nuit-là') }, { href: '/qiyam-al-layl/', icon: 'mode_night', label: t('The night prayer', 'قيام الليل', 'La prière de nuit') }],
        proof: t('Bukhari 2017, 1901; al-Tirmidhi 3513', 'البخاري ٢٠١٧، ١٩٠١؛ الترمذي ٣٥١٣', 'Boukhari 2017, 1901 ; at-Tirmidhi 3513')
    },
    {
        id: 'shawwal', icon: 'all_inclusive', color: appById('sawm').color, href: '/ramadan-was-siyam/#after', season: h => h.m === 10,
        title: t('After Ramadan: keep it up', 'بعد رمضان: داوم', 'Après le Ramadan : persévère'),
        text: t('The month has ended, not the worship: six days of Shawwal, a daily portion of Quran, and a little night prayer. The deeds Allah loves most are the regular ones, even if few.', 'انقضى الشهر لا العبادة: ست من شوال، ووِرد يومي من القرآن، وشيء من قيام الليل. وأحب الأعمال إلى الله أدومها وإن قل.', 'Le mois s’est achevé, pas l’adoration : six jours de Chawwal, une portion quotidienne de Coran, et un peu de prière de nuit. Les actes qu’Allah aime le plus sont les réguliers, même peu nombreux.'),
        links: [{ href: '/ramadan-was-siyam/#after', icon: 'all_inclusive', label: t('After Ramadan', 'ثم ماذا بعد رمضان؟', 'Et après le Ramadan ?') }, { href: '/siyam-at-tatawwu/', icon: 'no_meals', label: t('Six days of Shawwal', 'ست من شوال', 'Six jours de Chawwal') }],
        proof: t('Muslim 1164; Bukhari 6464, Muslim 783', 'مسلم ١١٦٤؛ البخاري ٦٤٦٤، مسلم ٧٨٣', 'Mouslim 1164 ; Boukhari 6464, Mouslim 783')
    },
    // Reminders of the moment: the adhan (the minutes after a prayer time), and the weather (rain, great heat).
    {
        id: 'adhan', icon: 'campaign', color: appById('prayer').color, href: '/adhkar-al-adhan/',
        title: t('After the adhan: answer it, then ask', 'بعد الأذان: أجب ثم ادعُ', 'Après l’adhan : répondez, puis demandez'),
        text: t('Repeat after the muʾadhdhin, send blessings on the Prophet ﷺ, ask for him al-wasila, and make duʿa until the iqama: it is not turned back.',
            'ردّد مع المؤذن، ثم صلِّ على النبي ﷺ، وسل له الوسيلة، وادعُ إلى الإقامة: فالدعاء بينهما لا يُرد.',
            'Répétez après le muezzin, priez sur le Prophète ﷺ, demandez pour lui al-wasila, et invoquez jusqu’à l’iqama : ce n’est pas repoussé.'),
        links: [{ href: '/adhkar-al-adhan/', icon: 'campaign', label: t('The adhkar of the adhan and the iqama', 'أذكار الأذان والإقامة', 'Les adhkar de l’adhan et de l’iqama') }],
        proof: t('«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ» (Bukhari 614) — “The duʿa between the adhan and the iqama is not turned back.” (Abu Dawud 521)',
            '«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ» (البخاري ٦١٤)، «الدُّعَاءُ لَا يُرَدُّ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ» (أبو داود ٥٢١).',
            '«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ» (Boukhari 614) — « L’invocation entre l’adhan et l’iqama n’est pas repoussée. » (Abou Daoud 521)')
    },
    {
        id: 'rain', icon: 'rainy', color: '#2f6f8f', href: '/adiya-hasab-al-hal/', live: true,
        title: t('It is raining: make duʿa', 'إنها تمطر: ادعُ', 'Il pleut : invoquez'),
        text: t('Say «اللَّهُمَّ صَيِّبًا نَافِعًا»; if it grows too heavy, «اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا»; and after it, «مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ». He ﷺ would let the rain touch him: “It is fresh from its Lord.” Ask for what you need.',
            'قل: «اللَّهُمَّ صَيِّبًا نَافِعًا»، وإن اشتدّ: «اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا»، وبعده: «مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ». وكان ﷺ يحسر ثوبه ليصيبه المطر ويقول: «إِنَّهُ حَدِيثُ عَهْدٍ بِرَبِّهِ». وسل حاجتك.',
            'Dites «اللَّهُمَّ صَيِّبًا نَافِعًا» ; si elle devient trop forte, «اللَّهُمَّ حَوَالَيْنَا وَلَا عَلَيْنَا» ; et après, «مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ». Il ﷺ se laissait toucher par la pluie : « Elle vient tout juste de son Seigneur. » Demandez ce dont vous avez besoin.'),
        proof: t('Bukhari 1032, 1014, 846; Muslim 898', 'البخاري ١٠٣٢، ١٠١٤، ٨٤٦؛ مسلم ٨٩٨', 'Boukhari 1032, 1014, 846 ; Mouslim 898')
    },
    {
        id: 'heat', icon: 'thermometer', color: '#b4542f', href: '/salat-adh-dhuhr/', live: true,
        title: t('Great heat: pray Dhuhr when it cools', 'شدة الحر: أبرِد بالظهر', 'Grande chaleur : priez le Dhohr quand il fait plus frais'),
        text: t('“When the heat is intense, delay the prayer until it is cooler, for the intensity of heat is from the breath of Hell” — pray Dhuhr a little later, within its time, and let the heat remind you of a greater one.',
            '«إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا بِالصَّلَاةِ، فَإِنَّ شِدَّةَ الْحَرِّ مِنْ فَيْحِ جَهَنَّمَ»: أخّر الظهر قليلًا في وقتها، وليذكّرك الحر بما هو أشد.',
            '« Quand la chaleur est intense, retardez la prière jusqu’à ce qu’il fasse plus frais, car l’intensité de la chaleur vient du souffle de l’Enfer » — priez le Dhohr un peu plus tard, dans son temps, et que la chaleur vous en rappelle une plus grande.'),
        proof: t('Bukhari 536 — «قُلْ نَارُ جَهَنَّمَ أَشَدُّ حَرًّا» (9:81)', 'البخاري ٥٣٦، ﴿قُلْ نَارُ جَهَنَّمَ أَشَدُّ حَرًّا﴾ (التوبة ٨١)', 'Boukhari 536 — «قُلْ نَارُ جَهَنَّمَ أَشَدُّ حَرًّا» (9:81)')
    },
    {
        id: 'prayer', icon: 'mosque', color: appById('prayer').color, href: '/mawaqit-as-salat/',
        title: t('Never miss a prayer', 'لا تترك صلاة', 'Ne manquez jamais une prière'),
        m: t('Men: pray the five prayers in congregation at the mosque. A blind man asked to be excused; the Prophet ﷺ asked: “Do you hear the call?” — “Yes.” — “Then answer it.” (Muslim 653)',
            'للرجال: صلِّ الخمس جماعةً في المسجد. استأذن رجلٌ أعمى أن يصلي في بيته، فقال ﷺ: «هل تسمع النداء بالصلاة؟» قال: نعم، قال: «فأجب» (مسلم ٦٥٣).',
            'Hommes : priez les cinq prières en assemblée à la mosquée. Un aveugle demanda à en être dispensé ; le Prophète ﷺ demanda : « Entends-tu l’appel ? » — « Oui. » — « Alors réponds-y. » (Mouslim 653)'),
        f: t('Sisters: pray each prayer on time; your prayer at home is the best for you — “her prayer in her room is better than in her house” (Abu Dawud 570) — and the mosque is not forbidden to you (Bukhari 900).',
            'للنساء: صلّي كل صلاة في وقتها، وصلاتك في بيتك أفضل لك: «صلاة المرأة في بيتها أفضل من صلاتها في حجرتها» (أبو داود ٥٧٠)، ولا تُمنعين من المسجد (البخاري ٩٠٠).',
            'Sœurs : priez chaque prière à son heure ; votre prière à la maison est la meilleure pour vous — « sa prière dans sa chambre vaut mieux que dans sa maison » (Abou Daoud 570) — et la mosquée ne vous est pas interdite (Boukhari 900).'),
        text: t('The prayer is the pillar of the religion and the first deed we will be asked about. Leaving it is no small matter.',
            'الصلاة عماد الدين، وأول ما يُحاسب عليه العبد. وتركها ليس بالأمر الهيّن.',
            'La prière est le pilier de la religion et le premier acte sur lequel nous serons interrogés. La délaisser n’est pas une petite chose.'),
        proof: t('“The covenant between us and them is the prayer; whoever abandons it has disbelieved.” (Tirmidhi 2621, sahih) — “Between a man and shirk and kufr is abandoning the prayer.” (Muslim 82)',
            '«الْعَهْدُ الَّذِي بَيْنَنَا وَبَيْنَهُمُ الصَّلاَةُ، فَمَنْ تَرَكَهَا فَقَدْ كَفَرَ» (الترمذي ٢٦٢١، صحيح)، «بَيْنَ الرَّجُلِ وَبَيْنَ الشِّرْكِ وَالْكُفْرِ تَرْكُ الصَّلاَةِ» (مسلم ٨٢).',
            '« Le pacte entre nous et eux est la prière ; quiconque la délaisse a mécru. » (Tirmidhi 2621, authentique) — « Entre l’homme et l’association et la mécréance, il y a l’abandon de la prière. » (Mouslim 82)'),
        note: t('Scholars agree that whoever denies the obligation of prayer leaves Islam; about one who leaves it out of laziness they differ — some say he leaves Islam, others that it is among the greatest sins. Either way: never let a prayer go.',
            'أجمع العلماء على أن من جحد وجوب الصلاة كفر، واختلفوا فيمن تركها تكاسلاً: فمنهم من كفّره، ومنهم من جعله من أكبر الكبائر. وعلى كل قول: لا تفرّط في صلاة.',
            'Les savants s’accordent : qui nie l’obligation de la prière sort de l’islam ; pour qui la délaisse par paresse, ils divergent — certains disent qu’il sort de l’islam, d’autres que c’est l’un des plus grands péchés. Dans tous les cas : ne laissez jamais passer une prière.')
    },
    {
        id: 'jamaah', icon: 'groups', color: appById('prayer').color, href: '/mawaqit-as-salat/',
        title: t('The reward of the congregation', 'فضل صلاة الجماعة', 'La récompense de l’assemblée'),
        text: t('Prayer in congregation is worth twenty-seven times the prayer alone.', 'صلاة الجماعة تفضل صلاة الفذ بسبع وعشرين درجة.', 'La prière en assemblée vaut vingt-sept fois la prière seul.'),
        proof: t('Bukhari 645', 'البخاري ٦٤٥', 'Boukhari 645')
    },
    {
        id: 'dhikr', icon: 'wb_twilight', color: appById('sabah').color, href: '/adhkar-as-sabah-wal-masa/',
        title: t('Remember Allah', 'اذكر الله', 'Souvenez-vous d’Allah'),
        text: t('The morning adhkar after Fajr, the evening adhkar after ʿAsr, and Allah’s name on your tongue all day.', 'أذكار الصباح بعد الفجر، وأذكار المساء بعد العصر، ولسانك رطبٌ بذكر الله طوال اليوم.', 'Les adhkar du matin après Fajr, ceux du soir après ʿAsr, et le nom d’Allah sur la langue toute la journée.'),
        links: [{ href: '/adhkar-as-sabah/', icon: 'wb_sunny', label: t('Morning adhkar', 'أذكار الصباح', 'Adhkar du matin') }, { href: '/adhkar-al-masa/', icon: 'bedtime', label: t('Evening adhkar', 'أذكار المساء', 'Adhkar du soir') }, { href: '/al-misbaha/', icon: 'adjust', label: t('Dhikr all day: the tasbih', 'الذكر طوال اليوم: المسبحة', 'Le dhikr toute la journée : le chapelet') }],
        proof: t('“The one who remembers his Lord and the one who does not are like the living and the dead.” (Bukhari 6407)', '«مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لاَ يَذْكُرُ مَثَلُ الْحَيِّ وَالْمَيِّتِ» (البخاري ٦٤٠٧).', '« Celui qui se souvient de son Seigneur et celui qui ne s’en souvient pas sont comme le vivant et le mort. » (Boukhari 6407)')
    },
    {
        id: 'sadaqah', icon: 'volunteer_activism', color: appById('zakat').color, href: '/az-zakat/',
        title: t('Give in charity', 'تصدّق', 'Faites l’aumône'),
        text: t('A little every day: a coin, a meal, a smile, a kind word. Charity never makes you poorer.', 'ولو قليلاً كل يوم: قطعة نقود، أو وجبة، أو ابتسامة، أو كلمة طيبة. والصدقة لا تُنقص المال.', 'Un peu chaque jour : une pièce, un repas, un sourire, une bonne parole. L’aumône n’appauvrit jamais.'),
        proof: t('“Charity does not decrease wealth.” (Muslim 2588) — “Protect yourself from the Fire, even with half a date.” (Bukhari 1417)', '«مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ» (مسلم ٢٥٨٨)، «اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ» (البخاري ١٤١٧).', '« L’aumône ne diminue pas les biens. » (Mouslim 2588) — « Protégez-vous du Feu, ne serait-ce qu’avec une moitié de datte. » (Boukhari 1417)')
    },
    {
        id: 'quran', icon: 'menu_book', color: appById('khatma').color, href: '/mukhattat-al-khatma/',
        title: t('Read the Quran', 'اقرأ القرآن', 'Lisez le Coran'),
        text: t('Even a page a day, with its meaning. Keep a daily portion and you will finish it again and again.', 'ولو صفحةً كل يوم مع معناها. الزم وِرداً يومياً تختمه مرة بعد مرة.', 'Ne serait-ce qu’une page par jour, avec son sens. Gardez une portion quotidienne et vous le terminerez encore et encore.'),
        links: [{ href: '/al-quran-al-karim/', icon: 'menu_book', label: t('Read the Quran', 'اقرأ القرآن', 'Lire le Coran') }, { href: '/al-mushaf-ash-sharif/', icon: 'auto_stories', label: t('The Mushaf', 'المصحف الشريف', 'Le Moushaf') }, { href: '/mukhattat-al-khatma/', icon: 'date_range', label: t('Khatma plan', 'خطة الختمة', 'Plan de lecture') }],
        proof: t('“Read the Quran, for it will come on the Day of Resurrection as an intercessor for its companions.” (Muslim 804)', '«اقْرَءُوا الْقُرْآنَ فَإِنَّهُ يَأْتِي يَوْمَ الْقِيَامَةِ شَفِيعًا لأَصْحَابِهِ» (مسلم ٨٠٤).', '« Lisez le Coran, car il viendra au Jour de la Résurrection intercéder pour ses compagnons. » (Mouslim 804)')
    },
    {
        id: 'istighfar', icon: 'water_drop', color: appById('tasbih').color, href: '/al-misbaha/',
        title: t('Seek forgiveness', 'استغفر', 'Demandez pardon'),
        text: t('Astaghfirullah wa atubu ilayh — the Prophet ﷺ said it more than seventy times a day.', 'أستغفر الله وأتوب إليه، كان النبي ﷺ يقولها أكثر من سبعين مرة في اليوم.', 'Astaghfirullah wa atoubou ilayh — le Prophète ﷺ le disait plus de soixante-dix fois par jour.'),
        links: [{ href: '/al-misbaha/?d=istighfar&t=100', icon: 'adjust', label: t('Count it: the tasbih', 'عدّها في المسبحة', 'La compter : le chapelet') }, { href: '/sayyid-al-istighfar/', icon: 'workspace_premium', label: t('Sayyid al-istighfar', 'سيد الاستغفار', 'Sayyid al-istighfar') }],
        proof: t('Bukhari 6307', 'البخاري ٦٣٠٧', 'Boukhari 6307')
    },
    {
        id: 'friday', icon: 'event', color: appById('quran').color, href: '/al-quran-al-karim/?chapter=18',
        title: t('Friday: blessings on the Prophet ﷺ', 'الجمعة: الصلاة على النبي ﷺ', 'Vendredi : prières sur le Prophète ﷺ'),
        text: t('On Friday, send many blessings on the Prophet ﷺ, read Surah al-Kahf, and seek the hour when supplication is answered.', 'أكثر يوم الجمعة من الصلاة على النبي ﷺ، واقرأ سورة الكهف، وتحرَّ ساعة الإجابة.', 'Le vendredi, multipliez les prières sur le Prophète ﷺ, lisez la sourate al-Kahf et cherchez l’heure où l’invocation est exaucée.'),
        links: [{ href: '/al-misbaha/?d=salawat&t=100', icon: 'adjust', label: t('Blessings on the Prophet ﷺ: the tasbih', 'الصلاة على النبي ﷺ في المسبحة', 'Prières sur le Prophète ﷺ : le chapelet') }, { href: '/as-salat-al-ibrahimiyya/', icon: 'favorite', label: t('The Ibrahimi prayer', 'الصلاة الإبراهيمية', 'La prière abrahamique') }, { href: '/surat-al-kahf/', icon: 'auto_stories', label: t('Surah al-Kahf', 'سورة الكهف', 'Sourate al-Kahf') }],
        proof: t('“Send many blessings on me on Friday, for your blessings are shown to me.” (Abu Dawud 1047) — the hour of Friday: Bukhari 935', '«فَأَكْثِرُوا عَلَىَّ مِنَ الصَّلاَةِ فِيهِ فَإِنَّ صَلاَتَكُمْ مَعْرُوضَةٌ عَلَىَّ» (أبو داود ١٠٤٧)، وساعة الجمعة: البخاري ٩٣٥.', '« Multipliez les prières sur moi le vendredi, car elles me sont présentées. » (Abou Daoud 1047) — l’heure du vendredi : Boukhari 935')
    },
    {
        id: 'parents', icon: 'family_restroom', color: appById('duas').color, href: '/adiya-min-al-quran/',
        title: t('Your parents', 'والداك', 'Vos parents'),
        text: t('Call them, serve them, pray for them — alive or gone: “My Lord, have mercy on them as they raised me when I was small” (17:24).', 'اتصل بهما واخدمهما وادعُ لهما، أحياءً وأمواتاً: ﴿رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾ (الإسراء ٢٤).', 'Appelez-les, servez-les, priez pour eux — vivants ou disparus : « Seigneur, fais-leur miséricorde comme ils m’ont élevé tout petit » (17:24).'),
        proof: t('Quran 17:23–24', 'الإسراء: ٢٣–٢٤', 'Coran 17:23–24')
    },
    {
        id: 'sleep', icon: 'bedtime', color: appById('kursi').color, href: '/tafsir-ayat-al-kursi/',
        title: t('Before sleeping', 'قبل النوم', 'Avant de dormir'),
        text: t('Pray the witr, read Ayat al-Kursi and the last three surahs, and sleep with wudu.', 'صلِّ الوتر، واقرأ آية الكرسي والمعوذات، ونم على طهارة.', 'Priez le witr, lisez Ayat al-Kursi et les trois dernières sourates, et dormez en état d’ablutions.'),
        proof: t('Ayat al-Kursi before sleep: Bukhari 2311', 'آية الكرسي قبل النوم: البخاري ٢٣١١', 'Ayat al-Kursi avant de dormir : Boukhari 2311'),
        // Ticked for the night: each step with the page that shows it and its proof.
        steps: [
            { id: 'witr', icon: 'nights_stay', href: '/ash-shaf-wal-witr/',
              label: t('Pray the witr', 'صلِّ الوتر', 'Priez le witr'),
              proof: t('Bukhari 1178', 'البخاري ١١٧٨', 'Boukhari 1178') },
            { id: 'kursi', icon: 'shield', href: '/tafsir-ayat-al-kursi/', verse: [2, 255],
              label: t('Read Ayat al-Kursi', 'اقرأ آية الكرسي', 'Lisez Ayat al-Kursi'),
              proof: t('Bukhari 2311', 'البخاري ٢٣١١', 'Boukhari 2311') },
            { id: 'muawwidhat', icon: 'back_hand', href: '/al-ajza-ath-thalatha/?s=112', verses: [{ v: [112, 1, 4], label: t('al-Ikhlas', 'الإخلاص', 'al-Ikhlas') }, { v: [113, 1, 5], label: t('al-Falaq', 'الفلق', 'al-Falaq') }, { v: [114, 1, 6], label: t('an-Nas', 'الناس', 'an-Nas') }],
              label: t('Al-Ikhlas, Al-Falaq and An-Nas: blow into your hands and wipe over your body, three times', 'الإخلاص والفلق والناس: انفث في كفّيك وامسح بهما جسدك، ثلاث مرات', 'Al-Ikhlas, Al-Falaq et An-Nas : soufflez dans vos mains et passez-les sur le corps, trois fois'),
              proof: t('Bukhari 5017', 'البخاري ٥٠١٧', 'Boukhari 5017') },
            { id: 'wudu', icon: 'water_drop', href: '/taallum-as-salat/?p=wudu',
              label: t('Make wudu as for the prayer', 'توضأ وضوءك للصلاة', 'Faites vos ablutions comme pour la prière'),
              proof: t('Bukhari 247', 'البخاري ٢٤٧', 'Boukhari 247') }
        ]
    }
];

const byId = id => REMINDERS.find(r => r.id === id);

export class RemindersApp extends I18nElement {
    static properties = { now: { state: true }, gender: { state: true }, notify: { state: true }, off: { state: true }, done: { state: true } };

    static strings = {
        en: {
            nowTitle: 'Now', next: '{p} in {m}', nextAt: '{p} at {t}', setPlace: 'Set your city in Prayer times to see the next prayer here.',
            brother: 'Brother', sister: 'Sister', all: 'Reminders', open: 'Open', read: 'Read', notifyOn: 'Notify me at prayer times', notifyOff: 'Notifications on',
            notifyNote: 'Your browser shows them while this page is open; nothing is sent anywhere.', denied: 'Notifications are blocked in your browser.',
            show: 'Show', hide: 'Hide', isTime: 'It is time for {p}', minutes: '{n} min', hours: '{h} h {m} min', today: 'Reminder of the day',
            tonight: 'Tonight: {a} of {b} done', markDone: 'Mark as done', markUndone: 'Mark as not done'
        },
        ar: {
            nowTitle: 'الآن', next: '{p} بعد {m}', nextAt: '{p} الساعة {t}', setPlace: 'اختر مدينتك في تطبيق مواقيت الصلاة لتظهر الصلاة القادمة هنا.',
            brother: 'أخ', sister: 'أخت', all: 'التذكيرات', open: 'فتح', read: 'اقرأ', notifyOn: 'نبّهني عند كل صلاة', notifyOff: 'التنبيهات مفعّلة',
            notifyNote: 'يعرضها متصفحك ما دامت هذه الصفحة مفتوحة، ولا يُرسل شيء إلى أي جهة.', denied: 'التنبيهات محظورة في متصفحك.',
            show: 'إظهار', hide: 'إخفاء', isTime: 'حان وقت {p}', minutes: '{n} دقيقة', hours: '{h} س {m} د', today: 'تذكير اليوم',
            tonight: 'الليلة: أنجزت {a} من {b}', markDone: 'تمّ', markUndone: 'لم يتمّ بعد'
        },
        fr: {
            nowTitle: 'Maintenant', next: '{p} dans {m}', nextAt: '{p} à {t}', setPlace: 'Choisissez votre ville dans Horaires de prière pour voir ici la prochaine prière.',
            brother: 'Frère', sister: 'Sœur', all: 'Rappels', open: 'Ouvrir', read: 'Lire', notifyOn: 'Me prévenir à chaque prière', notifyOff: 'Notifications activées',
            notifyNote: 'Votre navigateur les affiche tant que cette page est ouverte ; rien n’est envoyé nulle part.', denied: 'Les notifications sont bloquées dans votre navigateur.',
            show: 'Afficher', hide: 'Masquer', isTime: 'C’est l’heure de {p}', minutes: '{n} min', hours: '{h} h {m} min', today: 'Le rappel du jour',
            tonight: 'Ce soir : {a} sur {b} faits', markDone: 'Marquer comme fait', markUndone: 'Marquer comme non fait'
        }
    };

    static styles = [base, verseStyles, css`
        :host { display: block; min-height: 100vh; --c: #916836; }
        main { max-width: var(--bb-page, 760px); margin: 0 auto; padding: 18px var(--bb-gutter) var(--bb-page-end); display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; }
        .who { display: flex; justify-content: center; }
        .who .seg { width: min(100%, 300px); }
        .now { padding: 18px; display: grid; gap: 10px; color: #fff; border: 0;
            background: linear-gradient(135deg, var(--k, var(--c)), color-mix(in srgb, var(--k, var(--c)) 55%, #0b2a3a)); }
        .now small { opacity: .85; font-weight: 600; letter-spacing: .03em; text-transform: uppercase; font-size: .75rem; }
        .now strong { font-size: 1.25rem; display: flex; align-items: center; gap: 8px; }
        .now p { line-height: 1.75; }
        .now a.href, .now .ayah, .now .ayah-tr, .now .ayah .orn { color: #fff; }
        .now .vref { color: #fff; background: rgba(255,255,255,.2); }
        .now .btn { background: rgba(255,255,255,.18); color: #fff; justify-self: start; }
        h2 { font-size: var(--bb-h2, 1.05rem); margin-top: 4px; }
        .rem { padding: 14px 16px; display: grid; gap: 8px; border-inline-start: 4px solid var(--k); }
        .rem header { display: flex; align-items: center; gap: 10px; }
        .rem header .badge { width: 36px; height: 36px; border-radius: var(--bb-radius); display: grid; place-items: center; flex: none;
            color: var(--k); background: color-mix(in srgb, var(--k) 14%, transparent); }
        .rem header b { flex: 1; }
        .rem p { line-height: 1.75; }
        .rem .proof { color: var(--bb-muted); font-size: .9rem; }
        .rem .note { font-size: .88rem; padding: 10px 12px; border-radius: var(--bb-radius); background: var(--bb-surface); line-height: 1.7; }
        .rem.off p, .rem.off .note { display: none; }
        .rem.off { opacity: .6; }
        .steps { list-style: none; display: grid; gap: 6px; }
        .steps li { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; padding: 8px 10px; border-radius: var(--bb-radius);
            background: var(--bb-surface); }
        .steps .tick { flex: none; color: var(--k); }
        .steps .what { flex: 1 1 55%; min-width: 0; display: grid; gap: 2px; line-height: 1.6; }
        .steps .what small { color: var(--bb-muted); font-size: .82rem; }
        .steps li.done .what span { text-decoration: line-through; opacity: .65; }
        .steps .go { flex: none; }
        .rlinks { display: flex; flex-wrap: wrap; gap: 6px; }
        .rlinks .chip > .icon, .steps .chip.go > .icon { display: inline-block; color: var(--k); }
        .now .rlinks .chip { color: #fff; border-color: rgba(255,255,255,.4); background: rgba(255,255,255,.12); }
        .now .rlinks .chip > .icon { color: #fff; }
        .steps-head { font-size: .85rem; font-weight: 600; color: var(--bb-muted); }
        .now .steps li { background: rgba(255,255,255,.14); }
        .now .steps .tick, .now .steps .what small, .now .steps-head { color: #fff; }
        .now .steps .icon-btn, .now .steps .go { color: #fff; border-color: rgba(255,255,255,.4); background: none; }
        .notify { display: grid; gap: 6px; justify-items: center; text-align: center; }
        .notify small { color: var(--bb-muted); }
    `];

    constructor() {
        super();
        this.quran = quranText(this);
        this.now = new Date();
        this.gender = store.get('profile', {}).gender === 'f' ? 'f' : 'm';
        this.off = store.get('reminders.off', []);
        this.done = store.get('reminders.done', {});
        this.notify = store.get('reminders.notify', false) && 'Notification' in window && Notification.permission === 'granted';
        this._notified = new Set();
    }

    connectedCallback() {
        super.connectedCallback();
        saveProgress('reminders', { ar: 'التذكيرات', en: 'Reminders', fr: 'Rappels' });
        this._timer = setInterval(() => { this.now = new Date(); this.checkNotify(); }, 30000);
        const look = () => currentWeather().then(w => { this.weather = w; this.requestUpdate(); });
        look();
        this._weather = setInterval(look, 30 * 60000);
    }

    disconnectedCallback() {
        clearInterval(this._timer);
        clearInterval(this._weather);
        super.disconnectedCallback();
    }

    setGender(g) {
        this.gender = g;
        store.set('profile', { ...store.get('profile', {}), gender: g });
    }

    /** Today's times: the Prayer times app's cache, or computed from its saved location. */
    times() {
        const cache = store.get('prayer.cache');
        const today = new Date();
        if (cache?.day === today.toDateString()) {
            return Object.fromEntries(Object.entries(cache.timings).filter(([k]) => PRAYER_NAMES[k]).map(([k, v]) => {
                const [h, m] = v.split(':').map(Number);
                const d = new Date(today); d.setHours(h, m, 0, 0);
                return [k, d];
            }));
        }
        const loc = savedLocation();
        if (!loc) return null;
        const prefs = store.get('prayer.prefs', {});
        try {
            return prayerTimes({ y: today.getFullYear(), m: today.getMonth() + 1, d: today.getDate() }, loc.lat, loc.lng, prefs.method >= 0 ? prefs.method : 3, prefs.school === 1 ? 2 : 1);
        } catch {
            return null;
        }
    }

    span(ms) {
        const mins = Math.max(1, Math.round(ms / 60000));
        return mins < 60 ? this.t('minutes', { n: this.num(mins) }) : this.t('hours', { h: this.num(Math.floor(mins / 60)), m: this.num(mins % 60) });
    }

    /** The reminder for this moment, with the next prayer when the times are known. */
    current() {
        const now = this.now, times = this.times();
        const next = times ? PRAYERS.map(p => [p, times[p]]).find(([, d]) => d > now) : null;
        const after = p => times && times[p] && now >= times[p];
        let id = 'prayer';
        const last = times ? PRAYERS.map(p => [p, times[p]]).filter(([, d]) => d && d <= now).pop() : null;
        const w = this.weather, on = x => !this.off.includes(x);
        if (last && now - last[1] < 15 * 60000 && on('adhan')) return { r: byId('adhan'), next };
        if (w?.rain && on('rain')) return { r: byId('rain'), next };
        if (w && w.temp >= HOT && after('Dhuhr') && !after('Asr') && on('heat')) return { r: byId('heat'), next };
        if (next && next[1] - now > 45 * 60000) {
            if (after('Asr') && !after('Maghrib')) id = 'dhikr';
            else if (after('Fajr') && times.Sunrise && now < new Date(times.Sunrise.getTime() + 3 * 3600000) && !after('Dhuhr')) id = 'dhikr';
            else if (now.getDay() === 5) id = 'friday';
        }
        if (!next && after('Isha') && now.getHours() >= 21) id = 'sleep';
        return { r: byId(id), next };
    }

    /** One reminder each day, in turn, for the card "Reminder of the day". */
    ofDay() {
        const n = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
        const season = REMINDERS.find(r => r.season && inSeason(r));
        if (season) return season;
        const pool = REMINDERS.filter(r => r.id !== 'prayer' && !r.season && !r.live);
        return pool[n % pool.length];
    }

    async askNotify() {
        if (!('Notification' in window)) return toast(this.t('denied'), 'notifications_off');
        const p = await Notification.requestPermission();
        this.notify = p === 'granted';
        store.set('reminders.notify', this.notify);
        if (!this.notify) toast(this.t('denied'), 'notifications_off');
    }

    checkNotify() {
        if (!this.notify || this.off.includes('prayer')) return;
        const times = this.times();
        if (!times) return;
        for (const p of PRAYERS) {
            const d = times[p];
            const key = `${p}|${d?.toDateString()}`;
            if (d && this.now >= d && this.now - d < 5 * 60000 && !this._notified.has(key)) {
                this._notified.add(key);
                const r = byId('prayer');
                try { new Notification(this.t('isTime', { p: pick(PRAYER_NAMES[p], this.lang) }), { body: pick(this.gender === 'f' ? r.f : r.m, this.lang), icon: '/favicon.ico' }); } catch { /* ignore */ }
            }
        }
    }

    /** The night the steps are ticked for: until noon it is still last night. */
    night() {
        const d = new Date(this.now);
        if (d.getHours() < 12) d.setDate(d.getDate() - 1);
        return d.toDateString();
    }

    doneSteps(r) {
        const d = this.done[r.id];
        return d?.night === this.night() ? d.ids : [];
    }

    toggleStep(r, id) {
        const ids = this.doneSteps(r);
        const next = ids.includes(id) ? ids.filter(x => x !== id) : [...ids, id];
        this.done = { ...this.done, [r.id]: { night: this.night(), ids: next } };
        store.set('reminders.done', this.done);
    }

    renderSteps(r) {
        if (!r.steps) return '';
        const L = this.lang, ids = this.doneSteps(r);
        return html`
            <p class="steps-head">${this.t('tonight', { a: this.num(ids.length), b: this.num(r.steps.length) })}</p>
            <ul class="steps">${r.steps.map(s => {
                const done = ids.includes(s.id);
                return html`<li class=${done ? 'done' : ''}>
                    <button class="icon-btn tick" role="checkbox" aria-checked=${done} @click=${() => this.toggleStep(r, s.id)}
                            title=${this.t(done ? 'markUndone' : 'markDone')} aria-label=${pick(s.label, L)}>${icon(done ? 'check_circle' : 'radio_button_unchecked')}</button>
                    <span class="what"><span>${pick(s.label, L)}</span><small>${this.quran(pick(s.proof, L))}</small></span>
                    ${s.verse ? html`<button class="chip go" @click=${() => this.openVerse(...s.verse)}>${icon('menu_book')}${this.t('read')}</button>` : ''}
                    ${s.verses ? s.verses.map(x => html`<button class="chip go" @click=${() => this.openVerse(...x.v)}>${pick(x.label, L)}</button>`) : ''}
                    ${s.href && !s.verse && !s.verses ? html`<a class="chip go" href=${s.href} aria-label=${`${this.t('open')} · ${pick(s.label, L)}`}>${icon(s.icon)}${this.t('open')}</a>` : ''}
                </li>`;
            })}</ul>`;
    }

    openVerse(s, from, to = from) {
        this.renderRoot.querySelector('bb-verse-modal').open(s, from, to);
    }

    /** A reminder's links: the pages that help with it, as chips. */
    renderLinks(r) {
        if (!r.links) return '';
        return html`<div class="rlinks">${r.links.map(x => html`<a class="chip" href=${x.href}>${icon(x.icon)}${pick(x.label, this.lang)}</a>`)}</div>`;
    }

    toggle(id) {
        this.off = this.off.includes(id) ? this.off.filter(x => x !== id) : [...this.off, id];
        store.set('reminders.off', this.off);
    }

    renderReminder(r) {
        const L = this.lang, off = this.off.includes(r.id);
        const lead = r.id === 'prayer' ? pick(this.gender === 'f' ? r.f : r.m, L) : '';
        return html`
            <article class="rem card ${off ? 'off' : ''}" style="--k:${r.color}">
                <header><span class="badge">${icon(r.icon)}</span><b>${pick(r.title, L)}</b>
                    <a class="icon-btn" href=${r.href} title=${this.t('open')} aria-label=${this.t('open')}>${icon('open_in_new')}</a>
                    <button class="icon-btn" @click=${() => shareContent({ title: pick(r.title, L), text: `${pick(r.title, L)}\n\n${lead ? `${lead}\n\n` : ''}${pick(r.text, L)}\n\n${pick(r.proof, L)}` })}
                            title=${this.t('share')} aria-label=${this.t('share')}>${icon('share')}</button>
                    <button class="icon-btn" @click=${() => this.toggle(r.id)} title=${off ? this.t('show') : this.t('hide')} aria-label=${off ? this.t('show') : this.t('hide')}>${icon(off ? 'visibility_off' : 'visibility')}</button>
                </header>
                ${lead ? html`<p><b>${this.quran(lead)}</b></p>` : ''}
                <p>${this.quran(pick(r.text, L))}</p>
                ${this.renderLinks(r)}
                ${r.steps ? this.renderSteps(r) : html`<p class="proof">${this.quran(pick(r.proof, L))}</p>`}
                ${r.note ? html`<p class="note">${this.quran(pick(r.note, L))}</p>` : ''}
            </article>`;
    }

    render() {
        const L = this.lang;
        const { r, next } = this.current();
        const day = this.ofDay();
        const lead = r.id === 'prayer' ? pick(this.gender === 'f' ? r.f : r.m, L) : pick(r.text, L);
        return html`
            <bb-app-bar app="reminders"></bb-app-bar>
            <main>
                <div class="who"><div class="seg" role="group">
                    <button aria-pressed=${this.gender === 'm'} @click=${() => this.setGender('m')}>${icon('man')}<span>${this.t('brother')}</span></button>
                    <button aria-pressed=${this.gender === 'f'} @click=${() => this.setGender('f')}>${icon('woman')}<span>${this.t('sister')}</span></button>
                </div></div>

                <section class="now card" style="--k:${r.color}">
                    <small>${this.t('nowTitle')}</small>
                    <strong>${icon(r.icon)}${next ? this.t('next', { p: pick(PRAYER_NAMES[next[0]], L), m: this.span(next[1] - this.now) }) : pick(r.title, L)}</strong>
                    ${next && r.id !== 'prayer' ? html`<p><b>${pick(r.title, L)}</b></p>` : ''}
                    <p>${this.quran(lead)}</p>
                    ${r.id === 'prayer' ? '' : this.renderLinks(r)}
                    ${this.renderSteps(r)}
                    ${this.times() ? '' : html`<p>${this.t('setPlace')}</p>`}
                    ${r.steps ? '' : html`<a class="btn" href=${r.href}>${icon('arrow_forward', 'flip')}${this.t('open')}</a>`}
                </section>

                <div class="notify">
                    ${this.notify
                        ? html`<span class="chip">${icon('notifications_active')}${this.t('notifyOff')}</span>`
                        : html`<button class="btn ghost" @click=${this.askNotify}>${icon('notifications')}${this.t('notifyOn')}</button>`}
                    <small>${this.t('notifyNote')}</small>
                </div>

                <h2>${this.t('today')}</h2>
                ${this.renderReminder(day)}

                <h2>${this.t('all')}</h2>
                ${REMINDERS.filter(x => x !== day && (!x.season || inSeason(x))).map(x => this.renderReminder(x))}
            </main>
            <bb-verse-modal></bb-verse-modal>`;
    }
}

customElements.get('reminders-app') || customElements.define('reminders-app', RemindersApp);
