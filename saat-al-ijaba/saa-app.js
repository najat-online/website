import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// The hour of answer on Friday, and sending abundant salawat on the Prophet ﷺ that day: when it is (the two
// strongest sayings), how to seize it, and what to ask. Part of the Friday group with /salat-al-jumua/ and
// /surat-al-kahf/. Hadith numbers and verses checked in /api/hadith and /api/quran.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Friday holds an hour in which no Muslim asks Allah for good without being given it. It is hidden so that the day is filled with duʿa, and the day is also for sending abundant salawat on the Prophet ﷺ.',
        'في يوم الجمعة ساعة لا يسأل فيها مسلم ربه خيرًا إلا أعطاه إياه. أُخفيت ليمتلئ اليوم بالدعاء، وهو كذلك يوم الإكثار من الصلاة على النبي ﷺ.',
        'Le vendredi renferme une heure où aucun musulman ne demande un bien à Allah sans qu’il le lui donne. Elle est cachée pour que la journée soit remplie d’invocations, et c’est aussi le jour où l’on multiplie les salutations sur le Prophète ﷺ.'),
    sections: [
        {
            id: 'hour', icon: 'hourglass_top', title: t('The hour of answer', 'ساعة الإجابة', 'L’heure de l’exaucement'),
            blocks: [
                H('“On Friday there is an hour: no Muslim servant meets it, standing in prayer and asking Allah for something, without Allah giving it to him.” And he pointed with his hand to show how short it is.',
                    '«فِيهِ سَاعَةٌ لَا يُوَافِقُهَا عَبْدٌ مُسْلِمٌ وَهُوَ قَائِمٌ يُصَلِّي يَسْأَلُ اللَّهَ تَعَالَى شَيْئًا إِلَّا أَعْطَاهُ إِيَّاهُ»، وأشار بيده يقلّلها.',
                    '« Le vendredi, il y a une heure : aucun serviteur musulman ne la rencontre, debout en prière à demander quelque chose à Allah, sans qu’Allah le lui donne. » Et il fit un geste de la main pour montrer qu’elle est brève.',
                    t('Bukhari 935, Muslim 852 (Abu Hurayra)', 'البخاري ٩٣٥، مسلم ٨٥٢ (أبو هريرة)', 'Boukhari 935, Mouslim 852 (Abou Hourayra)'))
            ]
        },
        {
            id: 'when', icon: 'schedule', title: t('When is it?', 'متى هي؟', 'Quand est-elle ?'),
            blocks: [
                { cards: [
                    { icon: 'campaign', title: t('From the khutba to the end of the prayer', 'من جلوس الإمام إلى انقضاء الصلاة', 'Du sermon à la fin de la prière'), text: t('“It is between the moment the imam sits down and the end of the prayer” (Muslim 853, Abu Musa). Make duʿa in the silence between the two sermons, and in your sujud.', '«هِيَ مَا بَيْنَ أَنْ يَجْلِسَ الْإِمَامُ إِلَى أَنْ تُقْضَى الصَّلَاةُ» (مسلم ٨٥٣، أبو موسى). فادعُ في الجلسة بين الخطبتين وفي سجودك.', '« Elle est entre le moment où l’imam s’assoit et la fin de la prière » (Mouslim 853, Abou Moussa). Invoquez entre les deux sermons, et dans votre prosternation.') },
                    { icon: 'wb_twilight', title: t('The last hour after ʿAsr', 'آخر ساعة بعد العصر', 'La dernière heure après le ʿAsr'), text: t('“Seek it in the last hour after ʿAsr” (Abu Dawud 1048, Jabir). Many of the Companions held to this one.', '«فَالْتَمِسُوهَا آخِرَ سَاعَةٍ بَعْدَ الْعَصْرِ» (أبو داود ١٠٤٨، جابر). وعليه أكثر الصحابة.', '« Cherchez-la dans la dernière heure après le ʿAsr » (Abou Daoud 1048, Jabir). Beaucoup de Compagnons s’y tenaient.') }
                ] },
                { tip: t('Both are strong: seek it in both. The one who waits for the prayer is in prayer, so sitting in the mosque or at home in duʿa before Maghrib counts.', 'كلاهما قوي فتحرَّها فيهما. ومنتظر الصلاة في صلاة، فالجلوس للدعاء قبل المغرب في المسجد أو البيت داخل فيه.', 'Les deux sont solides : cherchez-la dans les deux. Celui qui attend la prière est en prière : rester en invocation avant le Maghrib, à la mosquée ou chez soi, en fait partie.') }
            ]
        },
        {
            id: 'seize', icon: 'front_hand', title: t('How to seize it', 'كيف تغتنمها', 'Comment la saisir'),
            blocks: [
                { steps: [
                    { title: t('Before Maghrib, free your time', 'قبل المغرب فرّغ وقتك', 'Avant le Maghrib, libérez-vous'), text: t('Put down the phone and the work for the last hour of the afternoon.', 'ضع الهاتف والعمل جانبًا في الساعة الأخيرة من العصر.', 'Posez le téléphone et le travail pendant la dernière heure de l’après-midi.') },
                    { title: t('With wudu, facing the qibla', 'على وضوء مستقبل القبلة', 'Avec les ablutions, face à la qibla'), text: t('Sit as one waiting for the prayer.', 'اجلس جلسة منتظر الصلاة.', 'Asseyez-vous comme celui qui attend la prière.') },
                    { title: t('Praise, then salawat, then ask', 'الثناء ثم الصلاة على النبي ﷺ ثم السؤال', 'Louange, salutations, puis demande'), text: t('Begin with praise of Allah and the salawat, then ask for the good of this world and the next, for yourself, your parents, your family and the Ummah.', 'ابدأ بحمد الله والصلاة على النبي ﷺ، ثم سل خير الدنيا والآخرة لنفسك ولوالديك وأهلك والأمة.', 'Commencez par la louange d’Allah et les salutations, puis demandez le bien de ce monde et de l’autre, pour vous, vos parents, votre famille et la Oumma.') },
                    { title: t('Keep a list', 'اكتب حاجاتك', 'Gardez une liste'), text: t('Write your needs during the week and bring them on Friday, so nothing is forgotten in that short hour.', 'اكتب حاجاتك خلال الأسبوع وادعُ بها يوم الجمعة، فلا تنسَ شيئًا في تلك الساعة القصيرة.', 'Notez vos besoins pendant la semaine et apportez-les le vendredi, pour ne rien oublier dans cette heure brève.') }
                ] }
            ]
        },
        {
            id: 'salawat', icon: 'favorite', title: t('Abundant salawat on Friday', 'الإكثار من الصلاة على النبي ﷺ', 'Multiplier les salutations le vendredi'),
            blocks: [
                { verse: [33, 56, 56] },
                H('“Among the best of your days is Friday… so send abundant salawat on me in it, for your salawat are presented to me.”',
                    '«إِنَّ مِنْ أَفْضَلِ أَيَّامِكُمْ يَوْمَ الْجُمُعَةِ… فَأَكْثِرُوا عَلَيَّ مِنَ الصَّلَاةِ فِيهِ، فَإِنَّ صَلَاتَكُمْ مَعْرُوضَةٌ عَلَيَّ».',
                    '« Parmi les meilleurs de vos jours, il y a le vendredi… multipliez-y donc les salutations sur moi, car vos salutations me sont présentées. »',
                    t('Abu Dawud 1047 (Aws ibn Aws)', 'أبو داود ١٠٤٧ (أوس بن أوس)', 'Abou Daoud 1047 (Aws ibn Aws)')),
                { check: { id: 'saa.friday', items: [
                    { text: t('I made duʿa between the two sermons', 'دعوت بين الخطبتين', 'J’ai invoqué entre les deux sermons'), tag: 'sunnah' },
                    { text: t('I sat in duʿa in the last hour before Maghrib', 'جلست للدعاء في آخر ساعة قبل المغرب', 'Je me suis assis en invocation la dernière heure avant le Maghrib'), tag: 'sunnah' },
                    { text: t('I sent abundant salawat on the Prophet ﷺ', 'أكثرت من الصلاة على النبي ﷺ', 'J’ai multiplié les salutations sur le Prophète ﷺ'), tag: 'sunnah' },
                    { text: t('I read Surah al-Kahf', 'قرأت سورة الكهف', 'J’ai lu la sourate al-Kahf'), tag: 'sunnah' }
                ] } },
                { links: [
                    { href: '/salli-ala-an-nabi/', icon: 'favorite', label: t('Salli ʿala an-Nabi ﷺ', 'صلِّ على النبي ﷺ', 'Salli ʿala an-Nabi ﷺ') },
                    { href: '/salat-al-jumua/', icon: 'mosque', label: t('The Friday prayer', 'صلاة الجمعة', 'La prière du vendredi') },
                    { href: '/surat-al-kahf/', icon: 'auto_stories', label: t('Surah al-Kahf', 'سورة الكهف', 'Sourate al-Kahf') },
                    { href: '/adab-ad-dua/', icon: 'front_hand', label: t('Etiquette of duʿa', 'آداب الدعاء', 'Les règles de l’invocation') }
                ] }
            ]
        }
    ]
};

makeGuideApp('saa', DOC, { ar: 'ساعة الإجابة يوم الجمعة', en: 'The hour of answer on Friday', fr: 'L’heure de l’exaucement le vendredi' }, { saveProgress });
