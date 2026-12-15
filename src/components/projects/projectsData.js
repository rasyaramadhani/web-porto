export const projectCategories = [
  { id: "home", label: "Home", icon: "home" },
  { id: "all", label: "All Projects", icon: "home" },
  { id: "learning-journey", label: "Learning Journey", icon: "book" },
  { id: "web-development", label: "Web Development", icon: "code" },
  { id: "other-projects", label: "Other Projects", icon: "folder" },
];

export const sessionCategories = [
  "Semua",
  "Pengantar",
  "Grammar",
  "Reading",
  "Ujian",
  "Vocabulary",
  "Speaking & Writing",
  "Portofolio",
];

const notAdded = "Materi belum ditambahkan.";

const learningSessionTitles = [
  "Kontrak Perkuliahan dan RPS",
  "Grammar and Sentence Structure",
  "Past Tenses dan Passive Voice",
  "Present Tenses dan Passive Voice",
  "Future Tenses dan Passive Voice",
  "Reading Comprehension: Teks TI",
  "Reading Comprehension: Teks TI (Lanjutan)",
  "UTS (Ujian Tengah Semester)",
  "Technical Vocabulary (1)",
  "Technical Vocabulary (2)",
  "Technical Vocabulary (3)",
  "Speaking dan Writing (1)",
  "Speaking dan Writing (2)",
  "Speaking dan Writing (3)",
  "Demo / Portofolio Akhir (Individu)",
  "UAS (Ujian Akhir Semester)",
];

const categoriesBySession = [
  "Pengantar",
  "Grammar",
  "Grammar",
  "Grammar",
  "Grammar",
  "Reading",
  "Reading",
  "Ujian",
  "Vocabulary",
  "Vocabulary",
  "Vocabulary",
  "Speaking & Writing",
  "Speaking & Writing",
  "Speaking & Writing",
  "Portofolio",
  "Ujian",
];

export const learningSessions = learningSessionTitles.map((title, index) => ({
  id: `session-${index + 1}`,
  number: index + 1,
  title,
  category: categoriesBySession[index],
  summary: notAdded,
  objectives: notAdded,
  notes: notAdded,
}));

const sessionContent = {
  1: {
    summary: "Refleksi ini merangkum fondasi bahasa—grammar, kosakata, dan struktur kalimat—serta membaca dan komunikasi sebagai keterampilan yang terhubung dengan Information Technology. Bahasa Inggris digunakan untuk belajar, membangun, menjelaskan, dan memelihara teknologi.",
    objectives: ["Menjelaskan hubungan grammar, kosakata, dan struktur kalimat dengan ketepatan makna.", "Mengidentifikasi gagasan utama, detail, makna tersirat, dan keandalan informasi.", "Menghubungkan bahasa Inggris dengan dokumentasi teknis, troubleshooting, dan cybersecurity."],
    notes: "Saya memahami bahwa tujuan saya bukan sekadar menghafal aturan bahasa Inggris, melainkan menggunakannya dengan tujuan. Dalam bidang TI, bahasa Inggris merupakan bagian dari kompetensi teknis karena membantu saya memahami antarmuka, manual, pesan kesalahan, tutorial, dan sumber daring; menjelaskan masalah, menulis laporan, berdiskusi, serta terus mempelajari teknologi yang berubah."
  },
  2: {
    summary: "Grammar memberi aturan penggunaan kata, sedangkan struktur kalimat menjelaskan susunan kata dan frasa. Materi mencakup parts of speech, subject dan predicate, subject-verb agreement, word order, articles, serta ragam formal dan informal.",
    objectives: ["Mengidentifikasi noun, pronoun, verb, adjective, adverb, preposition, dan conjunction.", "Menyusun kalimat yang memiliki subject dan predicate dengan urutan kata yang jelas.", "Menerapkan subject-verb agreement, articles, dan tone yang sesuai konteks."],
    notes: "Saya belajar bahwa grammar yang benar tidak berarti harus memakai kata-kata rumit; yang penting pesan jelas dan mudah dipahami. Contohnya, “She studies English every day” memakai verb yang sesuai dengan subject tunggal. Saya akan memeriksa agreement, urutan kata, articles, dan tone sebelum mengumpulkan tulisan."
  },
  3: {
    summary: "Tenses menunjukkan waktu suatu tindakan dan apakah tindakan itu rutin, sedang berlangsung, telah selesai, atau berlanjut. Bentuk past mencakup simple past, past continuous, past perfect, dan past perfect continuous. Active voice menempatkan pelaku sebagai subject; passive voice menempatkan penerima tindakan sebagai subject.",
    objectives: ["Membedakan empat bentuk past tense berdasarkan waktu, urutan, dan durasi tindakan.", "Menggunakan time expressions dan urutan peristiwa sebagai petunjuk pemilihan tense.", "Membedakan active dan passive voice serta membentuk passive dengan be + V3."],
    notes: "Saya memahami bahwa simple past menyatakan tindakan lampau yang selesai, past continuous tindakan yang sedang berlangsung, past perfect tindakan yang selesai sebelum tindakan lampau lain, dan past perfect continuous menekankan durasinya. Contohnya, “I had finished my homework before dinner.” Dalam passive voice, saya harus memilih bentuk be yang sesuai tense dan memakai past participle (V3); bentuk be dapat berubah, misalnya “was sent” atau “will be launched.”"
  },
  4: {
    summary: "Present tense mencakup simple present untuk kebiasaan dan fakta, present continuous untuk tindakan sekarang atau situasi sementara, present perfect untuk pengalaman/hasil yang terhubung dengan masa kini, serta present perfect continuous untuk aktivitas berdurasi yang masih relevan.",
    objectives: ["Memilih empat bentuk present tense sesuai makna dan hubungan waktunya.", "Membentuk present continuous dengan am/is/are + V-ing.", "Membentuk present perfect dengan have/has + V3 dan present perfect continuous dengan have/has + been + V-ing."],
    notes: "Saya belajar membedakan apakah saya sedang menjelaskan rutinitas, tindakan yang berlangsung, hasil, atau durasi. Contohnya: “She studies English every day,” “They are studying now,” “I have finished my homework,” dan “I have been studying for two hours.”"
  },
  5: {
    summary: "Future forms menyampaikan keputusan, rencana, prediksi, tindakan yang sedang berlangsung, dan batas waktu. Materi juga menjelaskan passive voice: subject menerima tindakan, dengan pola Subject + be + V3 (+ by agent); present continuous dapat menyatakan pengaturan tetap dan simple present dapat menyatakan jadwal.",
    objectives: ["Memilih will, be going to, future continuous, future perfect, atau future perfect continuous sesuai maksud.", "Membedakan keputusan spontan/prediksi, rencana sebelumnya, dan prediksi berbasis bukti.", "Menggunakan passive voice ketika hasil/penerima lebih penting atau pelaku tidak diketahui/tidak penting."],
    notes: "Saya memahami bahwa “will” dapat dipakai untuk keputusan spontan, janji, atau prediksi; “be going to” untuk rencana sebelumnya atau prediksi berdasar bukti. Future continuous memakai will be + V-ing, future perfect memakai will have + V3, dan future perfect continuous memakai will have been + V-ing. Saya juga perlu menjaga tense pada bentuk be dan memakai V3 dalam passive, misalnya “My car was fixed by the mechanic.”"
  },
  6: {
    summary: "Reading comprehension adalah memahami, menafsirkan, dan menganalisis tulisan. Tingkat pemahamannya meliputi literal (informasi tersurat), inferential (makna tersirat), critical (logika, tujuan, bukti, dan bias), serta evaluative (keandalan dan kegunaan informasi).",
    objectives: ["Menemukan fakta dan detail yang dinyatakan langsung.", "Menafsirkan makna tersirat dengan petunjuk dan konteks.", "Menganalisis logika, tujuan, bukti, kemungkinan bias, serta keandalan informasi."],
    notes: "Saya belajar bahwa membaca bukan sekadar mengenali kata. Saya perlu menemukan gagasan utama, mencari detail, menafsirkan konteks, dan menarik kesimpulan logis, lalu menilai apakah informasi atau solusi dapat dipercaya dan berguna."
  },
  7: {
    summary: "Kemampuan membaca membantu pekerjaan TI: memahami dokumentasi teknis, referensi API, langkah instalasi dan kebutuhan sistem; mengikuti tutorial pemrograman; mengoperasikan perangkat; serta menafsirkan peringatan dan rekomendasi keamanan. Critical reading juga menjadi lapisan perlindungan manusia terhadap social engineering dan kejahatan siber.",
    objectives: ["Menggunakan strategi membaca untuk dokumentasi, tutorial, manual, dan artikel cybersecurity.", "Menemukan istilah dan detail penting serta memeriksa pemahaman terhadap prosedur.", "Memahami syntax, langkah algoritma, konfigurasi sistem, dan informasi ancaman dari teks.", "Mengenali pesan manipulatif, urgensi palsu, file APK tidak tepercaya, dan permintaan data yang perlu diverifikasi."],
    notes: "Strategi membaca yang akan saya gunakan adalah meninjau heading terlebih dahulu, mengenali istilah yang belum saya pahami, menemukan detail penting, lalu memverifikasi pemahaman saya. Untuk pesan mencurigakan saya akan pause, read, verify: memeriksa pengirim, tindakan yang diminta, dan alasan urgensi; verifikasi lewat kanal resmi yang saya akses sendiri, bukan tautan pesan. Saya tidak akan membagikan OTP, memasang APK tidak tepercaya, atau mengirim data pribadi sebelum verifikasi. Materi menyebut UU ITE dan UU Perlindungan Data Pribadi No. 27/2022 terkait informasi elektronik menyesatkan, akses tanpa izin, dan perlindungan data."
  },
  9: {
    summary: "Kosakata teknis TI memiliki makna khusus dan membantu memahami dokumentasi, menjelaskan masalah, menulis laporan, serta berkomunikasi secara akurat. Contohnya hardware, software, processor, network, dan router; beberapa kata sehari-hari seperti mouse, window, bug, dan cloud memiliki makna khusus dalam konteks TI.",
    objectives: ["Menjelaskan istilah dasar hardware, software, processor, network, dan router.", "Membedakan makna umum dan makna teknis kata menurut konteks.", "Mengenali fungsi installation guides, troubleshooting guides, dan user manuals."],
    notes: "Saya memahami bahwa mouse dalam TI adalah perangkat input, window adalah area layar aplikasi, bug adalah kesalahan program, dan cloud merujuk pada server serta layanan berbasis internet. Saya perlu memahami istilah dalam konteks teknisnya, bukan hanya mengandalkan makna sehari-hari."
  },
  10: {
    summary: "Kosakata TI meliputi istilah teknis murni, kata umum yang digunakan kembali, dan istilah lintas bidang. Istilah dapat terbentuk melalui affixation, compounding, abbreviation, blending, clipping, conversion, metaphor, dan borrowing.",
    objectives: ["Mengelompokkan istilah seperti algorithm, mouse, function, process, dan system menurut jenisnya.", "Mengenali beragam proses pembentukan istilah teknis.", "Memahami kepanjangan singkatan umum seperti IT, CPU, RAM, HTTP, dan SQL."],
    notes: "Saya belajar bahwa kata TI dapat berasal dari beberapa jenis dan proses pembentukan. Contoh singkatan yang perlu saya kenali adalah IT (Information Technology), CPU (Central Processing Unit), dan RAM (Random Access Memory), selain HTTP dan SQL."
  },
  11: {
    summary: "Penggunaan kosakata TI juga mencakup collocations, yaitu pasangan kata yang lazim digunakan bersama. Contohnya write code, run a program, install software, back up data, connect to a server, dan fix a bug.",
    objectives: ["Mengenali collocations yang umum dalam konteks TI.", "Mempelajari istilah beserta arti, pelafalan, konteks, dan contoh kalimatnya.", "Menggunakan pasangan kata secara wajar untuk menjelaskan kegiatan TI."],
    notes: "Saya akan mempelajari setiap istilah bersama arti, pelafalan, konteks, dan contoh kalimat. Saya juga akan mengingat pasangan kata yang umum, misalnya “install software” dan “back up data”, agar komunikasi saya lebih alami dan tepat."
  },
  12: {
    summary: "Writing menyampaikan gagasan melalui bahasa tertulis yang terstruktur. Tulisan yang baik memadukan grammar, vocabulary, mechanics, coherence, dan cohesion. Paragraf umumnya terdiri atas topic sentence, supporting sentences, dan concluding sentence.",
    objectives: ["Menyusun paragraf dengan gagasan utama, dukungan, dan kesimpulan.", "Menerapkan grammar, kosakata, ejaan, tanda baca, kapitalisasi, coherence, dan cohesion.", "Mengikuti proses pre-writing, outlining, drafting, revising, editing, dan publishing."],
    notes: "Saya dapat menerapkan proses menulis ini pada tugas, laporan teknis, dokumentasi, email, deskripsi proyek, dan README. Saya memahami bahwa tulisan yang baik harus akurat, teratur, koheren, dan sesuai audiens."
  },
  13: {
    summary: "Speaking menyampaikan gagasan, opini, perasaan, dan informasi secara lisan. Komunikasi efektif mempertimbangkan pesan, saluran, audiens, dan umpan balik; pesan perlu jelas, relevan, akurat, kredibel, logis, dan etis. Materi juga membahas ethos, pathos, logos serta struktur pidato.",
    objectives: ["Menyesuaikan penjelasan dengan latar belakang, pengetahuan, minat, dan kebutuhan audiens tanpa mengubah fakta.", "Membedakan ethos, pathos, dan logos sebagai cara mendukung komunikasi.", "Menyusun pidato dengan hook dan tujuan, argumen dan bukti, lalu rangkuman dan ajakan yang realistis."],
    notes: "Saya belajar menyiapkan gagasan berdasarkan audiens dan tujuan yang jelas. Ethos membangun kepercayaan, pathos membangun hubungan manusiawi yang relevan, dan logos mendukung gagasan dengan fakta serta penalaran."
  },
  14: {
    summary: "Public speaking yang kuat menggabungkan persiapan, penyampaian verbal dan nonverbal, interaksi, serta persuasi yang bertanggung jawab. Materi juga membahas latihan pronunciation melalui podcast bahasa Inggris: memperhatikan bunyi, word stress, rhythm, dan intonation, lalu mengulang dan meniru frasa.",
    objectives: ["Menggunakan vocabulary, pronunciation, pace, volume, intonation, emphasis, dan pauses yang sesuai.", "Mempraktikkan kontak mata alami, postur seimbang, gestur, dan ekspresi yang mendukung pesan.", "Menerapkan urutan Attention, Need, Satisfaction, Visualization, Action serta mengevaluasi presentasi.", "Melatih pronunciation dengan mendengarkan bunyi, stress, rhythm, dan intonation, kemudian mengulang frasa."],
    notes: "Saya memahami bahwa persuasi harus didukung bukti dan etika, tetapi tidak menjamin semua orang akan setuju. Saya perlu berlatih, mengelola kegugupan, menjawab pertanyaan, dan mengevaluasi hal yang berhasil setelah presentasi. Untuk latihan pronunciation saya dapat memilih podcast sesuai kemampuan, menjeda audio, mengulang frasa, membandingkan pelafalan, mencatat kosakata baru beserta arti dan pelafalannya, lalu memakainya dalam kalimat. Materi menyebut BBC Learning English, VOA Learning English, Easy English, dan Luke's English Podcast."
  },
  15: {
    summary: "Refleksi akhir menghubungkan keterampilan bahasa Inggris dengan studi dan pekerjaan TI mendatang. Takeaway saya: bahasa Inggris bukan hanya mata pelajaran kelas, tetapi alat untuk memahami teknologi, melindungi informasi, berbagi gagasan, dan terus belajar.",
    objectives: ["Merangkum kemampuan yang telah berkembang dalam grammar, tenses, sentence patterns, voice, reading, kosakata TI, dan writing.", "Mengidentifikasi kemampuan yang masih ingin ditingkatkan.", "Menetapkan langkah latihan berkelanjutan dan menerapkan bahasa Inggris pada tugas TI nyata."],
    notes: "Saya dapat menjelaskan grammar dan tenses dasar, mengenali pola kalimat, memahami bagaimana voice mengubah fokus, membaca teks teknis dengan lebih strategis, memakai kosakata TI sesuai konteks, dan menyusun penjelasan tertulis. Saya ingin meningkatkan kepercayaan diri dalam pronunciation, spontaneous speaking, presentasi publik, dan tulisan teknis yang lebih panjang. Langkah saya adalah berlatih bahasa Inggris setiap hari, membaca satu artikel atau manual TI singkat, menjaga glossary pribadi, mendengarkan dan mengulang klip podcast, serta menulis dan menyampaikan penjelasan singkat. Kemajuan saya datang dari latihan konsisten, refleksi, dan penerapan pada tugas TI nyata."
  }
};

learningSessions.forEach((session) => {
  if (sessionContent[session.number]) Object.assign(session, sessionContent[session.number]);
});

export const projects = [
  {
    id: "english-learning-timeline",
    folderName: "01 - English Learning Timeline",
    title: "English Learning Timeline 1",
    category: "Learning Journey",
    categoryId: "learning-journey",
    description: "A semester-long learning journey exploring English language skills for Information Technology students.",
    overview: "A semester-long learning journey exploring English language skills for Information Technology students.",
    materials: "Portofolio merangkum grammar, kosakata, struktur kalimat, pemahaman bacaan, komunikasi, dan penerapan bahasa Inggris dalam TI. Takeaway utama saya: bahasa Inggris bukan hanya mata pelajaran kelas, tetapi alat untuk memahami teknologi, melindungi informasi, berbagi gagasan, dan terus belajar.",
    outcomes: "Saya dapat menjelaskan grammar dan tenses dasar, mengenali pola kalimat, memahami perubahan fokus pada voice, membaca teks teknis secara strategis, menggunakan kosakata TI dalam konteks, dan mengatur penjelasan tertulis. Saya ingin meningkatkan kepercayaan diri dalam pronunciation, spontaneous speaking, presentasi publik, dan tulisan teknis yang lebih panjang. Langkah saya: berlatih bahasa Inggris setiap hari, membaca satu artikel/manual TI singkat, menjaga glossary pribadi, mendengarkan dan mengulang klip podcast, serta menulis dan menyampaikan penjelasan singkat. Kemajuan saya bergantung pada latihan konsisten, refleksi, dan penerapan bahasa Inggris pada tugas TI nyata.",
    sessions: learningSessions,
  },
];
