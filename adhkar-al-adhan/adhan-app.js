import { html } from '../lib/lit.js';
import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';
import './adhan-now.js';

// The adhkar of the adhan and the iqama, and a reminder for each: <adhan-now> shows what to say at this moment
// (from the prayer times and the minutes to the iqama you set) and can remind you; then each step in full.
// Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('From the first «اللَّهُ أَكْبَرُ» of the adhan to the takbir of the prayer: what to say at each moment. The page follows your prayer times and reminds you.',
        'من أول «اللَّهُ أَكْبَرُ» في الأذان إلى تكبيرة الإحرام: ما تقوله في كل لحظة. تتبع الصفحة مواقيت صلاتك وتذكّرك.',
        'Du premier «اللَّهُ أَكْبَرُ» de l’adhan au takbir de la prière : ce qu’il faut dire à chaque moment. La page suit vos horaires de prière et vous le rappelle.'),
    sections: [
        { id: 'now', icon: 'notifications_active', title: t('Now', 'الآن', 'Maintenant'), blocks: [{ html: html`<adhan-now></adhan-now>` }] },
        {
            id: 'hear', icon: 'campaign', title: t('When you hear the adhan', 'عند سماع الأذان', 'En entendant l’adhan'),
            blocks: [
                H('“When you hear the muʾadhdhin, say what he says.”', '«إِذَا سَمِعْتُمُ الْمُؤَذِّنَ فَقُولُوا مِثْلَ مَا يَقُولُ».', '« Quand vous entendez le muezzin, dites ce qu’il dit. »',
                    t('Muslim 384 (ʿAbdullah ibn ʿAmr)', 'مسلم ٣٨٤ (عبد الله بن عمرو)', 'Mouslim 384 (ʿAbdallah ibn ʿAmr)')),
                { list: [
                    t('At «حَيَّ عَلَى الصَّلَاةِ» and «حَيَّ عَلَى الْفَلَاحِ» say «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ»; whoever says it from his heart enters Paradise (Muslim 385).', 'عند «حَيَّ عَلَى الصَّلَاةِ» و«حَيَّ عَلَى الْفَلَاحِ» قل: «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ»، ومن قالها من قلبه دخل الجنة (مسلم ٣٨٥).', 'À «حَيَّ عَلَى الصَّلَاةِ» et «حَيَّ عَلَى الْفَلَاحِ», dites «لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ» ; qui le dit du fond du cœur entre au Paradis (Mouslim 385).'),
                    t('After his two testimonies: «وَأَنَا أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالْإِسْلَامِ دِينًا» — his sins are forgiven (Muslim 386).', 'بعد الشهادتين: «وَأَنَا أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالْإِسْلَامِ دِينًا»، غُفر له ذنبه (مسلم ٣٨٦).', 'Après ses deux attestations : «وَأَنَا أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ، رَضِيتُ بِاللَّهِ رَبًّا، وَبِمُحَمَّدٍ رَسُولًا، وَبِالْإِسْلَامِ دِينًا» — ses péchés sont pardonnés (Mouslim 386).')
                ] }
            ]
        },
        {
            id: 'after', icon: 'favorite', title: t('After the adhan', 'بعد الأذان', 'Après l’adhan'),
            blocks: [
                { steps: [
                    { title: t('Send blessings on the Prophet ﷺ', 'صلِّ على النبي ﷺ', 'Priez sur le Prophète ﷺ'), text: t('“Then send blessings on me: whoever sends one blessing on me, Allah sends ten on him” (Muslim 384). The Ibrahimi prayer is the best form.', '«ثُمَّ صَلُّوا عَلَيَّ، فَإِنَّهُ مَنْ صَلَّى عَلَيَّ صَلَاةً صَلَّى اللَّهُ عَلَيْهِ بِهَا عَشْرًا» (مسلم ٣٨٤). وأفضلها الصلاة الإبراهيمية.', '« Puis priez sur moi : qui prie sur moi une fois, Allah prie sur lui dix fois » (Mouslim 384). La prière abrahamique en est la meilleure forme.') },
                    { title: t('Ask al-wasila for him', 'سل له الوسيلة', 'Demandez pour lui al-wasila'), text: t('«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ» — his intercession is due to whoever says it (Bukhari 614).', '«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ»، حلّت له شفاعته (البخاري ٦١٤).', '«اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ» — son intercession revient à qui le dit (Boukhari 614).') }
                ] },
                { links: [{ href: '/as-salat-al-ibrahimiyya/', icon: 'favorite', label: t('The Ibrahimi prayer', 'الصلاة الإبراهيمية', 'La prière abrahamique') }] }
            ]
        },
        {
            id: 'between', icon: 'front_hand', title: t('Between the adhan and the iqama', 'بين الأذان والإقامة', 'Entre l’adhan et l’iqama'),
            blocks: [
                H('“The duʿa between the adhan and the iqama is not turned back.”', '«الدُّعَاءُ لَا يُرَدُّ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ».', '« L’invocation entre l’adhan et l’iqama n’est pas repoussée. »',
                    t('Abu Dawud 521, al-Tirmidhi 212 (Anas)', 'أبو داود ٥٢١، الترمذي ٢١٢ (أنس)', 'Abou Daoud 521, at-Tirmidhi 212 (Anas)')),
                { list: [
                    t('“Between every two calls there is a prayer” (Bukhari 624): pray the Sunnah before Fajr and Dhuhr, or two rakʿas before the others.', '«بَيْنَ كُلِّ أَذَانَيْنِ صَلَاةٌ» (البخاري ٦٢٤): صلِّ سنة الفجر والظهر، أو ركعتين قبل غيرهما.', '« Entre deux appels, il y a une prière » (Boukhari 624) : priez la sunna du Fajr et du Dhohr, ou deux rakʿas avant les autres.'),
                    t('Then sit and ask: for yourself, your parents, your family, the sick and the Ummah.', 'ثم اجلس وسل: لنفسك ولوالديك وأهلك والمرضى والأمة.', 'Puis asseyez-vous et demandez : pour vous, vos parents, votre famille, les malades et la Oumma.')
                ] },
                { links: [{ href: '/as-sunan-ar-rawatib/', icon: 'repeat_on', label: t('The Sunnah prayers', 'السنن الرواتب', 'Les prières sunna') }, { href: '/adab-ad-dua/', icon: 'front_hand', label: t('Etiquette of duʿa', 'آداب الدعاء', 'Les règles de l’invocation') }] }
            ]
        },
        {
            id: 'iqama', icon: 'groups', title: t('The iqama, and the start of the prayer', 'الإقامة وافتتاح الصلاة', 'L’iqama et le début de la prière'),
            blocks: [
                { steps: [
                    { title: t('Go to it calmly', 'امشِ إليها بسكينة', 'Allez-y calmement'), text: t('“When you hear the iqama, walk to the prayer with calm and dignity, and do not hurry” (Bukhari 636).', '«إِذَا سَمِعْتُمُ الْإِقَامَةَ فَامْشُوا إِلَى الصَّلَاةِ وَعَلَيْكُمْ بِالسَّكِينَةِ وَالْوَقَارِ، وَلَا تُسْرِعُوا» (البخاري ٦٣٦).', '« Quand vous entendez l’iqama, marchez vers la prière avec calme et dignité, sans vous presser » (Boukhari 636).') },
                    { title: t('What to say', 'ما يقال عندها', 'Que dire'), text: t('No duʿa proper to the iqama is authentic; many scholars repeat it as the adhan, by the general hadith. The words «أَقَامَهَا اللَّهُ وَأَدَامَهَا» are from a weak report (Abu Dawud 528).', 'لم يصح دعاء خاص بالإقامة، ويرى كثير من العلماء أن تُردَّد كالأذان لعموم الحديث. وأما «أَقَامَهَا اللَّهُ وَأَدَامَهَا» فمن حديث ضعيف (أبو داود ٥٢٨).', 'Aucune invocation propre à l’iqama n’est authentique ; beaucoup de savants la répètent comme l’adhan, par le hadith général. Les mots «أَقَامَهَا اللَّهُ وَأَدَامَهَا» viennent d’un récit faible (Abou Daoud 528).') },
                    { title: t('Straighten the rows', 'سوِّ الصفوف', 'Alignez les rangs'), text: t('“Straighten your rows, for straight rows are part of establishing the prayer” (Bukhari 723): shoulder to shoulder, foot to foot, no gaps.', '«سَوُّوا صُفُوفَكُمْ، فَإِنَّ تَسْوِيَةَ الصُّفُوفِ مِنْ إِقَامَةِ الصَّلَاةِ» (البخاري ٧٢٣): المنكب بالمنكب والقدم بالقدم، بلا فُرَج.', '« Alignez vos rangs, car l’alignement fait partie de l’accomplissement de la prière » (Boukhari 723) : épaule contre épaule, pied contre pied, sans vide.') },
                    { title: t('The opening duʿa', 'دعاء الاستفتاح', 'L’invocation d’ouverture'), text: t('After the takbir, quietly: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ» (Muslim 399), or «اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ…» (Bukhari 744).', 'بعد التكبير سرًّا: «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ» (مسلم ٣٩٩)، أو «اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ…» (البخاري ٧٤٤).', 'Après le takbir, à voix basse : «سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ» (Mouslim 399), ou «اللَّهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ…» (Boukhari 744).') }
                ] },
                { check: { id: 'adhan.day', items: [
                    { text: t('I repeated the adhan', 'ردّدت الأذان', 'J’ai répété l’adhan'), tag: 'sunnah' },
                    { text: t('I said the duʿa of al-wasila', 'قلت دعاء الوسيلة', 'J’ai dit l’invocation d’al-wasila'), tag: 'sunnah' },
                    { text: t('I made duʿa before the iqama', 'دعوت قبل الإقامة', 'J’ai invoqué avant l’iqama'), tag: 'sunnah' },
                    { text: t('I opened the prayer with the istiftah', 'استفتحت الصلاة بالدعاء', 'J’ai ouvert la prière par l’istiftah'), tag: 'sunnah' }
                ] } },
                { links: [
                    { href: '/mawaqit-as-salat/', icon: 'schedule', label: t('Prayer times', 'مواقيت الصلاة', 'Horaires de prière') },
                    { href: '/adhkar-bad-as-salat/', icon: 'done_all', label: t('Adhkar after the prayer', 'أذكار بعد الصلاة', 'Adhkar après la prière') },
                    { href: '/at-tadhkirat/', icon: 'notifications', label: t('Reminders', 'التذكيرات', 'Rappels') }
                ] }
            ]
        }
    ]
};

makeGuideApp('adhan', DOC, { ar: 'أذكار الأذان والإقامة', en: 'The adhkar of the adhan and the iqama', fr: 'Les adhkar de l’adhan et de l’iqama' }, { saveProgress });
