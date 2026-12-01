import type { Language } from "@/contexts/LanguageContext";

const id = {
  title: "BANK SOAL – PERSAMAAN DAN PERTIDAKSAMAAN LINEAR SATU VARIABEL",
  subtitle: "Soal dari seluruh subtopik Tugas-Latihan Mandiri PLSV dan PtLSV",
  sourceNote: "Seluruh soal diambil langsung dari Tugas-Latihan Mandiri.",
  instruction: "Kerjakan soal-soal berikut lengkap dengan caranya.",
  sections: {
    openClosed: "KALIMAT TERBUKA DAN TERTUTUP",
    linearEquationConcept: "PENGERTIAN PERSAMAAN LINEAR SATU VARIABEL",
    linearEquationSolution: "PENYELESAIAN PERSAMAAN LINEAR SATU VARIABEL",
    linearEquationModel: "MODEL MATEMATIKA DAN PENERAPAN PERSAMAAN",
    linearInequalityConcept: "PENGERTIAN PERTIDAKSAMAAN LINEAR SATU VARIABEL",
    linearInequalitySolution:
      "PENYELESAIAN PERTIDAKSAMAAN LINEAR SATU VARIABEL",
    linearInequalityModel: "MODEL MATEMATIKA DAN PENERAPAN PERTIDAKSAMAAN",
  },
};

type Translation = typeof id;

const en: Translation = {
  title: "QUESTION BANK – LINEAR EQUATIONS AND INEQUALITIES IN ONE VARIABLE",
  subtitle: "Questions from all Independent Practice PLSV and PtLSV subtopics",
  sourceNote: "All questions are taken directly from Independent Practice.",
  instruction: "Solve the following questions and show your work.",
  sections: {
    openClosed: "OPEN AND CLOSED SENTENCES",
    linearEquationConcept: "CONCEPT OF LINEAR EQUATIONS IN ONE VARIABLE",
    linearEquationSolution: "SOLVING LINEAR EQUATIONS IN ONE VARIABLE",
    linearEquationModel: "MATHEMATICAL MODELS AND APPLICATIONS OF EQUATIONS",
    linearInequalityConcept: "CONCEPT OF LINEAR INEQUALITIES IN ONE VARIABLE",
    linearInequalitySolution: "SOLVING LINEAR INEQUALITIES IN ONE VARIABLE",
    linearInequalityModel:
      "MATHEMATICAL MODELS AND APPLICATIONS OF INEQUALITIES",
  },
};

const msMY: Translation = {
  title: "BANK SOALAN – PERSAMAAN DAN PERTIDAKSAMAAN LINEAR SATU PEMBOLEH UBAH",
  subtitle: "Soalan daripada semua subtajuk Latihan Kendiri PLSV dan PtLSV",
  sourceNote: "Semua soalan diambil terus daripada Latihan Kendiri.",
  instruction: "Selesaikan soalan berikut dengan menunjukkan langkah kerja.",
  sections: {
    openClosed: "AYAT TERBUKA DAN TERTUTUP",
    linearEquationConcept: "PENGERTIAN PERSAMAAN LINEAR SATU PEMBOLEH UBAH",
    linearEquationSolution: "PENYELESAIAN PERSAMAAN LINEAR SATU PEMBOLEH UBAH",
    linearEquationModel: "MODEL MATEMATIK DAN PENERAPAN PERSAMAAN",
    linearInequalityConcept:
      "PENGERTIAN PERTIDAKSAMAAN LINEAR SATU PEMBOLEH UBAH",
    linearInequalitySolution:
      "PENYELESAIAN PERTIDAKSAMAAN LINEAR SATU PEMBOLEH UBAH",
    linearInequalityModel: "MODEL MATEMATIK DAN PENERAPAN PERTIDAKSAMAAN",
  },
};

const ja: Translation = {
  title: "問題バンク – 一次方程式と一次不等式",
  subtitle: "自主学習課題の一次方程式・一次不等式の全小単元から出題",
  sourceNote: "すべての問題は自主学習課題から直接掲載しています。",
  instruction: "次の問題を解き、解き方も示してください。",
  sections: {
    openClosed: "開文と閉文",
    linearEquationConcept: "一元一次方程式の意味",
    linearEquationSolution: "一元一次方程式の解き方",
    linearEquationModel: "方程式の数学的モデルと活用",
    linearInequalityConcept: "一元一次不等式の意味",
    linearInequalitySolution: "一元一次不等式の解き方",
    linearInequalityModel: "不等式の数学的モデルと活用",
  },
};

const zhCN: Translation = {
  title: "题库 – 一元一次方程与一元一次不等式",
  subtitle: "涵盖自主练习中一元一次方程和不等式的所有小主题",
  sourceNote: "所有题目均直接选自自主练习。",
  instruction: "请解答以下题目，并写出解题过程。",
  sections: {
    openClosed: "开语句和闭语句",
    linearEquationConcept: "一元一次方程的概念",
    linearEquationSolution: "解一元一次方程",
    linearEquationModel: "方程的数学模型与应用",
    linearInequalityConcept: "一元一次不等式的概念",
    linearInequalitySolution: "解一元一次不等式",
    linearInequalityModel: "不等式的数学模型与应用",
  },
};

const ru: Translation = {
  title: "БАНК ЗАДАЧ — ЛИНЕЙНЫЕ УРАВНЕНИЯ И НЕРАВЕНСТВА С ОДНОЙ ПЕРЕМЕННОЙ",
  subtitle:
    "Задачи по всем подразделам самостоятельной практики по линейным уравнениям и неравенствам",
  sourceNote: "Все задачи взяты непосредственно из самостоятельной практики.",
  instruction: "Решите следующие задачи, показав ход решения.",
  sections: {
    openClosed: "ОТКРЫТЫЕ И ЗАМКНУТЫЕ ВЫСКАЗЫВАНИЯ",
    linearEquationConcept: "ПОНЯТИЕ ЛИНЕЙНОГО УРАВНЕНИЯ С ОДНОЙ ПЕРЕМЕННОЙ",
    linearEquationSolution: "РЕШЕНИЕ ЛИНЕЙНЫХ УРАВНЕНИЙ С ОДНОЙ ПЕРЕМЕННОЙ",
    linearEquationModel: "МАТЕМАТИЧЕСКИЕ МОДЕЛИ И ПРИМЕНЕНИЕ УРАВНЕНИЙ",
    linearInequalityConcept: "ПОНЯТИЕ ЛИНЕЙНОГО НЕРАВЕНСТВА С ОДНОЙ ПЕРЕМЕННОЙ",
    linearInequalitySolution: "РЕШЕНИЕ ЛИНЕЙНЫХ НЕРАВЕНСТВ С ОДНОЙ ПЕРЕМЕННОЙ",
    linearInequalityModel: "МАТЕМАТИЧЕСКИЕ МОДЕЛИ И ПРИМЕНЕНИЕ НЕРАВЕНСТВ",
  },
};

export const PLSV_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
