import type { Language } from "@/contexts/LanguageContext";
import { QUESTIONS_BY_LANG as additionSources } from "@/pages/tugas-latihan-mandiri/bilangan-bulat/PenjumlahanPage";
import { QUESTIONS_BY_LANG as subtractionSources } from "@/pages/tugas-latihan-mandiri/bilangan-bulat/PenguranganPage";
import { QUESTIONS_BY_LANG as multiplicationSources } from "@/pages/tugas-latihan-mandiri/bilangan-bulat/PerkalianPage";
import { ESSAY_QUESTIONS_BY_LANG as mixedOperationSources } from "@/pages/tugas-latihan-mandiri/bilangan-bulat/OperasiCampuranPage";
import { QUESTIONS_BY_LANG as factorSources } from "@/pages/tugas-latihan-mandiri/bilangan-bulat/KPKFPBPage";

type PracticeCategory =
  "addition" | "subtraction" | "multiplication" | "mixedOperations" | "lcmGcf";

type PracticeQuestion = {
  number: number;
  title?: string;
  content: string;
  type: string;
  image?: string;
  subItems?: { label: string; math: string }[];
};

type PracticeTranslation = {
  categories: Record<PracticeCategory, string>;
  legacyOptions: Partial<Record<number, string[]>>;
  addition: PracticeQuestion[];
  subtraction: PracticeQuestion[];
  multiplication: PracticeQuestion[];
  mixedOperations: PracticeQuestion[];
  lcmGcf: PracticeQuestion[];
};

type SourceLanguage = "id" | "en" | "ja";

const mixedOperationOverrides: Record<
  SourceLanguage,
  Record<number, string>
> = {
  id: {
    9: "Dalam suatu pertandingan, setiap kemenangan mendapat nilai 3, seri bernilai 1, dan kalah bernilai −2. Jika sebuah tim bermain sebanyak 20 kali dengan meraih 10 kemenangan dan 4 seri, berapakah nilai yang diperoleh tim tersebut?",
    10: "Dalam kompetensi Bahasa Inggris yang terdiri dari 50 soal, peserta mendapat skor 4 untuk setiap jawaban benar, −2 untuk setiap jawaban salah, dan −1 untuk soal yang tidak dijawab. Jika seorang peserta menjawab 44 soal dan 36 di antaranya benar, berapakah skor peserta tersebut?",
    11: "Perhatikan suhu udara di beberapa kota berikut!\nWina −7°C\nSeoul −1°C\nBaghdad 39°C\nSurabaya 33°C\nPernyataan perbedaan suhu yang manakah benar?\n− Wina dan Seoul: −6°C\n− Baghdad dan Wina: 30°C\n− Surabaya dan Seoul: 34°C\n− Surabaya dan Wina: 39°C",
    12: "Seorang pemilik kedai menjual gorengan dengan harga Rp5.000 untuk setiap 4 buah. Seorang pembeli membeli 32 gorengan dan membayar dengan uang Rp50.000. Berapa uang kembalian yang diterima pembeli?",
  },
  en: {
    9: "In a competition, each win earns 3 points, a draw earns 1 point, and a loss earns −2 points. If a team plays 20 games, winning 10 and drawing 4, how many points does the team earn?",
    10: "In an English test with 50 questions, a participant earns 4 points for each correct answer, −2 points for each incorrect answer, and −1 point for each unanswered question. If a participant answers 44 questions and gets 36 correct, what is the participant's score?",
    11: "Consider the air temperatures in these cities:\nVienna −7°C\nSeoul −1°C\nBaghdad 39°C\nSurabaya 33°C\nWhich statement about the temperature differences is correct?\n− Vienna and Seoul: −6°C\n− Baghdad and Vienna: 30°C\n− Surabaya and Seoul: 34°C\n− Surabaya and Vienna: 39°C",
    12: "A shopkeeper sells fried snacks for $5,000 for every 4 pieces. A customer buys 32 pieces and pays with $50,000. How much change does the customer receive?",
  },
  ja: {
    9: "ある試合では、勝利は3点、引き分けは1点、敗北は−2点です。あるチームが20試合行い、10勝4分けだった場合、そのチームの合計得点はいくつですか？",
    10: "50問の英語テストで、正解1問につき4点、不正解1問につき−2点、未回答1問につき−1点が与えられます。ある受験者が44問に回答し、そのうち36問が正解だった場合、合計得点はいくつですか？",
    11: "次の都市の気温を見てください。\nウィーン −7°C\nソウル −1°C\nバグダード 39°C\nスラバヤ 33°C\n気温差について正しい文はどれですか？\n− ウィーンとソウル：−6°C\n− バグダードとウィーン：30°C\n− スラバヤとソウル：34°C\n− スラバヤとウィーン：39°C",
    12: "ある店主は揚げスナックを4個$5,000で販売しています。客が32個購入し、$50,000で支払いました。おつりはいくらですか？",
  },
};

const applyMixedOperationOverrides = (
  questions: { number: number; content?: string; type: string }[],
  language: SourceLanguage,
): PracticeQuestion[] =>
  questions.map((question) => {
    const content =
      mixedOperationOverrides[language][question.number] ?? question.content;
    if (!content) {
      throw new Error(
        `Practice question ${question.number} has no content for ${language}.`,
      );
    }

    return { ...question, content };
  });

const createMultiplicationQuestions = (content: string[]) =>
  content.map((questionContent, index) => ({
    number: index + 1,
    content: questionContent,
    subItems: multiplicationSources.id[index]?.subItems,
    type: "essay",
  }));

const id: PracticeTranslation = {
  categories: {
    addition: "Penjumlahan Bilangan Bulat",
    subtraction: "Pengurangan Bilangan Bulat",
    multiplication: "Perkalian Bilangan Bulat",
    mixedOperations: "Operasi Campuran Bilangan Bulat",
    lcmGcf: "KPK dan FPB",
  },
  legacyOptions: {
    52: [
      "A. Selisih Wina dan Seoul adalah −6°C",
      "B. Selisih Baghdad dan Wina adalah 30°C",
      "C. Selisih Surabaya dan Seoul adalah 34°C",
      "D. Selisih Surabaya dan Wina adalah 39°C",
    ],
    63: ["A. 20,00", "B. 20,30", "C. 21,00", "D. 22,00"],
  },
  addition: additionSources.id,
  subtraction: subtractionSources.id,
  multiplication: multiplicationSources.id,
  mixedOperations: applyMixedOperationOverrides(mixedOperationSources.id, "id"),
  lcmGcf: factorSources.id,
};

type Translation = typeof id;

const en: Translation = {
  categories: {
    addition: "Integer Addition",
    subtraction: "Integer Subtraction",
    multiplication: "Integer Multiplication",
    mixedOperations: "Mixed Integer Operations",
    lcmGcf: "LCM and GCF",
  },
  legacyOptions: {
    25: [
      "A. 15 m higher than −25 m",
      "B. −50 m higher than −10 m",
      "C. −10 m higher than −50 m",
      "D. −25 m lower than 15 m",
    ],
    27: [
      "a. 18°C is higher than 14°C",
      "b. −3°C is higher than −1°C",
      "c. 2°C is higher than −8°C",
    ],
    33: [
      "A. The difference between positions A and B is 100 m",
      "B. The difference between positions C and B is 30 m",
      "C. The difference between positions A and C is 130 m",
      "D. Position C is higher than position A",
    ],
    35: [
      "A. The speed with the wind is 280 km/h",
      "B. The speed against the wind is 220 km/h",
      "C. The difference between the two speeds is 30 km/h",
      "D. The speed against the wind is greater than the speed with the wind",
    ],
    36: ["A. 1,235°C", "B. 1,250°C", "C. 1,265°C", "D. 1,275°C"],
    51: ["A. 13 people", "B. 15 people", "C. 17 people", "D. 19 people"],
    52: [
      "A. The temperature difference between Vienna and Seoul is −6°C",
      "B. The temperature difference between Baghdad and Vienna is 30°C",
      "C. The temperature difference between Surabaya and Seoul is 34°C",
      "D. The temperature difference between Surabaya and Vienna is 39°C",
    ],
    53: ["A. $5,000", "B. $8,000", "C. $10,000", "D. $12,000"],
    63: ["A. 20.00", "B. 20.30", "C. 21.00", "D. 22.00"],
    64: ["A. May 30", "B. June 15", "C. June 30", "D. July 1"],
    65: [
      "A. 9 containers",
      "B. 12 containers",
      "C. 18 containers",
      "D. 36 containers",
    ],
    66: ["A. 20 people", "B. 30 people", "C. 40 people", "D. 60 people"],
  },
  addition: additionSources.en,
  subtraction: subtractionSources.en,
  multiplication: multiplicationSources.en,
  mixedOperations: applyMixedOperationOverrides(mixedOperationSources.en, "en"),
  lcmGcf: factorSources.en,
};

const msMY: Translation = {
  categories: {
    addition: "Penambahan Integer",
    subtraction: "Penolakan Integer",
    multiplication: "Pendaraban Integer",
    mixedOperations: "Operasi Integer Bercampur",
    lcmGcf: "Gandaan Sepunya Terkecil dan Faktor Sepunya Terbesar",
  },
  legacyOptions: {
    25: [
      "A. 15 m lebih tinggi daripada −25 m",
      "B. −50 m lebih tinggi daripada −10 m",
      "C. −10 m lebih tinggi daripada −50 m",
      "D. −25 m lebih rendah daripada 15 m",
    ],
    27: [
      "a. 18°C lebih tinggi daripada 14°C",
      "b. −3°C lebih tinggi daripada −1°C",
      "c. 2°C lebih tinggi daripada −8°C",
    ],
    33: [
      "A. Beza kedudukan A dengan B ialah 100 m",
      "B. Beza kedudukan C dengan B ialah 30 m",
      "C. Beza kedudukan A dengan C ialah 130 m",
      "D. Kedudukan C lebih tinggi daripada kedudukan A",
    ],
    35: [
      "A. Kelajuan searah angin ialah 280 km/j",
      "B. Kelajuan melawan angin ialah 220 km/j",
      "C. Beza kedua-dua kelajuan ialah 30 km/j",
      "D. Kelajuan melawan angin lebih tinggi daripada kelajuan searah angin",
    ],
    36: ["A. 1,235°C", "B. 1,250°C", "C. 1,265°C", "D. 1,275°C"],
    51: ["A. 13 orang", "B. 15 orang", "C. 17 orang", "D. 19 orang"],
    52: [
      "A. Beza suhu Vienna dengan Seoul ialah −6°C",
      "B. Beza suhu Baghdad dengan Vienna ialah 30°C",
      "C. Beza suhu Surabaya dengan Seoul ialah 34°C",
      "D. Beza suhu Surabaya dengan Vienna ialah 39°C",
    ],
    53: ["A. $5,000", "B. $8,000", "C. $10,000", "D. $12,000"],
    63: ["A. 20.00", "B. 20.30", "C. 21.00", "D. 22.00"],
    64: ["A. 30 Mei", "B. 15 Jun", "C. 30 Jun", "D. 1 Julai"],
    65: ["A. 9 bekas", "B. 12 bekas", "C. 18 bekas", "D. 36 bekas"],
    66: ["A. 20 orang", "B. 30 orang", "C. 40 orang", "D. 60 orang"],
  },
  addition: [
    {
      number: 1,
      title: "Perubahan Suhu",
      content:
        "Pada suatu pagi, suhu di dalam bilik penyimpanan sejuk ialah 4°C. Berapakah suhu bilik itu selepas perubahan berikut?\na. Suhu meningkat 7°C.\nb. Suhu menurun 12°C.",
      type: "essay",
    },
    {
      number: 2,
      title: "Kedudukan Altitud dan Kedalaman",
      content:
        "Pasangan nombor berikut menunjukkan altitud sesuatu tempat atau kedalaman penyelam dari paras laut. Bagi setiap pasangan, kedudukan yang manakah lebih tinggi?\na. 15 m dan −25 m\nb. −50 m dan −10 m",
      type: "essay",
    },
    {
      number: 3,
      title: "Perbezaan Suhu",
      content:
        "Suhu sebuah bilik biasa ialah 25°C. Suhu di dalam peti sejuk beku 33°C lebih rendah daripada suhu bilik. Berapakah suhu di dalam peti sejuk beku itu sekarang?",
      type: "essay",
    },
    {
      number: 4,
      title: "Perbandingan Suhu",
      content:
        "Tentukan suhu yang lebih tinggi bagi setiap pasangan berikut:\na. 18°C dan 14°C\nb. 5°C dan 0°C\nc. 0°C dan −7°C\nd. −3°C dan −1°C\ne. −8°C dan 2°C",
      type: "essay",
    },
    {
      number: 5,
      title: "Memasukkan Simbol Ketaksamaan",
      content:
        "Masukkan simbol > atau < supaya setiap ayat matematik berikut menjadi betul:\na. 52 ... −31\nb. 74 ... −92\nc. −41 ... 55\nd. −95 ... 112\ne. −18 ... −14",
      type: "essay",
    },
    {
      number: 6,
      title: "Menyusun Integer",
      content:
        "Susun jujukan nombor berikut mengikut tertib menaik (daripada terkecil kepada terbesar) dan masukkan simbol < supaya menjadi ayat yang betul:\na. 9, 21, 14\nb. −7, 15, 0\nc. 11, −14, 5\nd. −20, −25, 18",
      type: "essay",
    },
    {
      number: 7,
      title: "Penambahan Menggunakan Garis Nombor",
      content:
        "Gunakan garis nombor untuk mengira hasil operasi penambahan berikut:\na. 4 + 6\nb. 8 + (−3)\nc. 6 + (−10)\nd. −4 + 7\ne. −8 + 5\nf. −7 + (−2)",
      type: "essay",
    },
    {
      number: 8,
      title: "Penambahan Integer",
      content:
        "Hitung hasil penambahan integer berikut tanpa menggunakan kalkulator:\na. 35 + (−15)\nb. 12 + (−21)\nc. −9 + (−15)\nd. 56 + (−24)\ne. −58 + (−64)",
      type: "essay",
    },
  ],
  subtraction: [
    {
      number: 1,
      content:
        "a. Hitung hasil penolakan berikut:\n(i) 7 − 15 dan 15 − 7\n(ii) −12 − 6 dan 6 − (−12)\n(iii) 30 − (−9) dan −9 − 30\nb. Jika x dan y ialah sebarang integer, adakah x − y = y − x?\nc. Berdasarkan hasil di atas, adakah penolakan integer bersifat kalis tukar tertib?",
      type: "essay",
    },
    {
      number: 2,
      content:
        "Kedudukan sebuah dron pengawasan (A), kapal selam (B) dan terumbu karang (C) masing-masing ialah 85 m di atas paras laut, −15 m dan −45 m dari paras laut. Berapakah perbezaan ketinggian antara kedudukan berikut?\na. A dengan B\nb. C dengan B\nc. A dengan C",
      type: "essay",
      image: "/images/drone-kapal-selam.png",
    },
    {
      number: 3,
      content:
        "Permudahkan operasi integer berikut:\na. 8 − 21 + 15\nb. 14 + (−9) + (−18)\nc. −11 − 32 + 25\nd. 26 + (−14) − (−8)\ne. −22 − (−35) − (−12)\nf. −27 + 18 − (−24)\ng. −9 − 18 − 25\nh. −45 − (−14) + 22",
      type: "essay",
    },
    {
      number: 4,
      content:
        "Kelajuan pelayaran sebuah pesawat kipas dalam keadaan udara tenang ialah 250 km/j. Pesawat itu terbang di kawasan pergunungan dengan kelajuan angin 30 km/j. Hitung kelajuan sebenar pesawat apabila:\na. terbang searah dengan angin;\nb. terbang melawan arah angin.",
      type: "essay",
    },
    {
      number: 5,
      content:
        "Dalam proses pembuatan keluli, logam cair bersuhu 1,250°C disejukkan dengan pantas menggunakan cecair penyejuk khas sehingga suhunya turun kepada −15°C. Berapakah perbezaan suhu antara keadaan awal dengan selepas penyejukan?",
      type: "essay",
    },
  ],
  multiplication: createMultiplicationQuestions([
    "Hitung hasil pendaraban berikut:",
    "Tentukan nombor yang menggantikan huruf supaya persamaan matematik berikut menjadi betul:",
    "Hitung hasil operasi integer bercampur berikut:",
    "Suhu di dalam peti sejuk daging ialah −6°C. Ketika bekalan elektrik terputus, suhu di dalam peti sejuk meningkat 2°C setiap 5 minit. Tentukan suhu akhir selepas bekalan elektrik terputus selama 30 minit.",
    "Dalam ujian kebolehan akademik yang mengandungi 40 soalan, peserta mendapat 4 mata bagi setiap jawapan betul, −2 mata bagi setiap jawapan salah dan −1 mata bagi setiap soalan yang tidak dijawab. Seorang peserta menjawab 31 soalan dengan betul dan membiarkan 3 soalan tidak dijawab. Berapakah jumlah markah akhirnya?",
  ]),
  mixedOperations: [
    {
      number: 9,
      type: "essay",
      content:
        "Dalam suatu pertandingan, setiap kemenangan mendapat 3 mata, seri mendapat 1 mata dan kalah mendapat −2 mata. Jika sebuah pasukan bermain 20 kali, menang 10 kali dan seri 4 kali, berapakah jumlah mata pasukan itu?",
    },
    {
      number: 10,
      type: "essay",
      content:
        "Dalam ujian Bahasa Inggeris yang mengandungi 50 soalan, peserta mendapat 4 mata bagi setiap jawapan betul, −2 mata bagi setiap jawapan salah dan −1 mata bagi setiap soalan yang tidak dijawab. Jika seorang peserta menjawab 44 soalan dan 36 daripadanya betul, berapakah jumlah markahnya?",
    },
    {
      number: 11,
      type: "essay",
      content:
        "Perhatikan suhu udara di beberapa bandar berikut:\nVienna −7°C\nSeoul −1°C\nBaghdad 39°C\nSurabaya 33°C\nPernyataan perbezaan suhu yang manakah betul?\n− Vienna dan Seoul: −6°C\n− Baghdad dan Vienna: 30°C\n− Surabaya dan Seoul: 34°C\n− Surabaya dan Vienna: 39°C",
    },
    {
      number: 12,
      type: "essay",
      content:
        "Seorang pemilik gerai menjual gorengan pada harga $5,000 bagi setiap 4 biji. Seorang pelanggan membeli 32 biji dan membayar dengan $50,000. Berapakah baki wang yang diterima pelanggan itu?",
    },
    {
      number: 13,
      type: "essay",
      content:
        "Suhu di Moscow ialah 11°C. Ketika salji turun, suhunya menurun 4°C setiap 15 minit. Berapakah suhu di bandar itu selepas salji turun selama 1 jam?",
    },
    {
      number: 14,
      type: "essay",
      content:
        "Operasi “*” bermaksud mendarabkan nombor pertama dengan dua kali nombor kedua, kemudian menambahkan nombor kedua kepada hasilnya. Berapakah nilai 5 * 3?",
    },
    {
      number: 15,
      type: "essay",
      content:
        "Operasi “#” bermaksud mendarabkan nombor pertama dengan nombor kedua, kemudian menolak dua kali nombor kedua daripada hasilnya. Berapakah nilai 5 # (−4)?",
    },
  ],
  lcmGcf: [
    {
      number: 1,
      type: "essay",
      content:
        "a. Senaraikan gandaan 6 dan gandaan 8 yang kurang daripada 60.\nb. Tentukan gandaan sepunya bagi 6 dan 8.\nc. Berapakah GSTK bagi 6 dan 8?",
    },
    {
      number: 2,
      type: "essay",
      content:
        "a. Senaraikan gandaan 3, 6 dan 9 yang kurang daripada 50.\nb. Tentukan gandaan sepunya bagi 3, 6 dan 9.\nc. Berapakah GSTK bagi 3, 6 dan 9?",
    },
    {
      number: 3,
      type: "essay",
      content:
        "a. Senaraikan faktor bagi 42 dan 56.\nb. Tentukan faktor sepunya bagi 42 dan 56.\nc. Berapakah FSTB bagi 42 dan 56?",
    },
    {
      number: 4,
      type: "essay",
      content:
        "a. Senaraikan faktor bagi 40, 60 dan 100.\nb. Tentukan faktor sepunya bagi 40, 60 dan 100.\nc. Berapakah FSTB bagi 40, 60 dan 100?",
    },
    {
      number: 5,
      type: "essay",
      content:
        "Tentukan GSTK bagi pasangan nombor berikut:\na. 18 dan 45\nb. 20 dan 50\nc. 28, 42 dan 70",
    },
    {
      number: 6,
      type: "essay",
      content:
        "Tentukan FSTB bagi pasangan nombor berikut:\na. 48 dan 72\nb. 90 dan 120\nc. 36, 54 dan 90",
    },
    {
      number: 7,
      type: "essay",
      content:
        "Sebuah kedai lampu mempunyai tiga jenis lampu hiasan. Lampu merah menyala setiap 20 minit, lampu kuning setiap 30 minit dan lampu hijau setiap 40 minit. Jika ketiga-tiganya menyala serentak pada pukul 19:00, pukul berapakah ketiga-tiganya akan menyala serentak lagi?",
    },
    {
      number: 8,
      type: "essay",
      content:
        "Pengawal keselamatan A bertugas setiap 3 hari, B setiap 4 hari dan C setiap 5 hari. Jika mereka bertugas bersama pada 1 Mei, bilakah mereka akan bertugas bersama lagi?",
    },
    {
      number: 9,
      type: "essay",
      content:
        "Terdapat 72 biji telur masin, 54 biji telur ayam dan 90 biji telur itik untuk dimasukkan ke dalam beberapa bekas. Jika setiap bekas mengandungi bilangan yang sama bagi setiap jenis telur, berapakah bilangan bekas maksimum yang diperlukan?",
    },
    {
      number: 10,
      type: "essay",
      content:
        "Jawatankuasa khidmat masyarakat menyediakan 120 buku nota dan 80 batang pensel. Jika semuanya dibahagikan sama rata kepada kanak-kanak yang memerlukan, berapakah bilangan maksimum kanak-kanak yang boleh menerima pakej bantuan?",
    },
  ],
};

const ja: Translation = {
  categories: {
    addition: "整数の加法",
    subtraction: "整数の減法",
    multiplication: "整数の乗法",
    mixedOperations: "整数の四則混合計算",
    lcmGcf: "最小公倍数と最大公約数",
  },
  legacyOptions: {
    25: [
      "A. 15 mは−25 mより高い",
      "B. −50 mは−10 mより高い",
      "C. −10 mは−50 mより高い",
      "D. −25 mは15 mより低い",
    ],
    27: [
      "a. 18°Cは14°Cより高い",
      "b. −3°Cは−1°Cより高い",
      "c. 2°Cは−8°Cより高い",
    ],
    33: [
      "A. AとBの位置の差は100 mである",
      "B. CとBの位置の差は30 mである",
      "C. AとCの位置の差は130 mである",
      "D. Cの位置はAより高い",
    ],
    35: [
      "A. 順風時の速度は280 km/hである",
      "B. 逆風時の速度は220 km/hである",
      "C. 2つの速度の差は30 km/hである",
      "D. 逆風時の速度は順風時より速い",
    ],
    36: ["A. 1,235°C", "B. 1,250°C", "C. 1,265°C", "D. 1,275°C"],
    51: ["A. 13人", "B. 15人", "C. 17人", "D. 19人"],
    52: [
      "A. ウィーンとソウルの温度差は−6°Cである",
      "B. バグダードとウィーンの温度差は30°Cである",
      "C. スラバヤとソウルの温度差は34°Cである",
      "D. スラバヤとウィーンの温度差は39°Cである",
    ],
    53: ["A. $5,000", "B. $8,000", "C. $10,000", "D. $12,000"],
    63: ["A. 20.00", "B. 20.30", "C. 21.00", "D. 22.00"],
    64: ["A. 5月30日", "B. 6月15日", "C. 6月30日", "D. 7月1日"],
    65: ["A. 9個の容器", "B. 12個の容器", "C. 18個の容器", "D. 36個の容器"],
    66: ["A. 20人", "B. 30人", "C. 40人", "D. 60人"],
  },
  addition: additionSources.ja,
  subtraction: subtractionSources.ja,
  multiplication: multiplicationSources.ja,
  mixedOperations: applyMixedOperationOverrides(mixedOperationSources.ja, "ja"),
  lcmGcf: factorSources.ja,
};

const zhCN: Translation = {
  categories: {
    addition: "整数加法",
    subtraction: "整数减法",
    multiplication: "整数乘法",
    mixedOperations: "整数混合运算",
    lcmGcf: "最小公倍数与最大公因数",
  },
  legacyOptions: {
    25: [
      "A. 15 m高于−25 m",
      "B. −50 m高于−10 m",
      "C. −10 m高于−50 m",
      "D. −25 m低于15 m",
    ],
    27: ["a. 18°C高于14°C", "b. −3°C高于−1°C", "c. 2°C高于−8°C"],
    33: [
      "A. A与B的位置差为100 m",
      "B. C与B的位置差为30 m",
      "C. A与C的位置差为130 m",
      "D. C的位置高于A",
    ],
    35: [
      "A. 顺风速度为280 km/h",
      "B. 逆风速度为220 km/h",
      "C. 两种速度相差30 km/h",
      "D. 逆风速度大于顺风速度",
    ],
    36: ["A. 1,235°C", "B. 1,250°C", "C. 1,265°C", "D. 1,275°C"],
    51: ["A. 13人", "B. 15人", "C. 17人", "D. 19人"],
    52: [
      "A. 维也纳与首尔的温差为−6°C",
      "B. 巴格达与维也纳的温差为30°C",
      "C. 泗水与首尔的温差为34°C",
      "D. 泗水与维也纳的温差为39°C",
    ],
    53: ["A. $5,000", "B. $8,000", "C. $10,000", "D. $12,000"],
    63: ["A. 20.00", "B. 20.30", "C. 21.00", "D. 22.00"],
    64: ["A. 5月30日", "B. 6月15日", "C. 6月30日", "D. 7月1日"],
    65: ["A. 9个容器", "B. 12个容器", "C. 18个容器", "D. 36个容器"],
    66: ["A. 20人", "B. 30人", "C. 40人", "D. 60人"],
  },
  addition: [
    {
      number: 1,
      title: "温度变化",
      content:
        "某天早晨，冷藏室的温度是4°C。发生以下变化后，室内温度是多少？\na. 温度升高7°C。\nb. 温度降低12°C。",
      type: "essay",
    },
    {
      number: 2,
      title: "海拔与深度的位置",
      content:
        "以下数对表示某地点的海拔或潜水员相对于海平面的深度。每组数中，哪个位置更高？\na. 15 m和−25 m\nb. −50 m和−10 m",
      type: "essay",
    },
    {
      number: 3,
      title: "温差",
      content:
        "普通房间的温度记录为25°C。冰箱冷冻室的温度比室温低33°C。冷冻室现在的温度是多少？",
      type: "essay",
    },
    {
      number: 4,
      title: "温度比较",
      content:
        "比较以下每组温度，指出较高的温度：\na. 18°C和14°C\nb. 5°C和0°C\nc. 0°C和−7°C\nd. −3°C和−1°C\ne. −8°C和2°C",
      type: "essay",
    },
    {
      number: 5,
      title: "填入不等号",
      content:
        "填入符号 > 或 <，使每个数学表达式都正确：\na. 52 ... −31\nb. 74 ... −92\nc. −41 ... 55\nd. −95 ... 112\ne. −18 ... −14",
      type: "essay",
    },
    {
      number: 6,
      title: "整数排序",
      content:
        "将以下数列按升序排列（从小到大），并填入 < 使其成为正确的数学句子：\na. 9, 21, 14\nb. −7, 15, 0\nc. 11, −14, 5\nd. −20, −25, 18",
      type: "essay",
    },
    {
      number: 7,
      title: "用数轴进行加法",
      content:
        "使用数轴计算以下加法：\na. 4 + 6\nb. 8 + (−3)\nc. 6 + (−10)\nd. −4 + 7\ne. −8 + 5\nf. −7 + (−2)",
      type: "essay",
    },
    {
      number: 8,
      title: "整数加法",
      content:
        "不使用计算器，计算以下整数加法：\na. 35 + (−15)\nb. 12 + (−21)\nc. −9 + (−15)\nd. 56 + (−24)\ne. −58 + (−64)",
      type: "essay",
    },
  ],
  subtraction: [
    {
      number: 1,
      content:
        "a. 计算以下减法：\n(i) 7 − 15和15 − 7\n(ii) −12 − 6和6 − (−12)\n(iii) 30 − (−9)和−9 − 30\nb. 若x和y是任意整数，是否有x − y = y − x？\nc. 根据以上结果，整数减法是否满足交换律？",
      type: "essay",
    },
    {
      number: 2,
      content:
        "侦察无人机（A）、潜水艇（B）和珊瑚礁（C）的位置分别为海平面以上85 m、海平面以下−15 m和−45 m。以下位置之间的高度差是多少？\na. A与B\nb. C与B\nc. A与C",
      type: "essay",
      image: "/images/drone-kapal-selam.png",
    },
    {
      number: 3,
      content:
        "化简以下整数运算：\na. 8 − 21 + 15\nb. 14 + (−9) + (−18)\nc. −11 − 32 + 25\nd. 26 + (−14) − (−8)\ne. −22 − (−35) − (−12)\nf. −27 + 18 − (−24)\ng. −9 − 18 − 25\nh. −45 − (−14) + 22",
      type: "essay",
    },
    {
      number: 4,
      content:
        "螺旋桨飞机在无风时的巡航速度为250 km/h。飞机飞越风速为30 km/h的山区时，计算以下情况下飞机的实际速度：\na. 顺风飞行；\nb. 逆风飞行。",
      type: "essay",
    },
    {
      number: 5,
      content:
        "炼钢过程中，温度为1,250°C的熔融金属用特殊冷却液快速冷却，温度降至−15°C。冷却前后温度相差多少？",
      type: "essay",
    },
  ],
  multiplication: createMultiplicationQuestions([
    "计算以下乘法：",
    "求出应填入以下字母的数，使等式成立：",
    "计算以下整数混合运算：",
    "肉类冷藏柜内的温度为−6°C。停电期间，柜内温度每5分钟升高2°C。若停电持续30分钟，冷藏柜最终温度是多少？",
    "一份40题的学业能力测试中，答对一题得4分，答错一题得−2分，未答一题得−1分。一名考生答对31题，另有3题未答。考生的最终总分是多少？",
  ]),
  mixedOperations: [
    {
      number: 9,
      type: "essay",
      content:
        "比赛中，获胜得3分，平局得1分，失败得−2分。一支队伍参加了20场比赛，获胜10场、平局4场。该队总共得多少分？",
    },
    {
      number: 10,
      type: "essay",
      content:
        "一场50题的英语测试中，答对一题得4分，答错一题得−2分，未答一题得−1分。一名考生答了44题，其中36题正确。该考生得多少分？",
    },
    {
      number: 11,
      type: "essay",
      content:
        "观察以下城市的气温：\n维也纳 −7°C\n首尔 −1°C\n巴格达 39°C\n泗水 33°C\n以下哪项温差说法正确？\n− 维也纳与首尔：−6°C\n− 巴格达与维也纳：30°C\n− 泗水与首尔：34°C\n− 泗水与维也纳：39°C",
    },
    {
      number: 12,
      type: "essay",
      content:
        "一位摊主每4个油炸点心卖$5,000。一名顾客买了32个，并支付$50,000。顾客应找回多少零钱？",
    },
    {
      number: 13,
      type: "essay",
      content:
        "莫斯科的气温是11°C。下雪时，气温每15分钟下降4°C。下雪1小时后，莫斯科的气温是多少？",
    },
    {
      number: 14,
      type: "essay",
      content:
        "运算“*”表示将第一个数乘以第二个数的两倍，再把第二个数加到结果上。5 * 3的结果是多少？",
    },
    {
      number: 15,
      type: "essay",
      content:
        "运算“#”表示将第一个数乘以第二个数，再从结果中减去第二个数的两倍。5 # (−4)的结果是多少？",
    },
  ],
  lcmGcf: [
    {
      number: 1,
      type: "essay",
      content:
        "a. 写出小于60的6的倍数和8的倍数。\nb. 找出6和8的公倍数。\nc. 6和8的最小公倍数是多少？",
    },
    {
      number: 2,
      type: "essay",
      content:
        "a. 写出小于50的3、6和9的倍数。\nb. 找出3、6和9的公倍数。\nc. 3、6和9的最小公倍数是多少？",
    },
    {
      number: 3,
      type: "essay",
      content:
        "a. 写出42和56的因数。\nb. 找出42和56的公因数。\nc. 42和56的最大公因数是多少？",
    },
    {
      number: 4,
      type: "essay",
      content:
        "a. 写出40、60和100的因数。\nb. 找出40、60和100的公因数。\nc. 40、60和100的最大公因数是多少？",
    },
    {
      number: 5,
      type: "essay",
      content:
        "求以下各组数的最小公倍数：\na. 18和45\nb. 20和50\nc. 28、42和70",
    },
    {
      number: 6,
      type: "essay",
      content:
        "求以下各组数的最大公因数：\na. 48和72\nb. 90和120\nc. 36、54和90",
    },
    {
      number: 7,
      type: "essay",
      content:
        "一家灯饰店有三种装饰灯。红灯每20分钟亮一次，黄灯每30分钟亮一次，绿灯每40分钟亮一次。如果三盏灯在19:00同时亮起，它们下一次同时亮起是几点？",
    },
    {
      number: 8,
      type: "essay",
      content:
        "保安A每3天值班一次，保安B每4天一次，保安C每5天一次。如果他们在5月1日同时值班，下一次同时值班是什么时候？",
    },
    {
      number: 9,
      type: "essay",
      content:
        "有72个咸鸭蛋、54个鸡蛋和90个鸭蛋要放入若干容器。每个容器中每种蛋的数量都相同，最多需要多少个容器？",
    },
    {
      number: 10,
      type: "essay",
      content:
        "社会服务委员会准备了120本笔记本和80支铅笔。若将它们平均分给有需要的儿童，最多可以帮助多少名儿童？",
    },
  ],
};

const ru: Translation = {
  categories: {
    addition: "Сложение целых чисел",
    subtraction: "Вычитание целых чисел",
    multiplication: "Умножение целых чисел",
    mixedOperations: "Смешанные действия с целыми числами",
    lcmGcf: "НОК и НОД",
  },
  legacyOptions: {
    25: [
      "A. 15 м выше −25 м",
      "B. −50 м выше −10 м",
      "C. −10 м выше −50 м",
      "D. −25 м ниже 15 м",
    ],
    27: ["a. 18°C выше 14°C", "b. −3°C выше −1°C", "c. 2°C выше −8°C"],
    33: [
      "A. Разность положений A и B равна 100 м",
      "B. Разность положений C и B равна 30 м",
      "C. Разность положений A и C равна 130 м",
      "D. Положение C выше положения A",
    ],
    35: [
      "A. Скорость по ветру равна 280 км/ч",
      "B. Скорость против ветра равна 220 км/ч",
      "C. Разность скоростей равна 30 км/ч",
      "D. Скорость против ветра выше скорости по ветру",
    ],
    36: ["A. 1 235°C", "B. 1 250°C", "C. 1 265°C", "D. 1 275°C"],
    51: ["A. 13 человек", "B. 15 человек", "C. 17 человек", "D. 19 человек"],
    52: [
      "A. Разность температур Вены и Сеула равна −6°C",
      "B. Разность температур Багдада и Вены равна 30°C",
      "C. Разность температур Сурабаи и Сеула равна 34°C",
      "D. Разность температур Сурабаи и Вены равна 39°C",
    ],
    53: ["A. $5 000", "B. $8 000", "C. $10 000", "D. $12 000"],
    63: ["A. 20,00", "B. 20,30", "C. 21,00", "D. 22,00"],
    64: ["A. 30 мая", "B. 15 июня", "C. 30 июня", "D. 1 июля"],
    65: [
      "A. 9 контейнеров",
      "B. 12 контейнеров",
      "C. 18 контейнеров",
      "D. 36 контейнеров",
    ],
    66: ["A. 20 человек", "B. 30 человек", "C. 40 человек", "D. 60 человек"],
  },
  addition: [
    {
      number: 1,
      title: "Изменение температуры",
      content:
        "Однажды утром температура в холодильной камере составляла 4°C. Какой станет температура после следующих изменений?\na. Температура повысится на 7°C.\nb. Температура понизится на 12°C.",
      type: "essay",
    },
    {
      number: 2,
      title: "Высота и глубина",
      content:
        "Следующие пары чисел обозначают высоту места или глубину ныряльщика относительно уровня моря. В каждой паре определите, какое положение выше:\na. 15 м и −25 м\nb. −50 м и −10 м",
      type: "essay",
    },
    {
      number: 3,
      title: "Разность температур",
      content:
        "Температура в обычной комнате составляет 25°C. В морозильной камере на 33°C холоднее. Какова текущая температура в морозильной камере?",
      type: "essay",
    },
    {
      number: 4,
      title: "Сравнение температур",
      content:
        "Определите, какая температура выше в каждой паре:\na. 18°C и 14°C\nb. 5°C и 0°C\nc. 0°C и −7°C\nd. −3°C и −1°C\ne. −8°C и 2°C",
      type: "essay",
    },
    {
      number: 5,
      title: "Знаки неравенства",
      content:
        "Вставьте знак > или < так, чтобы каждое математическое выражение стало верным:\na. 52 ... −31\nb. 74 ... −92\nc. −41 ... 55\nd. −95 ... 112\ne. −18 ... −14",
      type: "essay",
    },
    {
      number: 6,
      title: "Упорядочивание целых чисел",
      content:
        "Расположите числа по возрастанию (от наименьшего к наибольшему) и вставьте знак <:\na. 9, 21, 14\nb. −7, 15, 0\nc. 11, −14, 5\nd. −20, −25, 18",
      type: "essay",
    },
    {
      number: 7,
      title: "Сложение на числовой прямой",
      content:
        "Используйте числовую прямую, чтобы вычислить:\na. 4 + 6\nb. 8 + (−3)\nc. 6 + (−10)\nd. −4 + 7\ne. −8 + 5\nf. −7 + (−2)",
      type: "essay",
    },
    {
      number: 8,
      title: "Сложение целых чисел",
      content:
        "Вычислите суммы, не пользуясь калькулятором:\na. 35 + (−15)\nb. 12 + (−21)\nc. −9 + (−15)\nd. 56 + (−24)\ne. −58 + (−64)",
      type: "essay",
    },
  ],
  subtraction: [
    {
      number: 1,
      content:
        "a. Вычислите разности:\n(i) 7 − 15 и 15 − 7\n(ii) −12 − 6 и 6 − (−12)\n(iii) 30 − (−9) и −9 − 30\nb. Если x и y — любые целые числа, верно ли, что x − y = y − x?\nc. Следует ли из результатов выше, что вычитание целых чисел коммутативно?",
      type: "essay",
    },
    {
      number: 2,
      content:
        "Положения разведывательного дрона (A), подводной лодки (B) и кораллового рифа (C) составляют соответственно 85 м над уровнем моря, −15 м и −45 м относительно уровня моря. Найдите разность высот между положениями:\na. A и B\nb. C и B\nc. A и C",
      type: "essay",
      image: "/images/drone-kapal-selam.png",
    },
    {
      number: 3,
      content:
        "Упростите следующие выражения с целыми числами:\na. 8 − 21 + 15\nb. 14 + (−9) + (−18)\nc. −11 − 32 + 25\nd. 26 + (−14) − (−8)\ne. −22 − (−35) − (−12)\nf. −27 + 18 − (−24)\ng. −9 − 18 − 25\nh. −45 − (−14) + 22",
      type: "essay",
    },
    {
      number: 4,
      content:
        "Крейсерская скорость самолёта с пропеллером в штиль составляет 250 км/ч. Самолёт летит над горной местностью, где скорость ветра равна 30 км/ч. Найдите фактическую скорость самолёта:\na. при полёте по ветру;\nb. при полёте против ветра.",
      type: "essay",
    },
    {
      number: 5,
      content:
        "При производстве стали расплавленный металл температурой 1 250°C быстро охлаждают специальной жидкостью до −15°C. Чему равна разность температур до и после охлаждения?",
      type: "essay",
    },
  ],
  multiplication: createMultiplicationQuestions([
    "Вычислите произведения:",
    "Найдите числа, которые нужно подставить вместо букв, чтобы равенства стали верными:",
    "Вычислите значения выражений:",
    "Температура в холодильнике для мяса равна −6°C. Во время отключения электричества она повышается на 2°C каждые 5 минут. Найдите конечную температуру, если электричества не было 30 минут.",
    "В тесте на академические способности из 40 заданий за правильный ответ начисляют 4 балла, за неправильный снимают 2 балла, а за пропуск снимают 1 балл. Участник правильно ответил на 31 задание и пропустил 3. Сколько баллов он набрал?",
  ]),
  mixedOperations: [
    {
      number: 9,
      type: "essay",
      content:
        "В соревновании за победу дают 3 очка, за ничью — 1, а за поражение снимают 2 очка. Команда сыграла 20 матчей, одержала 10 побед и сыграла 4 раза вничью. Сколько очков набрала команда?",
    },
    {
      number: 10,
      type: "essay",
      content:
        "В тесте по английскому языку из 50 заданий за правильный ответ начисляют 4 балла, за неправильный снимают 2, а за пропуск снимают 1 балл. Участник ответил на 44 задания, из них 36 правильно. Сколько баллов он набрал?",
    },
    {
      number: 11,
      type: "essay",
      content:
        "Рассмотрите температуру воздуха в нескольких городах:\nВена −7°C\nСеул −1°C\nБагдад 39°C\nСурабая 33°C\nКакое утверждение о разности температур верно?\n− Вена и Сеул: −6°C\n− Багдад и Вена: 30°C\n− Сурабая и Сеул: 34°C\n− Сурабая и Вена: 39°C",
    },
    {
      number: 12,
      type: "essay",
      content:
        "Продавец продаёт жареные закуски по $5 000 за 4 штуки. Покупатель взял 32 штуки и заплатил $50 000. Сколько сдачи он получит?",
    },
    {
      number: 13,
      type: "essay",
      content:
        "Температура в Москве равна 11°C. Во время снегопада она понижается на 4°C каждые 15 минут. Какой станет температура через 1 час снегопада?",
    },
    {
      number: 14,
      type: "essay",
      content:
        "Операция «*» означает, что первое число умножают на удвоенное второе число, а затем прибавляют второе число. Чему равно 5 * 3?",
    },
    {
      number: 15,
      type: "essay",
      content:
        "Операция «#» означает, что первое число умножают на второе, а затем из результата вычитают удвоенное второе число. Чему равно 5 # (−4)?",
    },
  ],
  lcmGcf: [
    {
      number: 1,
      type: "essay",
      content:
        "a. Запишите числа, кратные 6 и 8 и меньшие 60.\nb. Найдите общие кратные 6 и 8.\nc. Чему равно НОК чисел 6 и 8?",
    },
    {
      number: 2,
      type: "essay",
      content:
        "a. Запишите числа, кратные 3, 6 и 9 и меньшие 50.\nb. Найдите общие кратные 3, 6 и 9.\nc. Чему равно НОК чисел 3, 6 и 9?",
    },
    {
      number: 3,
      type: "essay",
      content:
        "a. Запишите делители чисел 42 и 56.\nb. Найдите общие делители 42 и 56.\nc. Чему равен НОД чисел 42 и 56?",
    },
    {
      number: 4,
      type: "essay",
      content:
        "a. Запишите делители чисел 40, 60 и 100.\nb. Найдите общие делители 40, 60 и 100.\nc. Чему равен НОД чисел 40, 60 и 100?",
    },
    {
      number: 5,
      type: "essay",
      content:
        "Найдите НОК следующих чисел:\na. 18 и 45\nb. 20 и 50\nc. 28, 42 и 70",
    },
    {
      number: 6,
      type: "essay",
      content:
        "Найдите НОД следующих чисел:\na. 48 и 72\nb. 90 и 120\nc. 36, 54 и 90",
    },
    {
      number: 7,
      type: "essay",
      content:
        "В магазине есть три вида декоративных ламп. Красная загорается каждые 20 минут, жёлтая — каждые 30 минут, зелёная — каждые 40 минут. Если все лампы загорелись одновременно в 19:00, когда они загорятся вместе в следующий раз?",
    },
    {
      number: 8,
      type: "essay",
      content:
        "Охранник A дежурит каждые 3 дня, охранник B — каждые 4 дня, а охранник C — каждые 5 дней. Если 1 мая они дежурили вместе, когда это произойдёт снова?",
    },
    {
      number: 9,
      type: "essay",
      content:
        "Есть 72 солёных яйца, 54 куриных яйца и 90 утиных яиц. Их нужно разложить по контейнерам так, чтобы в каждом было одинаковое количество яиц каждого вида. Какое наибольшее число контейнеров можно использовать?",
    },
    {
      number: 10,
      type: "essay",
      content:
        "Комитет социальной помощи подготовил 120 тетрадей и 80 карандашей. Их нужно поровну раздать детям, нуждающимся в помощи. Какое наибольшее число детей может получить набор?",
    },
  ],
};

export const BANK_SOAL_BILANGAN_BULAT_PRACTICE_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;

export type BilanganBulatPracticeTranslation = typeof id;
