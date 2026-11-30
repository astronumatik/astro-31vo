import type { Language } from "@/contexts/LanguageContext";

const id = {
  header: {
    title: "Bilangan Bulat",
    heading: "BANK SOAL – BILANGAN BULAT",
    topicLabel: "Soal dari seluruh subtopik Tugas-Latihan Mandiri",
    questionLabel: "Tugas-Latihan Mandiri",
  },
  ui: {
    questionNumber: (number: number) => `Soal ${number}`,
    imageAlt: (number: number) => `Gambar soal ${number}`,
    correct: "Benar",
    incorrect: "Salah",
    checkAnswers: "Periksa Jawaban",
    allCorrect: "Semua jawaban benar!",
    needsCorrection: "Masih ada jawaban yang perlu diperbaiki.",
    statement: "Pernyataan",
    trueLabel: "Benar",
    falseLabel: "Salah",
  },
  diagrams: {
    numberLineDescription:
      "Garis bilangan dengan P di minus 4, Q di minus 2, R di 1, dan S di 3",
    temperatureGlassesDescription:
      "Ilustrasi empat gelas dengan suhu W 18°C, X minus 25°C, Y minus 4°C, dan Z 7°C",
    temperatureGlassesTitle: "Perbandingan suhu air dalam gelas",
  },
};

type Translation = typeof id;

const en: Translation = {
  header: {
    title: "Integers",
    heading: "QUESTION BANK – INTEGERS",
    topicLabel: "Questions from all Independent Practice subtopics",
    questionLabel: "Independent Practice",
  },
  ui: {
    questionNumber: (number) => `Question ${number}`,
    imageAlt: (number) => `Question ${number} image`,
    correct: "Correct",
    incorrect: "Incorrect",
    checkAnswers: "Check Answers",
    allCorrect: "All answers are correct!",
    needsCorrection: "Some answers still need to be corrected.",
    statement: "Statement",
    trueLabel: "True",
    falseLabel: "False",
  },
  diagrams: {
    numberLineDescription:
      "Number line with P at negative 4, Q at negative 2, R at 1, and S at 3",
    temperatureGlassesDescription:
      "Illustration of four glasses with temperatures W 18°C, X −25°C, Y −4°C, and Z 7°C",
    temperatureGlassesTitle: "Water temperatures in the glasses",
  },
};

const msMY: Translation = {
  header: {
    title: "Integer",
    heading: "BANK SOALAN – INTEGER",
    topicLabel: "Soalan daripada semua subtajuk Latihan Kendiri",
    questionLabel: "Latihan Kendiri",
  },
  ui: {
    questionNumber: (number) => `Soalan ${number}`,
    imageAlt: (number) => `Gambar soalan ${number}`,
    correct: "Betul",
    incorrect: "Salah",
    checkAnswers: "Semak Jawapan",
    allCorrect: "Semua jawapan betul!",
    needsCorrection: "Masih ada jawapan yang perlu dibetulkan.",
    statement: "Pernyataan",
    trueLabel: "Betul",
    falseLabel: "Salah",
  },
  diagrams: {
    numberLineDescription:
      "Garis nombor dengan P pada negatif 4, Q pada negatif 2, R pada 1 dan S pada 3",
    temperatureGlassesDescription:
      "Ilustrasi empat gelas dengan suhu W 18°C, X negatif 25°C, Y negatif 4°C dan Z 7°C",
    temperatureGlassesTitle: "Perbandingan suhu air di dalam gelas",
  },
};

const ja: Translation = {
  header: {
    title: "整数",
    heading: "問題バンク – 整数",
    topicLabel: "自主学習課題のすべてのサブトピックから出題",
    questionLabel: "自主学習課題",
  },
  ui: {
    questionNumber: (number) => `問題 ${number}`,
    imageAlt: (number) => `問題 ${number} の画像`,
    correct: "正解",
    incorrect: "不正解",
    checkAnswers: "答えを確認",
    allCorrect: "すべて正解です！",
    needsCorrection: "まだ修正が必要な答えがあります。",
    statement: "文",
    trueLabel: "正しい",
    falseLabel: "誤り",
  },
  diagrams: {
    numberLineDescription: "Pが−4、Qが−2、Rが1、Sが3にある数直線",
    temperatureGlassesDescription:
      "4つのコップの水温を示す図。Wは18°C、Xは−25°C、Yは−4°C、Zは7°C",
    temperatureGlassesTitle: "コップの水温の比較",
  },
};

const zhCN: Translation = {
  header: {
    title: "整数",
    heading: "题库 — 整数",
    topicLabel: "自主练习所有子主题的题目",
    questionLabel: "自主练习",
  },
  ui: {
    questionNumber: (number) => `第 ${number} 题`,
    imageAlt: (number) => `第 ${number} 题的图片`,
    correct: "正确",
    incorrect: "错误",
    checkAnswers: "检查答案",
    allCorrect: "所有答案都正确！",
    needsCorrection: "还有答案需要修改。",
    statement: "陈述",
    trueLabel: "正确",
    falseLabel: "错误",
  },
  diagrams: {
    numberLineDescription: "数轴上 P 位于−4、Q 位于−2、R 位于1、S位于3",
    temperatureGlassesDescription:
      "四个杯子的水温示意图：W为18°C，X为−25°C，Y为−4°C，Z为7°C",
    temperatureGlassesTitle: "杯中水温比较",
  },
};

const ru: Translation = {
  header: {
    title: "Целые числа",
    heading: "БАНК ЗАДАНИЙ — ЦЕЛЫЕ ЧИСЛА",
    topicLabel: "Задания по всем разделам самостоятельной практики",
    questionLabel: "Самостоятельная практика",
  },
  ui: {
    questionNumber: (number) => `Задание ${number}`,
    imageAlt: (number) => `Иллюстрация к заданию ${number}`,
    correct: "Верно",
    incorrect: "Неверно",
    checkAnswers: "Проверить ответы",
    allCorrect: "Все ответы верны!",
    needsCorrection: "Некоторые ответы нужно исправить.",
    statement: "Утверждение",
    trueLabel: "Верно",
    falseLabel: "Неверно",
  },
  diagrams: {
    numberLineDescription: "Числовая прямая: P = −4, Q = −2, R = 1, S = 3",
    temperatureGlassesDescription:
      "Температура воды в четырёх стаканах: W — 18°C, X — −25°C, Y — −4°C, Z — 7°C",
    temperatureGlassesTitle: "Сравнение температуры воды в стаканах",
  },
};

export const BANK_SOAL_BILANGAN_BULAT_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
