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

export const projects = [
  {
    id: "english-learning-timeline",
    folderName: "01 - English Learning Timeline",
    title: "English Learning Timeline 1",
    category: "Learning Journey",
    categoryId: "learning-journey",
    description: "A semester-long learning journey exploring English language skills for Information Technology students.",
    overview: "A semester-long learning journey exploring English language skills for Information Technology students.",
    materials: notAdded,
    outcomes: notAdded,
    sessions: learningSessions,
  },
];
