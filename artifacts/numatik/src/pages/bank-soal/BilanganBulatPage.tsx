import OlympiadBankPage from "@/components/bank-soal/OlympiadBankPage";
import type { OlympiadQuestion } from "@/components/bank-soal/OlympiadBankPage";
import { MATH_QUESTIONS as operasiMathQuestions } from "@/pages/tugas-latihan-mandiri/bilangan-bulat/OperasiCampuranPage";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { BANK_SOAL_BILANGAN_BULAT_TRANSLATIONS } from "./BilanganBulatTranslations";
import { BANK_SOAL_BILANGAN_BULAT_TKA_TRANSLATIONS } from "./BilanganBulatTkaTranslations";
import {
  BANK_SOAL_BILANGAN_BULAT_PRACTICE_TRANSLATIONS,
  type BilanganBulatPracticeTranslation,
} from "./BilanganBulatPracticeTranslations";

const toReadableMath = (math: string) =>
  math
    .replace(/\\times/g, "×")
    .replace(/\\div/g, "÷")
    .replace(/\\cdot/g, "·")
    .replace(/\\left|\\right/g, "");

const TKA_QUESTION_COUNT = 22;

type TkaQuestionPrompt = Pick<OlympiadQuestion, "no" | "diagram"> & {
  mathOptions?: string[];
};

const tkaQuestionPrompts: TkaQuestionPrompt[] = [
  { no: 1, mathOptions: ["A. −39", "B. −33", "C. 3", "D. 33"] },
  {
    no: 2,
    mathOptions: [
      "(−3) × (−5) = 15",
      "7 + (−7) = 14",
      "(−12) ÷ 4 = −3",
      "(−2)³ = −8",
    ],
  },
  { no: 3 },
  { no: 4, mathOptions: ["A. −27°C", "B. −19°C", "C. 19°C", "D. 27°C"] },
  { no: 5, mathOptions: ["A. −14", "B. −2", "C. 2", "D. 14"] },
  { no: 6, mathOptions: ["A. 34", "B. 38", "C. 42", "D. 44"] },
  { no: 7 },
  { no: 8 },
  { no: 9, diagram: "numberLine" },
  { no: 10 },
  { no: 11, mathOptions: ["A. 9", "B. 6", "C. −6", "D. −9"] },
  { no: 12 },
  { no: 13, diagram: "temperatureGlasses" },
  { no: 14 },
  { no: 15 },
  { no: 16, mathOptions: ["A. 26°C", "B. 32°C", "C. 38°C", "D. 44°C"] },
  { no: 17 },
  { no: 18, mathOptions: ["A. 4", "B. 5", "C. 6", "D. 7"] },
  { no: 19 },
  { no: 20 },
  { no: 21 },
  { no: 22 },
];

const tkaAnswerKeys: Record<
  number,
  Pick<
    OlympiadQuestion,
    "type" | "correctIndex" | "correctIndices" | "statementAnswers"
  >
> = {
  1: { type: "pg", correctIndex: 0 },
  2: { type: "mcma", correctIndices: [0, 2, 3] },
  3: { type: "pgkbs", statementAnswers: [true, false, true] },
  4: { type: "pg", correctIndex: 2 },
  5: { type: "pg", correctIndex: 0 },
  6: { type: "pg", correctIndex: 1 },
  7: { type: "mcma", correctIndices: [0, 2, 3] },
  8: { type: "pgkbs", statementAnswers: [true, false, false] },
  9: { type: "pg", correctIndex: 0 },
  10: { type: "mcma", correctIndices: [0, 2] },
  11: { type: "pg", correctIndex: 2 },
  12: { type: "pgkbs", statementAnswers: [true, false, true] },
  13: { type: "mcma", correctIndices: [0, 1, 2] },
  14: { type: "pgkbs", statementAnswers: [true, false, true] },
  15: { type: "pg", correctIndex: 0 },
  16: { type: "pg", correctIndex: 2 },
  17: { type: "mcma", correctIndices: [0, 1, 3] },
  18: { type: "pg", correctIndex: 2 },
  19: { type: "pg", correctIndex: 2 },
  20: { type: "pg", correctIndex: 2 },
  21: { type: "mcma", correctIndices: [0, 1, 2] },
  22: { type: "mcma", correctIndices: [0, 1, 2] },
};

const legacyInteractiveKeys: Record<
  number,
  Pick<
    OlympiadQuestion,
    "type" | "options" | "correctIndex" | "correctIndices" | "statementAnswers"
  >
> = {
  24: {
    type: "pg",
    options: ["A. −8°C", "B. 3°C", "C. 11°C", "D. 16°C"],
    correctIndex: 2,
  },
  25: {
    type: "mcma",
    options: [
      "A. 15 m lebih tinggi daripada −25 m",
      "B. −50 m lebih tinggi daripada −10 m",
      "C. −10 m lebih tinggi daripada −50 m",
      "D. −25 m lebih rendah daripada 15 m",
    ],
    correctIndices: [0, 2, 3],
  },
  26: {
    type: "pg",
    options: ["A. −58°C", "B. −8°C", "C. 8°C", "D. 58°C"],
    correctIndex: 1,
  },
  27: {
    type: "pgkbs",
    options: [
      "a. 18°C lebih tinggi daripada 14°C",
      "b. −3°C lebih tinggi daripada −1°C",
      "c. 2°C lebih tinggi daripada −8°C",
    ],
    statementAnswers: [true, false, true],
  },
  28: {
    type: "mcma",
    options: ["A. 52 > −31", "B. 74 < −92", "C. −41 < 55", "D. −95 > 112"],
    correctIndices: [0, 2],
  },
  29: {
    type: "pg",
    options: [
      "A. −7 < 0 < 15",
      "B. 15 < 0 < −7",
      "C. 0 < −7 < 15",
      "D. −7 < 15 < 0",
    ],
    correctIndex: 0,
  },
  30: {
    type: "mcma",
    options: [
      "A. 4 + 6 = 10",
      "B. 8 + (−3) = 11",
      "C. 6 + (−10) = −4",
      "D. −4 + 7 = 3",
    ],
    correctIndices: [0, 2, 3],
  },
  31: {
    type: "pg",
    options: ["A. −122", "B. −106", "C. −90", "D. 106"],
    correctIndex: 1,
  },
  32: {
    type: "pgkbs",
    options: ["a. 7 − 15 = −8", "b. −12 − 6 = −18", "c. 30 − (−9) = 21"],
    statementAnswers: [true, true, false],
  },
  33: {
    type: "mcma",
    options: [
      "A. Selisih posisi A dan B adalah 100 m",
      "B. Selisih posisi C dan B adalah 30 m",
      "C. Selisih posisi A dan C adalah 130 m",
      "D. Posisi C lebih tinggi daripada posisi A",
    ],
    correctIndices: [0, 1, 2],
  },
  34: {
    type: "pg",
    options: ["A. −13", "B. 2", "C. 18", "D. 44"],
    correctIndex: 1,
  },
  35: {
    type: "mcma",
    options: [
      "A. Kecepatan searah angin menjadi 280 km/jam",
      "B. Kecepatan melawan angin menjadi 220 km/jam",
      "C. Selisih kedua kecepatan adalah 30 km/jam",
      "D. Kecepatan melawan angin lebih besar daripada searah angin",
    ],
    correctIndices: [0, 1],
  },
  36: {
    type: "pg",
    options: ["A. 1.235°C", "B. 1.250°C", "C. 1.265°C", "D. 1.275°C"],
    correctIndex: 2,
  },
  37: {
    type: "pgkbs",
    options: [
      "a. 7 × (−9) = −63",
      "b. (−6) × (−11) = 66",
      "c. (−4) × 0 × (−25) = −100",
    ],
    statementAnswers: [true, true, false],
  },
  38: {
    type: "pg",
    options: [
      "A. p = 9, q = −8, r = −2, s = −3",
      "B. p = −9, q = 8, r = 2, s = 3",
      "C. p = 9, q = 8, r = −2, s = 3",
      "D. p = −9, q = −8, r = 2, s = −3",
    ],
    correctIndex: 0,
  },
  39: {
    type: "pgkbs",
    options: [
      "a. −7 × (−25 + 14) = 77",
      "b. [−15 − (−40)] × (−12) = −300",
      "c. [18 × (−6)] + [−22 × (−5)] = −2",
    ],
    statementAnswers: [true, true, false],
  },
  40: {
    type: "pg",
    options: ["A. −18°C", "B. 0°C", "C. 6°C", "D. 12°C"],
    correctIndex: 2,
  },
  41: {
    type: "pg",
    options: ["A. 97", "B. 103", "C. 109", "D. 121"],
    correctIndex: 2,
  },
  42: {
    type: "pg",
    options: ["A. −19", "B. −13", "C. 13", "D. 19"],
    correctIndex: 3,
  },
  43: {
    type: "pg",
    options: ["A. −168", "B. −40", "C. 64", "D. 168"],
    correctIndex: 3,
  },
  44: {
    type: "pg",
    options: ["A. −60", "B. −48", "C. 0", "D. 72"],
    correctIndex: 1,
  },
  45: {
    type: "pg",
    options: ["A. −33", "B. −12", "C. 21", "D. 33"],
    correctIndex: 3,
  },
  46: {
    type: "pg",
    options: ["A. −109", "B. −83", "C. 83", "D. 109"],
    correctIndex: 1,
  },
  47: {
    type: "pg",
    options: ["A. −284", "B. −182", "C. −80", "D. 284"],
    correctIndex: 0,
  },
  48: {
    type: "pg",
    options: ["A. 14", "B. 20", "C. 26", "D. 32"],
    correctIndex: 2,
  },
  49: {
    type: "pg",
    options: ["A. 106", "B. 114", "C. 122", "D. 130"],
    correctIndex: 2,
  },
  50: {
    type: "pg",
    options: ["A. 18", "B. 20", "C. 22", "D. 24"],
    correctIndex: 2,
  },
  51: {
    type: "pg",
    options: ["A. 13 orang", "B. 15 orang", "C. 17 orang", "D. 19 orang"],
    correctIndex: 2,
  },
  52: {
    type: "mcma",
    options: [
      "A. Selisih Wina dan Soul adalah −6°C",
      "B. Selisih Baghdad dan Wina adalah 30°C",
      "C. Selisih Surabaya dan Soul adalah 34°C",
      "D. Selisih Surabaya dan Wina adalah 39°C",
    ],
    correctIndices: [0, 2],
  },
  53: {
    type: "pg",
    options: ["A. Rp5.000", "B. Rp8.000", "C. Rp10.000", "D. Rp12.000"],
    correctIndex: 2,
  },
  54: {
    type: "pg",
    options: ["A. −5°C", "B. −1°C", "C. 5°C", "D. 7°C"],
    correctIndex: 0,
  },
  55: {
    type: "pg",
    options: ["A. 21", "B. 30", "C. 33", "D. 45"],
    correctIndex: 2,
  },
  56: {
    type: "pg",
    options: ["A. −28", "B. −12", "C. 12", "D. 28"],
    correctIndex: 1,
  },
  57: {
    type: "pg",
    options: ["A. 14", "B. 18", "C. 24", "D. 48"],
    correctIndex: 2,
  },
  58: {
    type: "pg",
    options: ["A. 9", "B. 12", "C. 18", "D. 27"],
    correctIndex: 2,
  },
  59: {
    type: "pg",
    options: ["A. 7", "B. 12", "C. 14", "D. 28"],
    correctIndex: 2,
  },
  60: {
    type: "pg",
    options: ["A. 10", "B. 20", "C. 25", "D. 40"],
    correctIndex: 1,
  },
  61: {
    type: "pg",
    options: ["A. 45", "B. 60", "C. 90", "D. 180"],
    correctIndex: 2,
  },
  62: {
    type: "pg",
    options: ["A. 12", "B. 18", "C. 24", "D. 36"],
    correctIndex: 2,
  },
  63: {
    type: "pg",
    options: ["A. 20.00", "B. 20.30", "C. 21.00", "D. 22.00"],
    correctIndex: 2,
  },
  64: {
    type: "pg",
    options: ["A. 30 Mei", "B. 15 Juni", "C. 30 Juni", "D. 1 Juli"],
    correctIndex: 2,
  },
  65: {
    type: "pg",
    options: ["A. 9 wadah", "B. 12 wadah", "C. 18 wadah", "D. 36 wadah"],
    correctIndex: 2,
  },
  66: {
    type: "pg",
    options: ["A. 20 orang", "B. 30 orang", "C. 40 orang", "D. 60 orang"],
    correctIndex: 2,
  },
};

const legacyActualQuestionNumbers: Record<number, number> = {
  25: 24,
  27: 26,
  28: 27,
  29: 28,
  30: 29,
  32: 31,
  33: 32,
  34: 33,
  35: 34,
  36: 35,
  37: 36,
  38: 37,
  39: 38,
  40: 39,
  41: 40,
  42: 41,
  43: 42,
  44: 43,
  45: 44,
  47: 46,
  49: 50,
  50: 49,
  52: 51,
  53: 52,
  54: 53,
  55: 54,
  56: 55,
};

const legacyActualQuestionNumbersEntries = Object.entries(
  legacyActualQuestionNumbers,
).map(([legacyKey, actualNo]) => [Number(legacyKey), actualNo] as const);

const withLegacyInteraction = (
  question: OlympiadQuestion,
  localizedOptions: BilanganBulatPracticeTranslation["legacyOptions"],
): OlympiadQuestion => {
  const legacyKey =
    legacyActualQuestionNumbersEntries.find(
      ([, actualNo]) => actualNo === question.no,
    )?.[0] ??
    (question.no >= 57 && question.no <= 66 ? question.no : undefined);
  if (!legacyKey) return question;
  const interaction = legacyInteractiveKeys[legacyKey];
  if (!interaction) return question;
  return {
    ...question,
    ...interaction,
    ...(localizedOptions[legacyKey]
      ? { options: localizedOptions[legacyKey] }
      : {}),
  };
};

const createBankQuestions = (
  tkaQuestions: OlympiadQuestion[],
  practice: BilanganBulatPracticeTranslation,
): OlympiadQuestion[] =>
  [
    ...tkaQuestions,
    ...practice.addition.map((question) => ({
      no: question.number + TKA_QUESTION_COUNT,
      category: practice.categories.addition,
      soal: [question.title, question.content].filter(Boolean).join("\n"),
    })),
    ...practice.subtraction.map((question) => ({
      no: question.number + 8 + TKA_QUESTION_COUNT,
      category: practice.categories.subtraction,
      soal: question.content,
      ...(question.image ? { image: question.image } : {}),
    })),
    ...practice.multiplication.map((question) => ({
      no: question.number + 13 + TKA_QUESTION_COUNT,
      category: practice.categories.multiplication,
      soal: [
        question.content,
        ...(question.subItems || []).map(
          (item) => `${item.label} ${toReadableMath(item.math)}`,
        ),
      ].join("\n"),
    })),
    ...operasiMathQuestions.map((question) => ({
      no: question.number + 18 + TKA_QUESTION_COUNT,
      category: practice.categories.mixedOperations,
      soal: toReadableMath(question.math || ""),
    })),
    ...practice.mixedOperations.map((question) => ({
      no: question.number + 18 + TKA_QUESTION_COUNT,
      category: practice.categories.mixedOperations,
      soal: question.content,
    })),
    ...practice.lcmGcf.map((question) => ({
      no: question.number + 33 + TKA_QUESTION_COUNT,
      category: practice.categories.lcmGcf,
      soal: question.content,
    })),
  ].map((question) => withLegacyInteraction(question, practice.legacyOptions));

export default function BilanganBulatPage() {
  const { language } = useLanguage();
  const translations = pickLang(
    BANK_SOAL_BILANGAN_BULAT_TRANSLATIONS,
    language,
  );
  const tkaTranslations = pickLang(
    BANK_SOAL_BILANGAN_BULAT_TKA_TRANSLATIONS,
    language,
  );
  const practiceTranslations = pickLang(
    BANK_SOAL_BILANGAN_BULAT_PRACTICE_TRANSLATIONS,
    language,
  );
  const tkaQuestions: OlympiadQuestion[] = tkaQuestionPrompts.map(
    (question, index) => {
      const localized = tkaTranslations.questions[index];
      if (!localized || localized.no !== question.no) {
        throw new Error(
          `TKA translation is missing or out of order for question ${question.no} (${language}).`,
        );
      }
      const options = localized.options ?? question.mathOptions;
      if (
        !options ||
        (question.diagram === "numberLine" && !localized.statementList)
      ) {
        throw new Error(
          `TKA question ${question.no} has incomplete localized content for ${language}.`,
        );
      }

      return {
        no: question.no,
        ...(question.diagram ? { diagram: question.diagram } : {}),
        category: tkaTranslations.categories[localized.category],
        soal: localized.prompt,
        options,
        ...(localized.statementList
          ? { statementList: localized.statementList }
          : {}),
        ...tkaAnswerKeys[question.no],
      };
    },
  );
  const questions = createBankQuestions(tkaQuestions, practiceTranslations);

  return (
    <OlympiadBankPage
      title={translations.header.title}
      questions={questions}
      heading={translations.header.heading}
      topicLabel={translations.header.topicLabel}
      backPath="/bank-soal"
      questionLabel={translations.header.questionLabel}
      uiText={translations.ui}
      diagramText={translations.diagrams}
      showDiscussion={false}
      showQuestionCategory={false}
    />
  );
}
