import type { Language } from "@/contexts/LanguageContext";

const id = {
  title: "BANK SOAL – BILANGAN RASIONAL",
  subtitle:
    "Soal dari seluruh subtopik Tugas-Latihan Mandiri Bilangan Rasional",
  sourceNote: "Seluruh soal diambil langsung dari Tugas-Latihan Mandiri.",
  instruction: "Kerjakan soal-soal berikut lengkap dengan caranya.",
};

type Translation = typeof id;

const en: Translation = {
  title: "QUESTION BANK – RATIONAL NUMBERS",
  subtitle: "Questions from all Rational Numbers Independent Practice topics",
  sourceNote: "All questions are taken directly from Independent Practice.",
  instruction: "Solve the following questions and show your work.",
};

const msMY: Translation = {
  title: "BANK SOAL – NOMBOR NISBAH",
  subtitle: "Soalan daripada semua subtopik Latihan Kendiri Nombor Nisbah",
  sourceNote: "Semua soalan diambil terus daripada Latihan Kendiri.",
  instruction: "Selesaikan soalan berikut dengan menunjukkan langkah kerja.",
};

const ja: Translation = {
  title: "問題集 – 有理数",
  subtitle: "有理数の自主練習に含まれるすべての小単元の問題",
  sourceNote: "すべての問題は自主練習から直接掲載しています。",
  instruction: "次の問題を解き、解き方も示してください。",
};

const zhCN: Translation = {
  title: "题库 – 有理数",
  subtitle: "有理数自主练习各个小主题的题目",
  sourceNote: "所有题目均直接选自自主练习。",
  instruction: "请解答以下题目，并写出解题过程。",
};

const ru: Translation = {
  title: "БАНК ЗАДАЧ — РАЦИОНАЛЬНЫЕ ЧИСЛА",
  subtitle:
    "Задачи по всем подразделам самостоятельной практики по рациональным числам",
  sourceNote: "Все задачи взяты непосредственно из самостоятельной практики.",
  instruction: "Решите следующие задачи, показав ход решения.",
};

export const BILANGAN_RASIONAL_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
