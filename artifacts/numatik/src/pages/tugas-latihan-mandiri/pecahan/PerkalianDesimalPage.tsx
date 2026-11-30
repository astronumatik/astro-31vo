import { useNavigate } from "react-router-dom";
import { useTranslation, Trans } from "react-i18next";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import { playPopSound } from "@/hooks/useAudio";
import { pickLang } from "@/lib/pickLang";
import { InlineMath } from "react-katex";
import "katex/dist/katex.min.css";

const decimalMath = {
  id: {
    thousand: "10.000",
    q1: ["3{,}6", "0{,}045", "12{,}08", "0{,}00027"],
    q2: [
      "0{,}3 \\times 0{,}07",
      "2{,}4 \\times 0{,}0015",
      "315 \\times 0{,}032",
      "4{,}8 \\times 250",
      "6{,}25 \\times 1{,}6",
      "0{,}064 \\times 50{.}000",
    ],
    q3: [
      "5{,}4 \\times 3{,}72 \\times 1\\tfrac{1}{4}",
      "7{,}2 \\times 0{,}625 \\times 16\\%",
      "0{,}36 \\times 8{,}5 \\times \\tfrac{5}{12} \\times 40\\%",
    ],
    q4: [
      "6{,}3\\ \\mathrm{cm}",
      "3{,}75\\ \\mathrm{m}",
      "0{,}92\\ \\mathrm{dm}",
      "12{,}4\\ \\mathrm{cm}",
    ],
    q5: ["14{,}25\\ \\mathrm{cm}", "8{,}16\\ \\mathrm{cm}"],
    q5Svg: ["14,25 cm", "8,16 cm"],
    q6: ["\\mathrm{Rp}\\ 14.800{,}00", "\\mathrm{Rp}\\ 19.600{,}00"],
    q7: "0{,}85\\ \\mathrm{cm}",
    q8: [
      "72 \\times 35 = 2{.}520",
      "7{,}2 \\times 35 = \\ldots",
      "72 \\times 3{,}5 = \\ldots",
      "7{,}2 \\times 3{,}5 = \\ldots",
      "0{,}72 \\times 3{,}5 = \\ldots",
      "0{,}072 \\times 0{,}35 = \\ldots",
    ],
  },
  en: {
    thousand: "10{,}000",
    q1: ["3.6", "0.045", "12.08", "0.00027"],
    q2: [
      "0.3 \\times 0.07",
      "2.4 \\times 0.0015",
      "315 \\times 0.032",
      "4.8 \\times 250",
      "6.25 \\times 1.6",
      "0.064 \\times 50{,}000",
    ],
    q3: [
      "5.4 \\times 3.72 \\times 1\\tfrac{1}{4}",
      "7.2 \\times 0.625 \\times 16\\%",
      "0.36 \\times 8.5 \\times \\tfrac{5}{12} \\times 40\\%",
    ],
    q4: [
      "6.3\\ \\mathrm{cm}",
      "3.75\\ \\mathrm{m}",
      "0.92\\ \\mathrm{dm}",
      "12.4\\ \\mathrm{cm}",
    ],
    q5: ["14.25\\ \\mathrm{cm}", "8.16\\ \\mathrm{cm}"],
    q5Svg: ["14.25 cm", "8.16 cm"],
    q6: ["\\$14{,}800.00", "\\$19{,}600.00"],
    q7: "0.85\\ \\mathrm{cm}",
    q8: [
      "72 \\times 35 = 2{,}520",
      "7.2 \\times 35 = \\ldots",
      "72 \\times 3.5 = \\ldots",
      "7.2 \\times 3.5 = \\ldots",
      "0.72 \\times 3.5 = \\ldots",
      "0.072 \\times 0.35 = \\ldots",
    ],
  },
  "ms-MY": {
    thousand: "10{,}000",
    q1: ["3.6", "0.045", "12.08", "0.00027"],
    q2: [
      "0.3 \\times 0.07",
      "2.4 \\times 0.0015",
      "315 \\times 0.032",
      "4.8 \\times 250",
      "6.25 \\times 1.6",
      "0.064 \\times 50{,}000",
    ],
    q3: [
      "5.4 \\times 3.72 \\times 1\\tfrac{1}{4}",
      "7.2 \\times 0.625 \\times 16\\%",
      "0.36 \\times 8.5 \\times \\tfrac{5}{12} \\times 40\\%",
    ],
    q4: [
      "6.3\\ \\mathrm{cm}",
      "3.75\\ \\mathrm{m}",
      "0.92\\ \\mathrm{dm}",
      "12.4\\ \\mathrm{cm}",
    ],
    q5: ["14.25\\ \\mathrm{cm}", "8.16\\ \\mathrm{cm}"],
    q5Svg: ["14.25 cm", "8.16 cm"],
    q6: ["\\$14{,}800.00", "\\$19{,}600.00"],
    q7: "0.85\\ \\mathrm{cm}",
    q8: [
      "72 \\times 35 = 2{,}520",
      "7.2 \\times 35 = \\ldots",
      "72 \\times 3.5 = \\ldots",
      "7.2 \\times 3.5 = \\ldots",
      "0.72 \\times 3.5 = \\ldots",
      "0.072 \\times 0.35 = \\ldots",
    ],
  },
  ja: {
    thousand: "10{,}000",
    q1: ["3.6", "0.045", "12.08", "0.00027"],
    q2: [
      "0.3 \\times 0.07",
      "2.4 \\times 0.0015",
      "315 \\times 0.032",
      "4.8 \\times 250",
      "6.25 \\times 1.6",
      "0.064 \\times 50{,}000",
    ],
    q3: [
      "5.4 \\times 3.72 \\times 1\\tfrac{1}{4}",
      "7.2 \\times 0.625 \\times 16\\%",
      "0.36 \\times 8.5 \\times \\tfrac{5}{12} \\times 40\\%",
    ],
    q4: [
      "6.3\\ \\mathrm{cm}",
      "3.75\\ \\mathrm{m}",
      "0.92\\ \\mathrm{dm}",
      "12.4\\ \\mathrm{cm}",
    ],
    q5: ["14.25\\ \\mathrm{cm}", "8.16\\ \\mathrm{cm}"],
    q5Svg: ["14.25 cm", "8.16 cm"],
    q6: ["\\$14{,}800.00", "\\$19{,}600.00"],
    q7: "0.85\\ \\mathrm{cm}",
    q8: [
      "72 \\times 35 = 2{,}520",
      "7.2 \\times 35 = \\ldots",
      "72 \\times 3.5 = \\ldots",
      "7.2 \\times 3.5 = \\ldots",
      "0.72 \\times 3.5 = \\ldots",
      "0.072 \\times 0.35 = \\ldots",
    ],
  },
  "zh-CN": {
    thousand: "10{,}000",
    q1: ["3.6", "0.045", "12.08", "0.00027"],
    q2: [
      "0.3 \\times 0.07",
      "2.4 \\times 0.0015",
      "315 \\times 0.032",
      "4.8 \\times 250",
      "6.25 \\times 1.6",
      "0.064 \\times 50{,}000",
    ],
    q3: [
      "5.4 \\times 3.72 \\times 1\\tfrac{1}{4}",
      "7.2 \\times 0.625 \\times 16\\%",
      "0.36 \\times 8.5 \\times \\tfrac{5}{12} \\times 40\\%",
    ],
    q4: [
      "6.3\\ \\mathrm{cm}",
      "3.75\\ \\mathrm{m}",
      "0.92\\ \\mathrm{dm}",
      "12.4\\ \\mathrm{cm}",
    ],
    q5: ["14.25\\ \\mathrm{cm}", "8.16\\ \\mathrm{cm}"],
    q5Svg: ["14.25 cm", "8.16 cm"],
    q6: ["\\$14{,}800.00", "\\$19{,}600.00"],
    q7: "0.85\\ \\mathrm{cm}",
    q8: [
      "72 \\times 35 = 2{,}520",
      "7.2 \\times 35 = \\ldots",
      "72 \\times 3.5 = \\ldots",
      "7.2 \\times 3.5 = \\ldots",
      "0.72 \\times 3.5 = \\ldots",
      "0.072 \\times 0.35 = \\ldots",
    ],
  },
  ru: {
    thousand: "10\\,000",
    q1: ["3{,}6", "0{,}045", "12{,}08", "0{,}00027"],
    q2: [
      "0{,}3 \\times 0{,}07",
      "2{,}4 \\times 0{,}0015",
      "315 \\times 0{,}032",
      "4{,}8 \\times 250",
      "6{,}25 \\times 1{,}6",
      "0{,}064 \\times 50\\,000",
    ],
    q3: [
      "5{,}4 \\times 3{,}72 \\times 1\\tfrac{1}{4}",
      "7{,}2 \\times 0{,}625 \\times 16\\%",
      "0{,}36 \\times 8{,}5 \\times \\tfrac{5}{12} \\times 40\\%",
    ],
    q4: [
      "6{,}3\\ \\mathrm{см}",
      "3{,}75\\ \\mathrm{м}",
      "0{,}92\\ \\mathrm{дм}",
      "12{,}4\\ \\mathrm{см}",
    ],
    q5: ["14{,}25\\ \\mathrm{см}", "8{,}16\\ \\mathrm{см}"],
    q5Svg: ["14,25 см", "8,16 см"],
    q6: ["\\$14\\,800{,}00", "\\$19\\,600{,}00"],
    q7: "0{,}85\\ \\mathrm{см}",
    q8: [
      "72 \\times 35 = 2\\,520",
      "7{,}2 \\times 35 = \\ldots",
      "72 \\times 3{,}5 = \\ldots",
      "7{,}2 \\times 3{,}5 = \\ldots",
      "0{,}72 \\times 3{,}5 = \\ldots",
      "0{,}072 \\times 0{,}35 = \\ldots",
    ],
  },
} satisfies Record<
  Language,
  {
    thousand: string;
    q1: string[];
    q2: string[];
    q3: string[];
    q4: string[];
    q5: string[];
    q5Svg: string[];
    q6: string[];
    q7: string;
    q8: string[];
  }
>;

/* ── Reusable atoms ───────────────────────────────────── */
const SubLabel = ({ letter, color }: { letter: string; color: string }) => (
  <span
    className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold shrink-0 ${color}`}
  >
    {letter}
  </span>
);

const Tag = ({ label, color }: { label: string; color: string }) => (
  <span
    className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full border font-body uppercase tracking-wider ${color}`}
  >
    {label}
  </span>
);

/* ── Soal 1 ── Kalikan dengan 100 dan 10.000 ─────────── */
const SoalSatu = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        {t("practice.pecahan.perkalianDesimal.q1.instructionPre")}{" "}
        <InlineMath math="100" />{" "}
        {t("practice.pecahan.perkalianDesimal.q1.instructionMid")}{" "}
        <InlineMath math={math.thousand} />
        {t("practice.pecahan.perkalianDesimal.q1.instructionPost")}
      </p>
      <div className="grid grid-cols-2 gap-x-8 gap-y-2 pl-1">
        {["a", "b", "c", "d"].map((l, index) => (
          <div key={l} className="flex items-center gap-2.5">
            <SubLabel
              letter={l}
              color="bg-violet-500/30 text-violet-300 border border-violet-400/40"
            />
            <InlineMath math={math.q1[index]} />
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Soal 2 ── Perkalian dasar desimal ───────────────── */
const SoalDua = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        {t("practice.pecahan.perkalianDesimal.q2.instruction")}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-8 pl-1">
        {["a", "b", "c", "d", "e", "f"].map((l, index) => (
          <div
            key={l}
            className="flex items-center gap-2.5 bg-orange-500/5 border border-orange-500/10 rounded-lg px-3 py-1.5"
          >
            <SubLabel
              letter={l}
              color="bg-orange-500/20 text-orange-300 border border-orange-400/30"
            />
            <InlineMath math={math.q2[index]} />
            <span className="ml-auto text-white/20 text-xs font-body">= …</span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Soal 3 ── Perkalian campuran (desimal × pecahan × %) */
const SoalTiga = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        {t("practice.pecahan.perkalianDesimal.q3.instruction")}
      </p>
      <div className="space-y-2 pl-1">
        {["a", "b", "c"].map((l, index) => (
          <div
            key={l}
            className="flex items-start gap-2.5 bg-cyan-500/5 border border-cyan-500/10 rounded-lg px-3 py-2"
          >
            <SubLabel
              letter={l}
              color="bg-cyan-500/20 text-cyan-300 border border-cyan-400/30"
            />
            <span className="flex-1 overflow-x-auto">
              <InlineMath math={math.q3[index]} />
            </span>
            <span className="text-white/20 text-xs font-body shrink-0">
              = …
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Soal 4 ── Luas persegi ──────────────────────────── */
const SoalEmpat = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        {t("practice.pecahan.perkalianDesimal.q4.instruction")}
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-1">
        {["a", "b", "c", "d"].map((l, index) => (
          <div
            key={l}
            className="flex items-center gap-3 bg-emerald-500/5 border border-emerald-500/15 rounded-lg px-3 py-2.5"
          >
            <SubLabel
              letter={l}
              color="bg-emerald-500/20 text-emerald-300 border border-emerald-400/30"
            />
            <div className="flex flex-col gap-0.5">
              <span className="text-white/50 text-[10px] font-body">
                {t("practice.pecahan.perkalianDesimal.q4.sideLabel")}
              </span>
              <InlineMath math={math.q4[index]} />
            </div>
            <span className="ml-auto text-white/20 text-xs font-body">
              L = …
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Soal 5 ── Luas persegi panjang ──────────────────── */
const SoalLima = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        {t("practice.pecahan.perkalianDesimal.q5.instructionPre")}{" "}
        <InlineMath math={math.q5[0]} />{" "}
        {t("practice.pecahan.perkalianDesimal.q5.instructionMid")}{" "}
        <InlineMath math={math.q5[1]} />
        {t("practice.pecahan.perkalianDesimal.q5.instructionPost")}
      </p>
      <div className="pl-1">
        <svg
          width="220"
          height="90"
          viewBox="0 0 220 90"
          className="rounded-lg overflow-hidden"
        >
          <rect
            x={10}
            y={10}
            width={200}
            height={70}
            rx={6}
            fill="#a78bfa"
            fillOpacity={0.08}
            stroke="#a78bfa"
            strokeWidth={1.5}
          />
          <text
            x={110}
            y={56}
            textAnchor="middle"
            fill="#c4b5fd"
            fontSize={11}
            fontFamily="monospace"
          >
            {math.q5Svg[0]}
          </text>
          <text
            x={200}
            y={47}
            textAnchor="middle"
            fill="#c4b5fd"
            fontSize={11}
            fontFamily="monospace"
            transform="rotate(90,200,47)"
          >
            {math.q5Svg[1]}
          </text>
        </svg>
      </div>
    </div>
  );
};

/* ── Soal 6 ── Konteks: harga bahan kue ──────────────── */
const SoalEnam = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  const items = [
    { letter: "a", text: t("practice.pecahan.perkalianDesimal.q6.items.a") },
    { letter: "b", text: t("practice.pecahan.perkalianDesimal.q6.items.b") },
    { letter: "c", text: t("practice.pecahan.perkalianDesimal.q6.items.c") },
  ];
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        <Trans
          i18nKey="practice.pecahan.perkalianDesimal.q6.context"
          components={{
            s: <strong className="text-rose-300" />,
            m1: <InlineMath math={math.q6[0]} />,
            m2: <InlineMath math={math.q6[1]} />,
          }}
        />
      </p>
      <div className="space-y-2 pl-1">
        {items.map(({ letter, text }) => (
          <div key={letter} className="flex items-start gap-2.5">
            <SubLabel
              letter={letter}
              color="bg-rose-500/20 text-rose-300 border border-rose-400/30"
            />
            <p className="font-body text-sm text-white/80 leading-relaxed pt-0.5">
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Soal 7 ── Konteks: tumpukan ubin keramik ────────── */
const SoalTujuh = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        <Trans
          i18nKey="practice.pecahan.perkalianDesimal.q7.instruction"
          components={{
            s: <strong className="text-amber-300" />,
            m: <InlineMath math={math.q7} />,
          }}
        />
      </p>
      <div className="pl-1 flex items-end gap-4">
        {/* Simple stack visual */}
        <svg width="70" height="100" viewBox="0 0 70 100">
          {Array.from({ length: 8 }, (_, i) => (
            <rect
              key={i}
              x={8}
              y={8 + i * 11}
              width={54}
              height={8}
              rx={2}
              fill="#f59e0b"
              fillOpacity={0.15 + i * 0.01}
              stroke="#f59e0b"
              strokeWidth={1}
              strokeOpacity={0.5}
            />
          ))}
          <text
            x={35}
            y={98}
            textAnchor="middle"
            fill="#fcd34d"
            fontSize={8}
            fontFamily="monospace"
          >
            {t("practice.pecahan.perkalianDesimal.q7.svgLabel")}
          </text>
        </svg>
        <div className="space-y-1">
          <p className="font-body text-xs text-white/50">
            {t("practice.pecahan.perkalianDesimal.q7.thicknessLabel")}{" "}
            <InlineMath math={math.q7} />
          </p>
          <p className="font-body text-xs text-amber-400/70">
            {t("practice.pecahan.perkalianDesimal.q7.heightLabel")}
          </p>
        </div>
      </div>
    </div>
  );
};

/* ── Soal 8 ── Pola perkalian desimal ────────────────── */
const SoalDelapan = () => {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const math = pickLang(decimalMath, language);
  return (
    <div className="space-y-3">
      <p className="font-body text-sm text-white/90 leading-relaxed">
        {t("practice.pecahan.perkalianDesimal.q8.instruction")}
      </p>
      <div className="space-y-1.5 pl-1 font-mono text-sm">
        {math.q8.map((expr, i) => {
          const faded = i > 0;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 rounded-lg px-3 py-1.5 border
            ${
              faded
                ? "bg-teal-500/5 border-teal-500/10"
                : "bg-teal-500/15 border-teal-400/30"
            }`}
            >
              <span
                className={`text-[10px] font-bold font-body w-4 shrink-0 ${faded ? "text-teal-400/40" : "text-teal-300"}`}
              >
                {i + 1}.
              </span>
              <InlineMath math={expr} />
            </div>
          );
        })}
      </div>
      <p className="font-body text-xs text-white/40 pl-1 pt-1 italic">
        {t("practice.pecahan.perkalianDesimal.q8.patternNote")}
      </p>
    </div>
  );
};

/* ── Page ─────────────────────────────────────────────── */
const PerkalianDesimalPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const cards = [
    {
      num: 1,
      tag: t("practice.pecahan.perkalianDesimal.tags.q1"),
      tagColor: "bg-violet-500/20 text-violet-300 border-violet-400/40",
      gradient: "from-violet-900/50 to-purple-900/30",
      border: "border-violet-500/25",
      bar: "from-violet-400 to-purple-500",
      numBg: "bg-violet-500/30 text-violet-200",
      custom: <SoalSatu />,
    },
    {
      num: 2,
      tag: t("practice.pecahan.perkalianDesimal.tags.q2"),
      tagColor: "bg-orange-500/20 text-orange-300 border-orange-400/40",
      gradient: "from-orange-900/40 to-amber-900/25",
      border: "border-orange-500/25",
      bar: "from-orange-400 to-amber-500",
      numBg: "bg-orange-500/30 text-orange-200",
      custom: <SoalDua />,
    },
    {
      num: 3,
      tag: t("practice.pecahan.perkalianDesimal.tags.q3"),
      tagColor: "bg-cyan-500/20 text-cyan-300 border-cyan-400/40",
      gradient: "from-cyan-900/40 to-sky-900/25",
      border: "border-cyan-500/25",
      bar: "from-cyan-400 to-sky-500",
      numBg: "bg-cyan-500/30 text-sky-200",
      custom: <SoalTiga />,
    },
    {
      num: 4,
      tag: t("practice.pecahan.perkalianDesimal.tags.q4"),
      tagColor: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
      gradient: "from-emerald-900/40 to-green-900/25",
      border: "border-emerald-500/25",
      bar: "from-emerald-400 to-green-500",
      numBg: "bg-emerald-500/30 text-emerald-200",
      custom: <SoalEmpat />,
    },
    {
      num: 5,
      tag: t("practice.pecahan.perkalianDesimal.tags.q5"),
      tagColor: "bg-indigo-500/20 text-indigo-300 border-indigo-400/40",
      gradient: "from-indigo-900/40 to-violet-900/25",
      border: "border-indigo-500/25",
      bar: "from-indigo-400 to-violet-500",
      numBg: "bg-indigo-500/30 text-indigo-200",
      custom: <SoalLima />,
    },
    {
      num: 6,
      tag: t("practice.pecahan.perkalianDesimal.tags.q6"),
      tagColor: "bg-rose-500/20 text-rose-300 border-rose-400/40",
      gradient: "from-rose-900/40 to-pink-900/25",
      border: "border-rose-500/25",
      bar: "from-rose-400 to-pink-500",
      numBg: "bg-rose-500/30 text-rose-200",
      custom: <SoalEnam />,
    },
    {
      num: 7,
      tag: t("practice.pecahan.perkalianDesimal.tags.q7"),
      tagColor: "bg-amber-500/20 text-amber-300 border-amber-400/40",
      gradient: "from-amber-900/35 to-yellow-900/20",
      border: "border-amber-500/25",
      bar: "from-amber-400 to-yellow-500",
      numBg: "bg-amber-500/30 text-amber-200",
      custom: <SoalTujuh />,
    },
    {
      num: 8,
      tag: t("practice.pecahan.perkalianDesimal.tags.q8"),
      tagColor: "bg-teal-500/20 text-teal-300 border-teal-400/40",
      gradient: "from-teal-900/40 to-cyan-900/25",
      border: "border-teal-500/25",
      bar: "from-teal-400 to-cyan-500",
      numBg: "bg-teal-500/30 text-teal-200",
      custom: <SoalDelapan />,
    },
  ];

  return (
    <div className="rational-fractions-practice-route relative min-h-screen flex flex-col items-center gradient-space overflow-hidden">
      <Starfield />
      <PageNavigation />

      <div className="relative z-10 max-w-3xl w-full px-4 py-10">
        {/* ── Header ── */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-500/20 to-blue-500/10 border border-sky-400/30 flex items-center justify-center mb-4 shadow-lg">
            <span className="text-2xl">✖️</span>
          </div>
          <h1
            className="font-display text-xl md:text-2xl font-bold text-white text-center mb-1 leading-tight"
            style={{ textShadow: "0 0 32px rgba(56,189,248,0.5)" }}
          >
            {t("practice.pecahan.perkalianDesimal.pageTitle")}
          </h1>
          <p className="text-white/40 text-xs text-center font-body mt-2">
            {t("practice.pecahan.perkalianDesimal.pageSubtitle")}
          </p>
          <div className="flex items-center gap-2 mt-3">
            <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/50 font-body">
              {t("practice.pecahan.perkalianDesimal.badgeSoal")}
            </span>
            <span className="text-[10px] font-bold px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/20 text-sky-400 font-body">
              ✦ {t("practice.grade7Label")}
            </span>
          </div>
        </div>

        {/* ── Cards ── */}
        <div className="flex flex-col gap-4">
          {cards.map((c, i) => (
            <div
              key={c.num}
              className="relative rounded-2xl overflow-hidden animate-slide-up"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${c.gradient} backdrop-blur`}
              />
              <div
                className={`absolute inset-0 border ${c.border} rounded-2xl`}
              />
              <div
                className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${c.bar} rounded-l-2xl`}
              />

              <div className="relative px-5 py-4 pl-6">
                <div className="flex items-center gap-2 mb-3">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold font-body shrink-0 ${c.numBg}`}
                  >
                    {c.num}
                  </span>
                  <Tag label={c.tag} color={c.tagColor} />
                </div>
                <div className="pl-1">{c.custom}</div>
              </div>
            </div>
          ))}
        </div>

        {/* ── Back button ── */}
        <div className="mt-10 text-center">
          <button
            onClick={() => {
              playPopSound();
              navigate("/tugas-latihan-mandiri/bilangan-rasional");
            }}
            className="text-sm text-white/30 hover:text-sky-400 transition-colors cursor-pointer font-body"
          >
            {t("practice.pecahan.backTo")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PerkalianDesimalPage;
