import Starfield from "@/components/Starfield";
import PageNavigation from "@/components/PageNavigation";
import {
  Zap,
  Hash,
  Square,
  Percent,
  Plus,
  X,
  Divide,
  Target,
  Calculator,
  BookOpen,
  Brain,
  Gamepad2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { playPopSound } from "@/hooks/useAudio";
import { Trans, useTranslation } from "react-i18next";

const topics = [
  {
    key: "multiplyBy11",
    icon: Hash,
    path: "/menghitung-cepat/perkalian-11",
    color: "text-sky-400",
    border: "border-sky-500/30 hover:border-sky-400/60",
  },
  {
    key: "squareEnding5",
    icon: Square,
    path: "/menghitung-cepat/kuadrat-berakhiran-5",
    color: "text-emerald-400",
    border: "border-emerald-500/30 hover:border-emerald-400/60",
  },
  {
    key: "generalSquares",
    icon: Calculator,
    path: "/menghitung-cepat/kuadrat-cepat",
    color: "text-violet-400",
    border: "border-violet-500/30 hover:border-violet-400/60",
  },
  {
    key: "near100Multiplication",
    icon: Target,
    path: "/menghitung-cepat/perkalian-dekat-100",
    color: "text-orange-400",
    border: "border-orange-500/30 hover:border-orange-400/60",
  },
  {
    key: "quickPercentages",
    icon: Percent,
    path: "/menghitung-cepat/persentase-cepat",
    color: "text-pink-400",
    border: "border-pink-500/30 hover:border-pink-400/60",
  },
  {
    key: "quickAdditionSubtraction",
    icon: Plus,
    path: "/menghitung-cepat/penjumlahan-pengurangan",
    color: "text-cyan-400",
    border: "border-cyan-500/30 hover:border-cyan-400/60",
  },
  {
    key: "twoDigitMultiplication",
    icon: X,
    path: "/menghitung-cepat/perkalian-dua-digit",
    color: "text-yellow-400",
    border: "border-yellow-500/30 hover:border-yellow-400/60",
  },
  {
    key: "quickDivision",
    icon: Divide,
    path: "/menghitung-cepat/pembagian-cepat",
    color: "text-rose-400",
    border: "border-rose-500/30 hover:border-rose-400/60",
  },
];

const MenghitungCepatPage = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleClick = (path: string) => {
    playPopSound();
    navigate(path);
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center gradient-space overflow-x-hidden overflow-y-auto">
      <Starfield />
      <PageNavigation prevPath="/menu" />
      <div className="relative z-10 max-w-3xl w-full px-4 pt-20 pb-12 text-center">
        <Zap className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
        <h1 className="font-display text-2xl md:text-3xl font-bold text-yellow-300 text-glow-cyan mb-2">
          {t("fastCalcMenu.title")}
        </h1>
        <p className="text-white/60 text-sm font-body mb-2">
          {t("fastCalcMenu.subtitle")}
        </p>
        <div className="flex justify-center gap-2 mb-8">
          <span className="bg-yellow-500/20 border border-yellow-500/40 text-yellow-300 text-xs font-body px-3 py-1 rounded-full">
            {t("fastCalcMenu.badges.noCalculator")}
          </span>
          <span className="bg-sky-500/20 border border-sky-500/40 text-sky-300 text-xs font-body px-3 py-1 rounded-full">
            {t("fastCalcMenu.badges.mentalMath")}
          </span>
          <span className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-body px-3 py-1 rounded-full">
            {t("fastCalcMenu.badges.examPractice")}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => handleClick("/menghitung-cepat/game-latihan")}
            className="group bg-card/80 backdrop-blur border border-amber-500/30 hover:border-amber-400/60 rounded-xl p-5 text-left hover:box-glow-cyan transition-all duration-300 cursor-pointer animate-slide-up"
          >
            <div className="flex items-start gap-4">
              <Gamepad2 className="w-7 h-7 text-amber-400 mt-0.5 group-hover:scale-110 transition-transform shrink-0" />
              <div>
                <h3 className="font-display text-sm font-bold text-foreground mb-1 leading-tight">
                  {t("fastCalcMenu.cards.game.title")}
                </h3>
                <p className="text-xs text-muted-foreground font-body">
                  {t("fastCalcMenu.cards.game.description")}
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => handleClick("/menghitung-cepat/tabel-referensi")}
            className="group bg-card/80 backdrop-blur border border-yellow-500/30 hover:border-yellow-400/60 rounded-xl p-5 text-left hover:box-glow-cyan transition-all duration-300 cursor-pointer animate-slide-up"
          >
            <div className="flex items-start gap-4">
              <BookOpen className="w-7 h-7 text-yellow-400 mt-0.5 group-hover:scale-110 transition-transform shrink-0" />
              <div>
                <h3 className="font-display text-sm font-bold text-foreground mb-1 leading-tight">
                  {t("fastCalcMenu.cards.reference.title")}
                </h3>
                <p className="text-xs text-muted-foreground font-body">
                  {t("fastCalcMenu.cards.reference.description")}
                </p>
              </div>
            </div>
          </button>

          <button
            onClick={() => handleClick("/menghitung-cepat/latihan-flashcard")}
            className="group bg-card/80 backdrop-blur border border-fuchsia-500/30 hover:border-fuchsia-400/60 rounded-xl p-5 text-left hover:box-glow-cyan transition-all duration-300 cursor-pointer animate-slide-up"
          >
            <div className="flex items-start gap-4">
              <Brain className="w-7 h-7 text-fuchsia-400 mt-0.5 group-hover:scale-110 transition-transform shrink-0" />
              <div>
                <h3 className="font-display text-sm font-bold text-foreground mb-1 leading-tight">
                  {t("fastCalcMenu.cards.flashcards.title")}
                </h3>
                <p className="text-xs text-muted-foreground font-body">
                  {t("fastCalcMenu.cards.flashcards.description")}
                </p>
              </div>
            </div>
          </button>

          {topics.map((topic, i) => (
            <button
              key={topic.path}
              onClick={() => handleClick(topic.path)}
              className={`group bg-card/80 backdrop-blur border ${topic.border} rounded-xl p-5 text-left 
                hover:box-glow-cyan transition-all duration-300 cursor-pointer animate-slide-up`}
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="flex items-start gap-4">
                <topic.icon
                  className={`w-7 h-7 ${topic.color} mt-0.5 group-hover:scale-110 transition-transform shrink-0`}
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-foreground mb-1 leading-tight">
                    {t(`fastCalcMenu.topics.${topic.key}.title`)}
                  </h3>
                  <p className="text-xs text-muted-foreground font-body">
                    {t(`fastCalcMenu.topics.${topic.key}.description`)}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-10 bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-left">
          <p className="text-yellow-300 font-body text-sm font-bold mb-1">
            {t("fastCalcMenu.whyTitle")}
          </p>
          <p className="text-white/70 text-xs font-body leading-relaxed">
            <Trans
              i18nKey="fastCalcMenu.whyDescription"
              components={{
                em: <em />,
                strong: <strong className="text-cyan-300" />,
              }}
            />
          </p>
        </div>

        <button
          onClick={() => {
            playPopSound();
            navigate("/menu");
          }}
          className="mt-8 text-sm text-muted-foreground hover:text-primary transition-colors font-body cursor-pointer"
        >
          {t("fastCalcMenu.backToMenu")}
        </button>
      </div>
    </div>
  );
};

export default MenghitungCepatPage;
