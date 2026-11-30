import type { Language } from "@/contexts/LanguageContext";

type QuestionCategory = "multipleChoice" | "multipleSelect" | "trueFalse";

type TkaQuestionText = {
  no: number;
  category: QuestionCategory;
  prompt: string;
  options?: string[];
  statementList?: string[];
};

type TkaTranslation = {
  categories: Record<QuestionCategory, string>;
  questions: TkaQuestionText[];
};

const id: TkaTranslation = {
  categories: {
    multipleChoice: "TKA Bilangan Bulat · Pilihan Ganda",
    multipleSelect: "TKA Bilangan Bulat · Pilihan Ganda Kompleks",
    trueFalse: "TKA Bilangan Bulat · Benar/Salah",
  },
  questions: [
    {
      no: 1,
      category: "multipleChoice",
      prompt: "Tentukan nilai −18 + 42 ÷ (−6) × 3 adalah ....",
    },
    {
      no: 2,
      category: "multipleSelect",
      prompt:
        "Pilih semua pernyataan yang tepat berdasarkan informasi berikut.",
    },
    {
      no: 3,
      category: "trueFalse",
      prompt:
        "Nilailah setiap pernyataan berikut dengan memilih Benar atau Salah.",
      options: [
        "a. (−7) × 4 = −28",
        "b. −9 − (−7) = −16",
        "c. 0 adalah bilangan bulat yang bukan positif dan bukan negatif",
      ],
    },
    {
      no: 4,
      category: "multipleChoice",
      prompt:
        "Suhu di puncak gunung adalah −4°C. Suhu di kaki gunung 23°C lebih tinggi dari suhu di puncak. Suhu di kaki gunung adalah ....",
    },
    {
      no: 5,
      category: "multipleChoice",
      prompt:
        'Operasi "★" didefinisikan sebagai a ★ b = 3a − 2b. Nilai dari (−2) ★ 4 adalah ....',
    },
    {
      no: 6,
      category: "multipleChoice",
      prompt:
        "Kompetisi matematika memberi skor +4 untuk jawaban benar, −2 untuk jawaban salah, dan 0 untuk tidak dijawab. Dari 20 soal, seorang siswa menjawab 17 soal dengan 12 jawaban benar. Berapa skor siswa tersebut?",
    },
    {
      no: 7,
      category: "multipleSelect",
      prompt:
        "Perhatikan ekspresi 24 − 8 × 3 + 12 ÷ 4. Manakah pernyataan berikut yang BENAR? Pilih semua yang benar.",
      options: [
        "A. Langkah pertama: kerjakan 8 × 3 = 24",
        "B. Nilai ekspresi tersebut adalah 12",
        "C. Setelah kali/bagi, ekspresi menjadi 24 − 24 + 3",
        "D. Nilai ekspresi tersebut adalah 3",
      ],
    },
    {
      no: 8,
      category: "trueFalse",
      prompt:
        "Nilailah setiap pernyataan suhu berikut dengan memilih Benar atau Salah.",
      options: [
        "a. Jika suhu mula-mula −5°C lalu turun 3°C, suhu akhirnya −8°C",
        "b. Selisih suhu −10°C dan 15°C adalah 5°C",
        "c. Suhu −3°C lebih dingin dari suhu −7°C",
      ],
    },
    {
      no: 9,
      category: "multipleChoice",
      prompt: "Perhatikan gambar berikut. Pernyataan yang BENAR adalah ....",
      statementList: [
        "(i) P < R",
        "(ii) Q = −2",
        "(iii) Nilai terbesar adalah R",
        "(iv) P < Q, Q > R, dan R < S",
      ],
      options: [
        "A. (i) dan (ii)",
        "B. (ii) dan (iii)",
        "C. (ii) dan (iv)",
        "D. (iii) dan (iv)",
      ],
    },
    {
      no: 10,
      category: "multipleSelect",
      prompt:
        "Diketahui p = −6 × 4 ÷ 8 dan q = 11 − 16 − (−8). Pilih semua pernyataan yang tepat.",
      options: [
        "A. Nilai p adalah −3",
        "B. Nilai q adalah −3",
        "C. Hasil dari p × q − 5 adalah −14",
        "D. Hasil dari p + q adalah 6",
      ],
    },
    {
      no: 11,
      category: "multipleChoice",
      prompt: "Tentukan nilai (15 − (−3)) × 2 ÷ (−9 − 3 + 6) adalah ....",
    },
    {
      no: 12,
      category: "trueFalse",
      prompt:
        'Operasi "⋄" didefinisikan sebagai: kalikan bilangan pertama dengan −5, kemudian tambahkan dua kali bilangan kedua. Tentukan Benar atau Salah!',
      options: [
        "a. Hasil dari 3 ⋄ (−4) adalah −23",
        "b. Jika x = −2, hasil dari x ⋄ 6 adalah −2",
        "c. Hasil dari 5 ⋄ (−1) adalah −27",
      ],
    },
    {
      no: 13,
      category: "multipleSelect",
      prompt:
        "Empat gelas diberi nama W, X, Y, dan Z. Pilih semua pernyataan yang benar berdasarkan gambar!",
      options: [
        "Gelas dengan suhu air terendah adalah gelas X",
        "Selisih suhu gelas X dan gelas Y adalah 21°C",
        "Urutan suhu dari terendah ke tertinggi adalah X, Y, Z, W",
      ],
    },
    {
      no: 14,
      category: "trueFalse",
      prompt:
        "Berdasarkan data suhu keempat gelas (W = 18°C, X = 25°C, Y = −4°C, Z = 7°C), tentukan Benar atau Salah!",
      options: [
        "a. Suhu air dalam gelas Y lebih rendah daripada suhu air dalam gelas Z",
        "b. Selisih suhu air gelas X dan gelas W adalah 6°C",
        "c. Suhu air gelas W lebih tinggi dari gelas Z, tetapi lebih rendah dari gelas X",
      ],
    },
    {
      no: 15,
      category: "multipleChoice",
      prompt:
        "Pemilik toko mencatat keuntungan dan kerugian selama 4 hari: untung Rp85.000, rugi Rp32.000, untung Rp64.000, dan rugi Rp45.000. Keuntungan bersih selama 4 hari adalah ....",
      options: ["A. Rp72.000", "B. Rp64.000", "C. Rp56.000", "D. Rp48.000"],
    },
    {
      no: 16,
      category: "multipleChoice",
      prompt:
        "Suhu udara di tepi pantai adalah 32°C, sedangkan suhu udara di puncak gunung terdekat adalah −6°C. Selisih suhu kedua tempat tersebut adalah ....",
    },
    {
      no: 17,
      category: "multipleSelect",
      prompt:
        "Sebuah kapal selam berada pada kedalaman 8 m di bawah permukaan laut. Helikopter berada pada ketinggian 45 m. Kapal selam kemudian menyelam 12 m lebih dalam. Pilih semua pernyataan yang benar!",
      options: [
        "A. Posisi awal kapal selam pada garis bilangan adalah −8",
        "B. Ketinggian helikopter dari permukaan laut adalah 45 m",
        "C. Posisi akhir kapal selam adalah −12 m",
        "D. Jarak helikopter dari posisi akhir kapal selam adalah 65 m",
      ],
    },
    {
      no: 18,
      category: "multipleChoice",
      prompt:
        "Faktorisasi prima dari 900 dapat dinyatakan dalam bentuk 2ᵃ × 3ᵇ × 5ᶜ. Nilai dari a + b + c adalah ....",
    },
    {
      no: 19,
      category: "multipleChoice",
      prompt:
        "Seorang siswa membeli 3 buku tulis seharga Rp7.800 per buku dan 2 pensil seharga Rp3.200 per buah. Ia membayar dengan Rp40.000. Berdasarkan taksiran yang paling tepat, pernyataan yang benar adalah ....",
      options: [
        "A. Uangnya tidak cukup untuk membayar semua barang",
        "B. Uangnya pas, tidak ada kembalian",
        "C. Uangnya cukup, estimasi kembalian sekitar Rp10.000",
        "D. Uangnya cukup, estimasi kembalian sekitar Rp5.000",
      ],
    },
    {
      no: 20,
      category: "multipleChoice",
      prompt:
        "Sebuah baling-baling berputar 80 kali setiap 12 menit. Banyak putaran selama 1 jam adalah ....",
      options: ["A. 320 kali", "B. 360 kali", "C. 400 kali", "D. 480 kali"],
    },
    {
      no: 21,
      category: "multipleSelect",
      prompt:
        "Harga beras Rp19.750 per kg. Pemilik warung membeli 12,3 kg. Estimasi yang tepat adalah ....",
      options: [
        "A. Total biaya kurang dari Rp260.000,00",
        "B. Total biaya lebih dari Rp220.000,00",
        "C. Estimasi 12 × Rp20.000 masuk akal",
        "D. Nilainya mendekati Rp300.000,00",
      ],
    },
    {
      no: 22,
      category: "multipleSelect",
      prompt:
        "Tentukan semua estimasi yang masuk akal untuk pembelian 12,3 kg beras seharga Rp19.750 per kg.",
      options: [
        "A. Biaya lebih dari Rp220.000,00",
        "B. Biaya kurang dari Rp260.000,00",
        "C. 12 × Rp20.000 adalah estimasi yang masuk akal",
        "D. Biaya mendekati Rp300.000,00",
      ],
    },
  ],
};

type Translation = typeof id;

const en: Translation = {
  categories: {
    multipleChoice: "TKA Integers · Multiple Choice",
    multipleSelect: "TKA Integers · Select All That Apply",
    trueFalse: "TKA Integers · True/False",
  },
  questions: [
    {
      no: 1,
      category: "multipleChoice",
      prompt: "Evaluate −18 + 42 ÷ (−6) × 3.",
    },
    {
      no: 2,
      category: "multipleSelect",
      prompt:
        "Choose all statements that are true based on the information below.",
    },
    {
      no: 3,
      category: "trueFalse",
      prompt: "Mark each statement True or False.",
      options: [
        "a. (−7) × 4 = −28",
        "b. −9 − (−7) = −16",
        "c. 0 is an integer that is neither positive nor negative",
      ],
    },
    {
      no: 4,
      category: "multipleChoice",
      prompt:
        "The temperature at a mountain summit is −4°C. The temperature at its base is 23°C higher. What is the temperature at the base?",
    },
    {
      no: 5,
      category: "multipleChoice",
      prompt: 'The operation "★" is defined by a ★ b = 3a − 2b. Find (−2) ★ 4.',
    },
    {
      no: 6,
      category: "multipleChoice",
      prompt:
        "In a math contest, a correct answer earns +4 points, an incorrect answer earns −2 points, and an unanswered question earns 0 points. There are 20 questions. A student answers 17, of which 12 are correct. What is the student's score?",
    },
    {
      no: 7,
      category: "multipleSelect",
      prompt:
        "Consider the expression 24 − 8 × 3 + 12 ÷ 4. Which statements are true? Select all that apply.",
      options: [
        "A. First, calculate 8 × 3 = 24",
        "B. The value of the expression is 12",
        "C. After multiplication and division, the expression becomes 24 − 24 + 3",
        "D. The value of the expression is 3",
      ],
    },
    {
      no: 8,
      category: "trueFalse",
      prompt: "Mark each statement about temperature True or False.",
      options: [
        "a. If the temperature starts at −5°C and drops by 3°C, it ends at −8°C",
        "b. The difference between −10°C and 15°C is 5°C",
        "c. −3°C is colder than −7°C",
      ],
    },
    {
      no: 9,
      category: "multipleChoice",
      prompt: "Look at the number line. Which statements are true?",
      statementList: [
        "(i) P < R",
        "(ii) Q = −2",
        "(iii) R is the greatest value",
        "(iv) P < Q, Q > R, and R < S",
      ],
      options: [
        "A. (i) and (ii)",
        "B. (ii) and (iii)",
        "C. (ii) and (iv)",
        "D. (iii) and (iv)",
      ],
    },
    {
      no: 10,
      category: "multipleSelect",
      prompt:
        "Given p = −6 × 4 ÷ 8 and q = 11 − 16 − (−8), select all true statements.",
      options: [
        "A. The value of p is −3",
        "B. The value of q is −3",
        "C. The value of p × q − 5 is −14",
        "D. The value of p + q is 6",
      ],
    },
    {
      no: 11,
      category: "multipleChoice",
      prompt: "Evaluate (15 − (−3)) × 2 ÷ (−9 − 3 + 6).",
    },
    {
      no: 12,
      category: "trueFalse",
      prompt:
        'The operation "⋄" is defined as follows: multiply the first number by −5, then add twice the second number. Mark each statement True or False.',
      options: [
        "a. The value of 3 ⋄ (−4) is −23",
        "b. If x = −2, the value of x ⋄ 6 is −2",
        "c. The value of 5 ⋄ (−1) is −27",
      ],
    },
    {
      no: 13,
      category: "multipleSelect",
      prompt:
        "Four glasses are labeled W, X, Y, and Z. Based on the diagram, select all true statements.",
      options: [
        "The water in glass X has the lowest temperature",
        "The temperature difference between glasses X and Y is 21°C",
        "From lowest to highest, the temperatures are X, Y, Z, W",
      ],
    },
    {
      no: 14,
      category: "trueFalse",
      prompt:
        "Based on the temperatures in the four glasses (W = 18°C, X = 25°C, Y = −4°C, Z = 7°C), mark each statement True or False.",
      options: [
        "a. The water in glass Y is colder than the water in glass Z",
        "b. The temperature difference between glasses X and W is 6°C",
        "c. The water in glass W is warmer than in glass Z but colder than in glass X",
      ],
    },
    {
      no: 15,
      category: "multipleChoice",
      prompt:
        "A shop owner records the store's profits and losses over four days: a profit of $85,000, a loss of $32,000, a profit of $64,000, and a loss of $45,000. What is the net profit over the four days?",
      options: ["A. $72,000", "B. $64,000", "C. $56,000", "D. $48,000"],
    },
    {
      no: 16,
      category: "multipleChoice",
      prompt:
        "The air temperature at the coast is 32°C, while the temperature at the peak of a nearby mountain is −6°C. What is the difference between the two temperatures?",
    },
    {
      no: 17,
      category: "multipleSelect",
      prompt:
        "A submarine is 8 m below sea level. A helicopter is 45 m above sea level. The submarine then dives 12 m deeper. Select all true statements.",
      options: [
        "A. The submarine's initial position on a number line is −8",
        "B. The helicopter is 45 m above sea level",
        "C. The submarine's final position is −12 m",
        "D. The distance from the helicopter to the submarine's final position is 65 m",
      ],
    },
    {
      no: 18,
      category: "multipleChoice",
      prompt:
        "The prime factorization of 900 can be written as 2ᵃ × 3ᵇ × 5ᶜ. What is a + b + c?",
    },
    {
      no: 19,
      category: "multipleChoice",
      prompt:
        "A student buys 3 notebooks at $7,800 each and 2 pencils at $3,200 each. The student pays with $40,000. Based on the most reasonable estimate, which statement is correct?",
      options: [
        "A. The student does not have enough money to pay for all the items",
        "B. The exact amount is paid, with no change",
        "C. There is enough money, with about $10,000 in change",
        "D. There is enough money, with about $5,000 in change",
      ],
    },
    {
      no: 20,
      category: "multipleChoice",
      prompt:
        "A propeller rotates 80 times every 12 minutes. How many rotations does it make in 1 hour?",
      options: [
        "A. 320 rotations",
        "B. 360 rotations",
        "C. 400 rotations",
        "D. 480 rotations",
      ],
    },
    {
      no: 21,
      category: "multipleSelect",
      prompt:
        "Rice costs $19,750 per kg. A shopkeeper buys 12.3 kg. Which estimates are reasonable?",
      options: [
        "A. The total cost is less than $260,000.00",
        "B. The total cost is more than $220,000.00",
        "C. 12 × $20,000 is a reasonable estimate",
        "D. The total is close to $300,000.00",
      ],
    },
    {
      no: 22,
      category: "multipleSelect",
      prompt:
        "Select all reasonable estimates for buying 12.3 kg of rice at $19,750 per kg.",
      options: [
        "A. The cost is more than $220,000.00",
        "B. The cost is less than $260,000.00",
        "C. 12 × $20,000 is a reasonable estimate",
        "D. The cost is close to $300,000.00",
      ],
    },
  ],
};

const msMY: Translation = {
  categories: {
    multipleChoice: "TKA Integer · Soalan Aneka Pilihan",
    multipleSelect: "TKA Integer · Pilih Semua yang Berkenaan",
    trueFalse: "TKA Integer · Betul/Salah",
  },
  questions: [
    {
      no: 1,
      category: "multipleChoice",
      prompt: "Hitung nilai −18 + 42 ÷ (−6) × 3.",
    },
    {
      no: 2,
      category: "multipleSelect",
      prompt:
        "Pilih semua pernyataan yang benar berdasarkan maklumat di bawah.",
    },
    {
      no: 3,
      category: "trueFalse",
      prompt: "Tandakan Betul atau Salah bagi setiap pernyataan.",
      options: [
        "a. (−7) × 4 = −28",
        "b. −9 − (−7) = −16",
        "c. 0 ialah integer yang bukan positif dan bukan negatif",
      ],
    },
    {
      no: 4,
      category: "multipleChoice",
      prompt:
        "Suhu di puncak gunung ialah −4°C. Suhu di kaki gunung 23°C lebih tinggi daripada suhu di puncak. Berapakah suhu di kaki gunung?",
    },
    {
      no: 5,
      category: "multipleChoice",
      prompt:
        'Operasi "★" ditakrifkan sebagai a ★ b = 3a − 2b. Hitung nilai (−2) ★ 4.',
    },
    {
      no: 6,
      category: "multipleChoice",
      prompt:
        "Dalam pertandingan matematik, jawapan betul mendapat +4 mata, jawapan salah mendapat −2 mata, dan soalan yang tidak dijawab mendapat 0 mata. Daripada 20 soalan, seorang murid menjawab 17 soalan dan 12 daripadanya betul. Berapakah markah murid itu?",
    },
    {
      no: 7,
      category: "multipleSelect",
      prompt:
        "Perhatikan ungkapan 24 − 8 × 3 + 12 ÷ 4. Pernyataan yang manakah betul? Pilih semua yang berkenaan.",
      options: [
        "A. Langkah pertama ialah mengira 8 × 3 = 24",
        "B. Nilai ungkapan itu ialah 12",
        "C. Selepas darab dan bahagi, ungkapan menjadi 24 − 24 + 3",
        "D. Nilai ungkapan itu ialah 3",
      ],
    },
    {
      no: 8,
      category: "trueFalse",
      prompt: "Tandakan Betul atau Salah bagi setiap pernyataan tentang suhu.",
      options: [
        "a. Jika suhu bermula pada −5°C lalu turun 3°C, suhu akhirnya ialah −8°C",
        "b. Beza suhu −10°C dengan 15°C ialah 5°C",
        "c. −3°C lebih sejuk daripada −7°C",
      ],
    },
    {
      no: 9,
      category: "multipleChoice",
      prompt: "Perhatikan garis nombor. Pernyataan yang manakah betul?",
      statementList: [
        "(i) P < R",
        "(ii) Q = −2",
        "(iii) Nilai terbesar ialah R",
        "(iv) P < Q, Q > R dan R < S",
      ],
      options: [
        "A. (i) dan (ii)",
        "B. (ii) dan (iii)",
        "C. (ii) dan (iv)",
        "D. (iii) dan (iv)",
      ],
    },
    {
      no: 10,
      category: "multipleSelect",
      prompt:
        "Diberi p = −6 × 4 ÷ 8 dan q = 11 − 16 − (−8). Pilih semua pernyataan yang betul.",
      options: [
        "A. Nilai p ialah −3",
        "B. Nilai q ialah −3",
        "C. Nilai p × q − 5 ialah −14",
        "D. Nilai p + q ialah 6",
      ],
    },
    {
      no: 11,
      category: "multipleChoice",
      prompt: "Hitung nilai (15 − (−3)) × 2 ÷ (−9 − 3 + 6).",
    },
    {
      no: 12,
      category: "trueFalse",
      prompt:
        'Operasi "⋄" ditakrifkan begini: darabkan nombor pertama dengan −5, kemudian tambah dua kali nombor kedua. Tandakan Betul atau Salah bagi setiap pernyataan.',
      options: [
        "a. Nilai 3 ⋄ (−4) ialah −23",
        "b. Jika x = −2, nilai x ⋄ 6 ialah −2",
        "c. Nilai 5 ⋄ (−1) ialah −27",
      ],
    },
    {
      no: 13,
      category: "multipleSelect",
      prompt:
        "Empat gelas dilabelkan W, X, Y dan Z. Berdasarkan rajah, pilih semua pernyataan yang betul.",
      options: [
        "Suhu air dalam gelas X paling rendah",
        "Beza suhu gelas X dengan gelas Y ialah 21°C",
        "Susunan suhu daripada paling rendah kepada paling tinggi ialah X, Y, Z, W",
      ],
    },
    {
      no: 14,
      category: "trueFalse",
      prompt:
        "Berdasarkan suhu dalam empat gelas (W = 18°C, X = 25°C, Y = −4°C, Z = 7°C), tandakan Betul atau Salah bagi setiap pernyataan.",
      options: [
        "a. Air dalam gelas Y lebih sejuk daripada air dalam gelas Z",
        "b. Beza suhu air dalam gelas X dengan gelas W ialah 6°C",
        "c. Air dalam gelas W lebih panas daripada gelas Z tetapi lebih sejuk daripada gelas X",
      ],
    },
    {
      no: 15,
      category: "multipleChoice",
      prompt:
        "Seorang pemilik kedai mencatat keuntungan dan kerugian selama 4 hari: untung $85,000, rugi $32,000, untung $64,000 dan rugi $45,000. Berapakah keuntungan bersih sepanjang 4 hari itu?",
      options: ["A. $72,000", "B. $64,000", "C. $56,000", "D. $48,000"],
    },
    {
      no: 16,
      category: "multipleChoice",
      prompt:
        "Suhu udara di tepi pantai ialah 32°C, manakala suhu di puncak gunung berhampiran ialah −6°C. Berapakah beza suhu di kedua-dua tempat itu?",
    },
    {
      no: 17,
      category: "multipleSelect",
      prompt:
        "Sebuah kapal selam berada 8 m di bawah paras laut. Sebuah helikopter berada 45 m di atas paras laut. Kapal selam itu kemudian menyelam 12 m lebih dalam. Pilih semua pernyataan yang betul.",
      options: [
        "A. Kedudukan awal kapal selam pada garis nombor ialah −8",
        "B. Helikopter berada 45 m di atas paras laut",
        "C. Kedudukan akhir kapal selam ialah −12 m",
        "D. Jarak dari helikopter ke kedudukan akhir kapal selam ialah 65 m",
      ],
    },
    {
      no: 18,
      category: "multipleChoice",
      prompt:
        "Pemfaktoran perdana bagi 900 boleh ditulis dalam bentuk 2ᵃ × 3ᵇ × 5ᶜ. Berapakah nilai a + b + c?",
    },
    {
      no: 19,
      category: "multipleChoice",
      prompt:
        "Seorang murid membeli 3 buah buku nota pada harga $7,800 setiap satu dan 2 batang pensel pada harga $3,200 setiap satu. Murid itu membayar dengan $40,000. Berdasarkan anggaran yang paling munasabah, pernyataan yang manakah betul?",
      options: [
        "A. Wang murid itu tidak mencukupi untuk membayar semua barang",
        "B. Bayaran tepat, tiada baki",
        "C. Wang mencukupi, dengan baki kira-kira $10,000",
        "D. Wang mencukupi, dengan baki kira-kira $5,000",
      ],
    },
    {
      no: 20,
      category: "multipleChoice",
      prompt:
        "Sebuah kipas berputar 80 kali setiap 12 minit. Berapa kalikah kipas itu berputar dalam 1 jam?",
      options: ["A. 320 kali", "B. 360 kali", "C. 400 kali", "D. 480 kali"],
    },
    {
      no: 21,
      category: "multipleSelect",
      prompt:
        "Harga beras ialah $19,750 sekilogram. Seorang peniaga membeli 12.3 kg. Anggaran yang manakah munasabah?",
      options: [
        "A. Jumlah kos kurang daripada $260,000.00",
        "B. Jumlah kos lebih daripada $220,000.00",
        "C. 12 × $20,000 ialah anggaran yang munasabah",
        "D. Jumlah kos hampir $300,000.00",
      ],
    },
    {
      no: 22,
      category: "multipleSelect",
      prompt:
        "Pilih semua anggaran yang munasabah bagi pembelian 12.3 kg beras pada harga $19,750 sekilogram.",
      options: [
        "A. Kos melebihi $220,000.00",
        "B. Kos kurang daripada $260,000.00",
        "C. 12 × $20,000 ialah anggaran yang munasabah",
        "D. Kos hampir $300,000.00",
      ],
    },
  ],
};

const ja: Translation = {
  categories: {
    multipleChoice: "TKA 整数・選択問題",
    multipleSelect: "TKA 整数・複数選択問題",
    trueFalse: "TKA 整数・正誤問題",
  },
  questions: [
    {
      no: 1,
      category: "multipleChoice",
      prompt: "−18 + 42 ÷ (−6) × 3 の値を求めなさい。",
    },
    {
      no: 2,
      category: "multipleSelect",
      prompt: "次の情報について、正しいものをすべて選びなさい。",
    },
    {
      no: 3,
      category: "trueFalse",
      prompt: "それぞれの文が正しいか誤りかを選びなさい。",
      options: [
        "a. (−7) × 4 = −28",
        "b. −9 − (−7) = −16",
        "c. 0は正でも負でもない整数である",
      ],
    },
    {
      no: 4,
      category: "multipleChoice",
      prompt:
        "山頂の気温は−4°Cです。山のふもとの気温は山頂より23°C高いです。ふもとの気温を求めなさい。",
    },
    {
      no: 5,
      category: "multipleChoice",
      prompt:
        "演算「★」を a ★ b = 3a − 2b と定義します。(−2) ★ 4 の値を求めなさい。",
    },
    {
      no: 6,
      category: "multipleChoice",
      prompt:
        "数学コンテストでは、正解に+4点、不正解に−2点、無回答に0点が与えられます。全20問のうち、ある生徒は17問に回答し、そのうち12問が正解でした。この生徒の得点を求めなさい。",
    },
    {
      no: 7,
      category: "multipleSelect",
      prompt:
        "式 24 − 8 × 3 + 12 ÷ 4 に注目します。正しい文をすべて選びなさい。",
      options: [
        "A. 最初に 8 × 3 = 24 を計算する",
        "B. 式の値は12である",
        "C. 乗除の後、式は 24 − 24 + 3 となる",
        "D. 式の値は3である",
      ],
    },
    {
      no: 8,
      category: "trueFalse",
      prompt: "気温についての各文が正しいか誤りかを選びなさい。",
      options: [
        "a. 気温が−5°Cから3°C下がると、−8°Cになる",
        "b. −10°Cと15°Cの温度差は5°Cである",
        "c. −3°Cは−7°Cより寒い",
      ],
    },
    {
      no: 9,
      category: "multipleChoice",
      prompt: "数直線を見て、正しい文を選びなさい。",
      statementList: [
        "(i) P < R",
        "(ii) Q = −2",
        "(iii) 最も大きい値はRである",
        "(iv) P < Q、Q > R、R < S",
      ],
      options: [
        "A. (i)と(ii)",
        "B. (ii)と(iii)",
        "C. (ii)と(iv)",
        "D. (iii)と(iv)",
      ],
    },
    {
      no: 10,
      category: "multipleSelect",
      prompt:
        "p = −6 × 4 ÷ 8、q = 11 − 16 − (−8) とします。正しい文をすべて選びなさい。",
      options: [
        "A. pの値は−3である",
        "B. qの値は−3である",
        "C. p × q − 5 の値は−14である",
        "D. p + q の値は6である",
      ],
    },
    {
      no: 11,
      category: "multipleChoice",
      prompt: "(15 − (−3)) × 2 ÷ (−9 − 3 + 6) の値を求めなさい。",
    },
    {
      no: 12,
      category: "trueFalse",
      prompt:
        "演算「⋄」は、最初の数に−5を掛けてから、2番目の数の2倍を加える演算です。それぞれの文が正しいか誤りかを選びなさい。",
      options: [
        "a. 3 ⋄ (−4) の値は−23である",
        "b. x = −2 のとき、x ⋄ 6 の値は−2である",
        "c. 5 ⋄ (−1) の値は−27である",
      ],
    },
    {
      no: 13,
      category: "multipleSelect",
      prompt:
        "4つのコップにW、X、Y、Zの名前が付いています。図をもとに、正しい文をすべて選びなさい。",
      options: [
        "水温が最も低いのはコップXである",
        "コップXとYの水温差は21°Cである",
        "水温の低い順はX、Y、Z、Wである",
      ],
    },
    {
      no: 14,
      category: "trueFalse",
      prompt:
        "4つのコップの水温（W = 18°C、X = 25°C、Y = −4°C、Z = 7°C）をもとに、それぞれの文が正しいか誤りかを選びなさい。",
      options: [
        "a. コップYの水はコップZの水より冷たい",
        "b. コップXとWの水温差は6°Cである",
        "c. コップWの水はZより温かいが、Xより冷たい",
      ],
    },
    {
      no: 15,
      category: "multipleChoice",
      prompt:
        "ある店の経営者は4日間の利益と損失を記録しました。利益は$85,000、損失は$32,000、利益は$64,000、損失は$45,000でした。4日間の純利益はいくらですか。",
      options: ["A. $72,000", "B. $64,000", "C. $56,000", "D. $48,000"],
    },
    {
      no: 16,
      category: "multipleChoice",
      prompt:
        "海岸の気温は32°C、近くの山頂の気温は−6°Cです。2地点の気温差を求めなさい。",
    },
    {
      no: 17,
      category: "multipleSelect",
      prompt:
        "潜水艦は海面下8 mにいます。ヘリコプターは海面上45 mにいます。その後、潜水艦はさらに12 m潜りました。正しい文をすべて選びなさい。",
      options: [
        "A. 潜水艦の最初の位置を数直線で表すと−8である",
        "B. ヘリコプターは海面上45 mにいる",
        "C. 潜水艦の最後の位置は−12 mである",
        "D. ヘリコプターと潜水艦の最後の位置との距離は65 mである",
      ],
    },
    {
      no: 18,
      category: "multipleChoice",
      prompt:
        "900の素因数分解は 2ᵃ × 3ᵇ × 5ᶜ と表せます。a + b + c の値を求めなさい。",
    },
    {
      no: 19,
      category: "multipleChoice",
      prompt:
        "ある生徒はノートを1冊$7,800で3冊、鉛筆を1本$3,200で2本買いました。$40,000を支払いました。最も適切な見積もりを選びなさい。",
      options: [
        "A. 商品をすべて買うにはお金が足りない",
        "B. ちょうど支払え、おつりはない",
        "C. 支払いは足りていて、おつりは約$10,000である",
        "D. 支払いは足りていて、おつりは約$5,000である",
      ],
    },
    {
      no: 20,
      category: "multipleChoice",
      prompt: "プロペラは12分間に80回転します。1時間では何回転しますか。",
      options: ["A. 320回転", "B. 360回転", "C. 400回転", "D. 480回転"],
    },
    {
      no: 21,
      category: "multipleSelect",
      prompt:
        "米は1 kgあたり$19,750です。店主は12.3 kgを購入しました。妥当な見積もりをすべて選びなさい。",
      options: [
        "A. 合計金額は$260,000.00未満である",
        "B. 合計金額は$220,000.00を超える",
        "C. 12 × $20,000は妥当な見積もりである",
        "D. 合計金額は$300,000.00に近い",
      ],
    },
    {
      no: 22,
      category: "multipleSelect",
      prompt:
        "1 kgあたり$19,750の米を12.3 kg購入するとき、妥当な見積もりをすべて選びなさい。",
      options: [
        "A. 費用は$220,000.00を超える",
        "B. 費用は$260,000.00未満である",
        "C. 12 × $20,000は妥当な見積もりである",
        "D. 費用は$300,000.00に近い",
      ],
    },
  ],
};

const zhCN: Translation = {
  categories: {
    multipleChoice: "TKA 整数 · 单项选择",
    multipleSelect: "TKA 整数 · 多项选择",
    trueFalse: "TKA 整数 · 判断正误",
  },
  questions: [
    { no: 1, category: "multipleChoice", prompt: "计算 −18 + 42 ÷ (−6) × 3。" },
    {
      no: 2,
      category: "multipleSelect",
      prompt: "根据以下信息，选出所有正确的说法。",
    },
    {
      no: 3,
      category: "trueFalse",
      prompt: "判断以下每个说法的正误。",
      options: [
        "a. (−7) × 4 = −28",
        "b. −9 − (−7) = −16",
        "c. 0是既非正数也非负数的整数",
      ],
    },
    {
      no: 4,
      category: "multipleChoice",
      prompt: "山顶的气温是−4°C。山脚的气温比山顶高23°C。山脚的气温是多少？",
    },
    {
      no: 5,
      category: "multipleChoice",
      prompt: "定义运算“★”：a ★ b = 3a − 2b。计算 (−2) ★ 4。",
    },
    {
      no: 6,
      category: "multipleChoice",
      prompt:
        "数学竞赛中，答对一题得+4分，答错一题扣−2分，未作答得0分。共有20题，一名学生答了17题，其中12题答对。该学生得多少分？",
    },
    {
      no: 7,
      category: "multipleSelect",
      prompt: "观察算式 24 − 8 × 3 + 12 ÷ 4。选出所有正确的说法。",
      options: [
        "A. 第一步先计算 8 × 3 = 24",
        "B. 该算式的值是12",
        "C. 先完成乘除后，算式变为 24 − 24 + 3",
        "D. 该算式的值是3",
      ],
    },
    {
      no: 8,
      category: "trueFalse",
      prompt: "判断以下每个温度说法的正误。",
      options: [
        "a. 气温从−5°C下降3°C后，最终是−8°C",
        "b. −10°C与15°C的温差是5°C",
        "c. −3°C比−7°C更冷",
      ],
    },
    {
      no: 9,
      category: "multipleChoice",
      prompt: "观察数轴，选出正确的说法。",
      statementList: [
        "(i) P < R",
        "(ii) Q = −2",
        "(iii) 最大的数是R",
        "(iv) P < Q，Q > R，且 R < S",
      ],
      options: [
        "A. (i)和(ii)",
        "B. (ii)和(iii)",
        "C. (ii)和(iv)",
        "D. (iii)和(iv)",
      ],
    },
    {
      no: 10,
      category: "multipleSelect",
      prompt: "已知 p = −6 × 4 ÷ 8，q = 11 − 16 − (−8)。选出所有正确的说法。",
      options: [
        "A. p的值是−3",
        "B. q的值是−3",
        "C. p × q − 5的值是−14",
        "D. p + q的值是6",
      ],
    },
    {
      no: 11,
      category: "multipleChoice",
      prompt: "计算 (15 − (−3)) × 2 ÷ (−9 − 3 + 6)。",
    },
    {
      no: 12,
      category: "trueFalse",
      prompt:
        "定义运算“⋄”：先将第一个数乘以−5，再加上第二个数的两倍。判断以下每个说法的正误。",
      options: [
        "a. 3 ⋄ (−4)的值是−23",
        "b. 当 x = −2 时，x ⋄ 6的值是−2",
        "c. 5 ⋄ (−1)的值是−27",
      ],
    },
    {
      no: 13,
      category: "multipleSelect",
      prompt: "四个杯子分别标记为W、X、Y和Z。根据图示，选出所有正确的说法。",
      options: [
        "X杯中的水温最低",
        "X杯与Y杯的水温相差21°C",
        "水温从低到高的顺序是X、Y、Z、W",
      ],
    },
    {
      no: 14,
      category: "trueFalse",
      prompt:
        "根据四个杯子的温度数据（W = 18°C，X = 25°C，Y = −4°C，Z = 7°C），判断以下每个说法的正误。",
      options: [
        "a. Y杯中的水比Z杯中的水冷",
        "b. X杯与W杯的水温相差6°C",
        "c. W杯中的水比Z杯热，但比X杯冷",
      ],
    },
    {
      no: 15,
      category: "multipleChoice",
      prompt:
        "一位店主记录了4天的盈亏：盈利$85,000，亏损$32,000，盈利$64,000，亏损$45,000。这4天的净盈利是多少？",
      options: ["A. $72,000", "B. $64,000", "C. $56,000", "D. $48,000"],
    },
    {
      no: 16,
      category: "multipleChoice",
      prompt: "海边的气温是32°C，附近山顶的气温是−6°C。两地的温差是多少？",
    },
    {
      no: 17,
      category: "multipleSelect",
      prompt:
        "一艘潜水艇位于海平面下方8 m处，一架直升机位于海平面上方45 m处。随后潜水艇又下潜了12 m。选出所有正确的说法。",
      options: [
        "A. 潜水艇的初始位置在数轴上表示为−8",
        "B. 直升机位于海平面上方45 m处",
        "C. 潜水艇的最终位置是−12 m",
        "D. 直升机与潜水艇最终位置之间的距离是65 m",
      ],
    },
    {
      no: 18,
      category: "multipleChoice",
      prompt: "900的质因数分解可以表示为 2ᵃ × 3ᵇ × 5ᶜ。a + b + c等于多少？",
    },
    {
      no: 19,
      category: "multipleChoice",
      prompt:
        "一名学生买了3本笔记本，每本$7,800；还买了2支铅笔，每支$3,200。学生付了$40,000。根据最合理的估算，哪项说法正确？",
      options: [
        "A. 钱不够支付所有商品",
        "B. 刚好付清，没有找零",
        "C. 钱够支付，找零约$10,000",
        "D. 钱够支付，找零约$5,000",
      ],
    },
    {
      no: 20,
      category: "multipleChoice",
      prompt: "一个螺旋桨每12分钟旋转80圈。1小时旋转多少圈？",
      options: ["A. 320圈", "B. 360圈", "C. 400圈", "D. 480圈"],
    },
    {
      no: 21,
      category: "multipleSelect",
      prompt: "大米每千克$19,750。一位店主买了12.3千克。哪些估算合理？",
      options: [
        "A. 总价低于$260,000.00",
        "B. 总价高于$220,000.00",
        "C. 用12 × $20,000估算是合理的",
        "D. 总价接近$300,000.00",
      ],
    },
    {
      no: 22,
      category: "multipleSelect",
      prompt: "购买每千克$19,750的大米12.3千克时，选出所有合理的估算。",
      options: [
        "A. 费用高于$220,000.00",
        "B. 费用低于$260,000.00",
        "C. 用12 × $20,000估算是合理的",
        "D. 费用接近$300,000.00",
      ],
    },
  ],
};

const ru: Translation = {
  categories: {
    multipleChoice: "ТКА: целые числа · один вариант ответа",
    multipleSelect: "ТКА: целые числа · несколько вариантов ответа",
    trueFalse: "ТКА: целые числа · верно/неверно",
  },
  questions: [
    {
      no: 1,
      category: "multipleChoice",
      prompt: "Вычислите −18 + 42 ÷ (−6) × 3.",
    },
    {
      no: 2,
      category: "multipleSelect",
      prompt: "Выберите все верные утверждения по приведённым данным.",
    },
    {
      no: 3,
      category: "trueFalse",
      prompt: "Определите, верно или неверно каждое утверждение.",
      options: [
        "a. (−7) × 4 = −28",
        "b. −9 − (−7) = −16",
        "c. 0 — целое число, которое не является ни положительным, ни отрицательным",
      ],
    },
    {
      no: 4,
      category: "multipleChoice",
      prompt:
        "Температура на вершине горы равна −4°C. У подножия горы на 23°C теплее. Какова температура у подножия?",
    },
    {
      no: 5,
      category: "multipleChoice",
      prompt:
        "Операция «★» задана формулой a ★ b = 3a − 2b. Вычислите (−2) ★ 4.",
    },
    {
      no: 6,
      category: "multipleChoice",
      prompt:
        "В математическом конкурсе за правильный ответ начисляют +4 балла, за неправильный снимают −2 балла, а за пропуск дают 0 баллов. Всего 20 заданий. Ученик ответил на 17 заданий, из них 12 правильно. Сколько баллов он набрал?",
    },
    {
      no: 7,
      category: "multipleSelect",
      prompt:
        "Рассмотрите выражение 24 − 8 × 3 + 12 ÷ 4. Выберите все верные утверждения.",
      options: [
        "A. Сначала нужно вычислить 8 × 3 = 24",
        "B. Значение выражения равно 12",
        "C. После умножения и деления выражение принимает вид 24 − 24 + 3",
        "D. Значение выражения равно 3",
      ],
    },
    {
      no: 8,
      category: "trueFalse",
      prompt: "Определите, верно или неверно каждое утверждение о температуре.",
      options: [
        "a. Если температура была −5°C и понизилась на 3°C, она станет −8°C",
        "b. Разность температур −10°C и 15°C равна 5°C",
        "c. При −3°C холоднее, чем при −7°C",
      ],
    },
    {
      no: 9,
      category: "multipleChoice",
      prompt: "Рассмотрите числовую прямую. Выберите верные утверждения.",
      statementList: [
        "(i) P < R",
        "(ii) Q = −2",
        "(iii) Наибольшее значение — R",
        "(iv) P < Q, Q > R и R < S",
      ],
      options: [
        "A. (i) и (ii)",
        "B. (ii) и (iii)",
        "C. (ii) и (iv)",
        "D. (iii) и (iv)",
      ],
    },
    {
      no: 10,
      category: "multipleSelect",
      prompt:
        "Даны p = −6 × 4 ÷ 8 и q = 11 − 16 − (−8). Выберите все верные утверждения.",
      options: [
        "A. Значение p равно −3",
        "B. Значение q равно −3",
        "C. Значение p × q − 5 равно −14",
        "D. Значение p + q равно 6",
      ],
    },
    {
      no: 11,
      category: "multipleChoice",
      prompt: "Вычислите (15 − (−3)) × 2 ÷ (−9 − 3 + 6).",
    },
    {
      no: 12,
      category: "trueFalse",
      prompt:
        "Операция «⋄» задана так: первое число умножают на −5, затем прибавляют удвоенное второе число. Определите, верно или неверно каждое утверждение.",
      options: [
        "a. Значение 3 ⋄ (−4) равно −23",
        "b. Если x = −2, значение x ⋄ 6 равно −2",
        "c. Значение 5 ⋄ (−1) равно −27",
      ],
    },
    {
      no: 13,
      category: "multipleSelect",
      prompt:
        "Четыре стакана обозначены буквами W, X, Y и Z. По рисунку выберите все верные утверждения.",
      options: [
        "В стакане X вода имеет самую низкую температуру",
        "Разность температур в стаканах X и Y равна 21°C",
        "Температуры от самой низкой до самой высокой расположены так: X, Y, Z, W",
      ],
    },
    {
      no: 14,
      category: "trueFalse",
      prompt:
        "По данным о температуре в четырёх стаканах (W = 18°C, X = 25°C, Y = −4°C, Z = 7°C) определите, верно или неверно каждое утверждение.",
      options: [
        "a. В стакане Y вода холоднее, чем в стакане Z",
        "b. Разность температур воды в стаканах X и W равна 6°C",
        "c. В стакане W вода теплее, чем в Z, но холоднее, чем в X",
      ],
    },
    {
      no: 15,
      category: "multipleChoice",
      prompt:
        "Владелец магазина записал прибыль и убытки за 4 дня: прибыль $85 000, убыток $32 000, прибыль $64 000 и убыток $45 000. Какова чистая прибыль за эти 4 дня?",
      options: ["A. $72 000", "B. $64 000", "C. $56 000", "D. $48 000"],
    },
    {
      no: 16,
      category: "multipleChoice",
      prompt:
        "Температура воздуха на побережье равна 32°C, а на вершине ближайшей горы — −6°C. Чему равна разность температур в этих местах?",
    },
    {
      no: 17,
      category: "multipleSelect",
      prompt:
        "Подводная лодка находится на глубине 8 м ниже уровня моря. Вертолёт находится на высоте 45 м над уровнем моря. Затем подводная лодка погружается ещё на 12 м. Выберите все верные утверждения.",
      options: [
        "A. Начальное положение подводной лодки на числовой прямой равно −8",
        "B. Вертолёт находится на высоте 45 м над уровнем моря",
        "C. Конечное положение подводной лодки равно −12 м",
        "D. Расстояние от вертолёта до конечного положения подводной лодки равно 65 м",
      ],
    },
    {
      no: 18,
      category: "multipleChoice",
      prompt:
        "Разложение числа 900 на простые множители можно записать как 2ᵃ × 3ᵇ × 5ᶜ. Чему равно a + b + c?",
    },
    {
      no: 19,
      category: "multipleChoice",
      prompt:
        "Ученик купил 3 тетради по $7 800 за каждую и 2 карандаша по $3 200 за каждый. Он заплатил $40 000. Какое утверждение наиболее точно описывает примерную сдачу?",
      options: [
        "A. Денег не хватит на все покупки",
        "B. Сумма будет уплачена точно, без сдачи",
        "C. Денег хватит, сдача составит примерно $10 000",
        "D. Денег хватит, сдача составит примерно $5 000",
      ],
    },
    {
      no: 20,
      category: "multipleChoice",
      prompt:
        "Пропеллер вращается 80 раз за каждые 12 минут. Сколько оборотов он сделает за 1 час?",
      options: [
        "A. 320 оборотов",
        "B. 360 оборотов",
        "C. 400 оборотов",
        "D. 480 оборотов",
      ],
    },
    {
      no: 21,
      category: "multipleSelect",
      prompt:
        "Рис стоит $19 750 за килограмм. Владелец магазина купил 12,3 кг. Какие оценки разумны?",
      options: [
        "A. Общая стоимость меньше $260 000,00",
        "B. Общая стоимость больше $220 000,00",
        "C. Оценка 12 × $20 000 является разумной",
        "D. Общая стоимость близка к $300 000,00",
      ],
    },
    {
      no: 22,
      category: "multipleSelect",
      prompt:
        "Выберите все разумные оценки покупки 12,3 кг риса по цене $19 750 за килограмм.",
      options: [
        "A. Стоимость больше $220 000,00",
        "B. Стоимость меньше $260 000,00",
        "C. Оценка 12 × $20 000 является разумной",
        "D. Стоимость близка к $300 000,00",
      ],
    },
  ],
};

export const BANK_SOAL_BILANGAN_BULAT_TKA_TRANSLATIONS = {
  id,
  en,
  "ms-MY": msMY,
  ja,
  "zh-CN": zhCN,
  ru,
} satisfies Record<Language, Translation>;
