import { makeGuideApp, t } from '../lib/guide.js';
import { saveProgress } from '../lib/store.js';

// Waswas: intrusive thoughts about faith, doubts in purification and prayer, and the cure the Sunnah gives:
// seek refuge, stop, and do not follow it. Hadith numbers checked in /api/hadith.
const H = (en, ar, fr, ref) => ({ hadith: { text: t(en, ar, fr), ref } });

const DOC = {
    lead: t('Whispers about faith, doubts about your wudu, repeating the prayer again and again: you are not alone, and you are not to blame for what you hate. The cure is to stop following them.',
        'وساوس في العقيدة، وشكّ في الوضوء، وتكرار الصلاة مرة بعد مرة: لست وحدك، ولا تؤاخذ بما تكرهه. والعلاج أن تكفّ عن الاسترسال معها.',
        'Des murmures sur la foi, des doutes sur tes ablutions, la prière recommencée encore et encore : tu n’es pas seul, et tu n’es pas blâmé pour ce que tu détestes. Le remède est de cesser de les suivre.'),
    sections: [
        {
            id: 'faith', icon: 'psychology', title: t('Whispers about faith', 'وساوس العقيدة', 'Les murmures sur la foi'),
            blocks: [
                H('Some Companions came and said: “We find in ourselves things that any of us would find too terrible to speak of.” He said: “Do you really find that?” They said yes. He said: “That is clear faith.”',
                    'جاء ناس من الصحابة فقالوا: إنا نجد في أنفسنا ما يتعاظم أحدنا أن يتكلم به. قال: «وَقَدْ وَجَدْتُمُوهُ؟» قالوا: نعم. قال: «ذَاكَ صَرِيحُ الْإِيمَانِ».',
                    'Des Compagnons vinrent dire : « Nous trouvons en nous des choses que chacun de nous trouve trop graves pour en parler. » Il dit : « Vous trouvez vraiment cela ? » Ils dirent oui. Il dit : « C’est la foi pure. »',
                    t('Muslim 132', 'مسلم ١٣٢', 'Mouslim 132')),
                H('“Shaytan comes to one of you and says: Who created this? Who created that? until he says: Who created your Lord? When he reaches that, let him seek refuge in Allah and stop.”',
                    '«يَأْتِي الشَّيْطَانُ أَحَدَكُمْ فَيَقُولُ: مَنْ خَلَقَ كَذَا؟ مَنْ خَلَقَ كَذَا؟ حَتَّى يَقُولَ: مَنْ خَلَقَ رَبَّكَ؟ فَإِذَا بَلَغَهُ فَلْيَسْتَعِذْ بِاللَّهِ وَلْيَنْتَهِ».',
                    '« Satan vient à l’un de vous et dit : Qui a créé ceci ? Qui a créé cela ? jusqu’à dire : Qui a créé ton Seigneur ? Quand il en arrive là, qu’il cherche refuge en Allah et s’arrête. »',
                    t('Bukhari 3276', 'البخاري ٣٢٧٦', 'Boukhari 3276')),
                { p: t('“Allah has forgiven my Ummah what their souls whisper to them, as long as they do not act on it or speak of it” (Bukhari 5269). And a man who said he would rather fall from the sky than speak his thoughts was told: «الْحَمْدُ لِلَّهِ الَّذِي رَدَّ كَيْدَهُ إِلَى الْوَسْوَسَةِ», “Praise be to Allah who reduced his plot to whispering” (Abu Dawud 5112, graded sahih).', '«إِنَّ اللَّهَ تَجَاوَزَ عَنْ أُمَّتِي مَا حَدَّثَتْ بِهِ أَنْفُسَهَا مَا لَمْ تَعْمَلْ أَوْ تَتَكَلَّمْ» (البخاري ٥٢٦٩). وقال لرجل ذكر أنه يحبّ أن يخرّ من السماء على أن يتكلم بما يجد: «الْحَمْدُ لِلَّهِ الَّذِي رَدَّ كَيْدَهُ إِلَى الْوَسْوَسَةِ» (أبو داود ٥١١٢، وصححه).', '« Allah a pardonné à ma Oumma ce que leurs âmes leur murmurent, tant qu’ils n’agissent ni n’en parlent » (Boukhari 5269). Et à un homme qui préférait tomber du ciel que dire ses pensées, il fut répondu : «الْحَمْدُ لِلَّهِ الَّذِي رَدَّ كَيْدَهُ إِلَى الْوَسْوَسَةِ», « Louange à Allah qui a réduit sa ruse au murmure » (Abou Daoud 5112, jugé authentique).') }
            ]
        },
        {
            id: 'purity', icon: 'water_drop', title: t('Doubts in wudu and the prayer', 'الشك في الوضوء والصلاة', 'Les doutes dans les ablutions et la prière'),
            blocks: [
                H('A man who imagined that something happened to him in prayer was told: “Let him not leave until he hears a sound or finds a smell.”',
                    'شُكي إليه ﷺ الرجل يُخيَّل إليه أنه يجد الشيء في الصلاة، فقال: «لَا يَنْصَرِفْ حَتَّى يَسْمَعَ صَوْتًا أَوْ يَجِدَ رِيحًا».',
                    'On se plaignit à lui ﷺ de l’homme qui s’imagine sentir quelque chose en prière ; il dit : « Qu’il ne parte pas avant d’entendre un son ou de sentir une odeur. »',
                    t('Bukhari 137', 'البخاري ١٣٧', 'Boukhari 137')),
                { list: [
                    t('Certainty is not removed by doubt: you were in wudu, so you are still in wudu.', 'اليقين لا يزول بالشك: كنت على وضوء فأنت على وضوء.', 'La certitude n’est pas levée par le doute : tu étais en état d’ablution, tu l’es encore.'),
                    t('Whoever has much waswas ignores his doubts altogether, in wudu and prayer.', 'ومن كثرت وساوسه لا يلتفت إلى الشك أصلًا، في الوضوء ولا في الصلاة.', 'Celui qui a beaucoup de waswas ignore entièrement ses doutes, dans les ablutions comme dans la prière.'),
                    t('Do not repeat a wash or a prayer because of a doubt: one wash each time, and move on.', 'لا تُعد غسلًا ولا صلاة بسبب شك: غسلة واحدة وامضِ.', 'Ne recommence ni un lavage ni une prière à cause d’un doute : un lavage, et continue.'),
                    t('Use little water: waste in wudu feeds the waswas.', 'اقتصد في الماء: فالإسراف في الوضوء يغذّي الوسواس.', 'Utilise peu d’eau : le gaspillage dans les ablutions nourrit le waswas.')
                ] },
                { links: [{ href: '/sujud-as-sahw/', icon: 'replay', label: t('The prostration of forgetfulness', 'سجود السهو', 'La prosternation de l’oubli') }] }
            ]
        },
        {
            id: 'prayer', icon: 'self_improvement', title: t('Khanzab, in the prayer', 'خِنزب في الصلاة', 'Khinzab, dans la prière'),
            blocks: [
                H('ʿUthman ibn Abi al-ʿAs said: “Shaytan comes between me and my prayer and my recitation, confusing me.” He said: “That is a devil called Khinzab. When you feel him, seek refuge in Allah from him and spit lightly to your left three times.” He did so, and Allah took it away from him.',
                    'قال عثمان بن أبي العاص: يا رسول الله، إن الشيطان قد حال بيني وبين صلاتي وقراءتي يلبسها عليّ. فقال: «ذَاكَ شَيْطَانٌ يُقَالُ لَهُ خِنْزَبٌ، فَإِذَا أَحْسَسْتَهُ فَتَعَوَّذْ بِاللَّهِ مِنْهُ، وَاتْفِلْ عَلَى يَسَارِكَ ثَلَاثًا»، ففعل فأذهبه الله عنه.',
                    'ʿOthman ibn Abi al-ʿAs dit : « Satan s’interpose entre moi et ma prière et ma récitation, et me les embrouille. » Il dit : « C’est un démon appelé Khinzab. Quand tu le sens, cherche refuge en Allah contre lui et crache légèrement à ta gauche trois fois. » Il le fit, et Allah l’en délivra.',
                    t('Muslim 2203', 'مسلم ٢٢٠٣', 'Mouslim 2203'))
            ]
        },
        {
            id: 'cure', icon: 'healing', title: t('The cure, in four words', 'العلاج في أربع', 'Le remède, en quatre mots'),
            blocks: [
                { steps: [
                    { title: t('Seek refuge', 'استعذ', 'Cherche refuge'), text: t('«أعوذ بالله من الشيطان الرجيم», and al-Falaq and al-Nas.', '«أعوذ بالله من الشيطان الرجيم»، والمعوّذتان.', '«أعوذ بالله من الشيطان الرجيم», et al-Falaq et an-Nas.') },
                    { title: t('Stop', 'انتهِ', 'Arrête'), text: t('Do not argue with the thought or search for an answer to it: cut it off.', 'لا تحاور الخاطر ولا تبحث له عن جواب: اقطعه.', 'Ne discute pas avec la pensée et ne lui cherche pas de réponse : coupe-la.') },
                    { title: t('Ignore', 'لا تلتفت', 'Ignore'), text: t('Act against it: do not repeat, do not check again.', 'خالفه: لا تُعد، ولا تتحقّق مرة أخرى.', 'Agis à l’inverse : ne recommence pas, ne vérifie pas encore.') },
                    { title: t('Seek help', 'استعن', 'Demande de l’aide'), text: t('If it takes over your days, talk to a scholar you trust and to a doctor: OCD is treatable, and treating it is part of the Sunnah of seeking a cure.', 'إن غلب على أيامك فاستشر عالمًا تثق به وطبيبًا: فالوسواس القهري يُعالج، والتداوي من السنة.', 'S’il envahit tes journées, parles-en à un savant de confiance et à un médecin : le TOC se soigne, et se soigner fait partie de la Sunna.') }
                ] },
                { verse: [114, 1, 6] }
            ]
        }
    ]
};

makeGuideApp('waswas', DOC, { ar: 'الوسواس', en: 'Waswas and doubts', fr: 'Le waswas et les doutes' }, { saveProgress });
