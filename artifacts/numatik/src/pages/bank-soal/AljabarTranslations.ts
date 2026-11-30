import type { Language } from "@/contexts/LanguageContext";

const id = {
  title: "BANK SOAL – ALJABAR",
  subtitle: "Soal dari seluruh subtopik Tugas-Latihan Mandiri Aljabar",
  sourceNote: "Seluruh soal diambil langsung dari Tugas-Latihan Mandiri.",
  instruction: "Kerjakan soal-soal berikut lengkap dengan caranya.",
  sections: {
    concepts: "PENGERTIAN DAN UNSUR-UNSUR ALJABAR",
    additionSubtraction: "PENJUMLAHAN DAN PENGURANGAN ALJABAR",
    multiplication: "PERKALIAN ALJABAR",
    division: "PEMBAGIAN ALJABAR",
    powers: "PEMANGKATAN ALJABAR",
    substitution: "SUBSTITUSI BILANGAN PADA BENTUK ALJABAR",
    factoring: "FAKTORISASI ALJABAR",
    algebraicFractions: "MENYEDERHANAKAN PECAHAN ALJABAR",
  },
};

type Translation = typeof id;

const en: Translation = {
  title: "QUESTION BANK – ALGEBRA",
  subtitle: "Questions from all Independent Practice algebra subtopics",
  sourceNote: "All questions are taken directly from Independent Practice.",
  instruction: "Solve the following questions and show your work.",
  sections: {
    concepts: "ALGEBRAIC CONCEPTS AND ELEMENTS",
    additionSubtraction: "ADDITION AND SUBTRACTION OF ALGEBRAIC EXPRESSIONS",
    multiplication: "MULTIPLICATION OF ALGEBRAIC EXPRESSIONS",
    division: "DIVISION OF ALGEBRAIC EXPRESSIONS",
    powers: "POWERS OF ALGEBRAIC EXPRESSIONS",
    substitution: "SUBSTITUTION IN ALGEBRAIC EXPRESSIONS",
    factoring: "FACTORING ALGEBRAIC EXPRESSIONS",
    algebraicFractions: "SIMPLIFYING ALGEBRAIC FRACTIONS",
  },
};

const msMY: Translation = {
  title: "BANK SOALAN – ALGEBRA",
  subtitle: "Soalan daripada semua subtajuk Algebra dalam Latihan Kendiri",
  sourceNote: "Semua soalan diambil terus daripada Latihan Kendiri.",
  instruction: "Selesaikan soalan berikut dengan menunjukkan langkah kerja.",
  sections: {
    concepts: "KONSEP DAN UNSUR ALGEBRA",
    additionSubtraction: "PENAMBAHAN DAN PENOLAKAN UNGKAPAN ALGEBRA",
    multiplication: "PENDARABAN UNGKAPAN ALGEBRA",
    division: "PEMBAHAGIAN UNGKAPAN ALGEBRA",
    powers: "PENGIRAAN KUASA UNGKAPAN ALGEBRA",
    substitution: "PENGGANTIAN NOMBOR DALAM UNGKAPAN ALGEBRA",
    factoring: "PEMFAKTORAN UNGKAPAN ALGEBRA",
    algebraicFractions: "MEMUDAHKAN PECAHAN ALGEBRA",
  },
};

const ja: Translation = {
  title: "問題バンク – 代数",
  subtitle: "自主学習課題の代数の全小単元から出題",
  sourceNote: "すべての問題は自主学習課題から直接掲載しています。",
  instruction: "次の問題を解き、解き方も示してください。",
  sections: {
    concepts: "代数式の概念と要素",
    additionSubtraction: "代数式の加法と減法",
    multiplication: "代数式の乗法",
    division: "代数式の除法",
    powers: "代数式の累乗",
    substitution: "代数式への数の代入",
    factoring: "代数式の因数分解",
    algebraicFractions: "分数式の簡単化",
  },
};

const zhCN: Translation = {
  title: "题库 – 代数",
  subtitle: "涵盖自主练习中代数的所有小主题",
  sourceNote: "所有题目均直接选自自主练习。",
  instruction: "请解答以下题目，并写出解题过程。",
  sections: {
    concepts: "代数式的概念与组成",
    additionSubtraction: "代数式的加法与减法",
    multiplication: "代数式的乘法",
    division: "代数式的除法",
    powers: "代数式的乘方",
    substitution: "将数代入代数式",
    factoring: "代数式因式分解",
    algebraicFractions: "化简代数分式",
  },
};

const ru: Translation = {
  title: "БАНК ЗАДАЧ — АЛГЕБРА",
  subtitle: "Задачи по всем подразделам самостоятельной практики по алгебре",
  sourceNote: "Все задачи взяты непосредственно из самостоятельной практики.",
  instruction: "Решите следующие задачи, показав ход решения.",
  sections: {
    concepts: "ПОНЯТИЯ И ЭЛЕМЕНТЫ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    additionSubtraction: "СЛОЖЕНИЕ И ВЫЧИТАНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    multiplication: "УМНОЖЕНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    division: "ДЕЛЕНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    powers: "СТЕПЕНИ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ",
    substitution: "ПОДСТАНОВКА ЧИСЕЛ В АЛГЕБРАИЧЕСКИЕ ВЫРАЖЕНИЯ",
    factoring: "РАЗЛОЖЕНИЕ АЛГЕБРАИЧЕСКИХ ВЫРАЖЕНИЙ НА МНОЖИТЕЛИ",
    algebraicFractions: "УПРОЩЕНИЕ АЛГЕБРАИЧЕСКИХ ДРОБЕЙ",
  },
};

export const ALJABAR_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
