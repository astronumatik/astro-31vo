import PracticeCollectionBankPage from "@/components/bank-soal/PracticeCollectionBankPage";
import KalimatTerbukaTertutupPage from "@/pages/tugas-latihan-mandiri/plsv-ptlsv/KalimatTerbukaTertutupPage";
import PengertianPLSVPage from "@/pages/tugas-latihan-mandiri/plsv-ptlsv/PengertianPLSVPage";
import PenyelesaianPLSVPage from "@/pages/tugas-latihan-mandiri/plsv-ptlsv/PenyelesaianPLSVPage";
import ModelMatematikaPLSVPage from "@/pages/tugas-latihan-mandiri/plsv-ptlsv/ModelMatematikaPLSVPage";
import PengertianPtLSVPage from "@/pages/tugas-latihan-mandiri/plsv-ptlsv/PengertianPtLSVPage";
import PenyelesaianPtLSVPage from "@/pages/tugas-latihan-mandiri/plsv-ptlsv/PenyelesaianPtLSVPage";
import ModelMatematikaPtLSVPage from "@/pages/tugas-latihan-mandiri/plsv-ptlsv/ModelMatematikaPtLSVPage";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { PLSV_TRANSLATIONS } from "./PLSVTranslations";

const sections = [
  ["openClosed", KalimatTerbukaTertutupPage],
  ["linearEquationConcept", PengertianPLSVPage],
  ["linearEquationSolution", PenyelesaianPLSVPage],
  ["linearEquationModel", ModelMatematikaPLSVPage],
  ["linearInequalityConcept", PengertianPtLSVPage],
  ["linearInequalitySolution", PenyelesaianPtLSVPage],
  ["linearInequalityModel", ModelMatematikaPtLSVPage],
] as const;

export default function PLSVPage() {
  const { language } = useLanguage();
  const translations = pickLang(PLSV_TRANSLATIONS, language);

  return (
    <PracticeCollectionBankPage
      title={translations.title}
      subtitle={translations.subtitle}
      uiText={translations}
      sections={sections.map(([key, Page]) => ({
        label: translations.sections[key],
        Page,
      }))}
    />
  );
}
