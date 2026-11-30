import PracticeCollectionBankPage from "@/components/bank-soal/PracticeCollectionBankPage";
import PengertianUnsurAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/PengertianUnsurAljabarPage";
import PenjumlahanPenguranganAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/PenjumlahanPenguranganAljabarPage";
import PerkalianAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/PerkalianAljabarPage";
import PembagianAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/PembagianAljabarPage";
import PemangkatanAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/PemangkatanAljabarPage";
import SubstitusiBilanganAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/SubstitusiBilanganAljabarPage";
import FaktorisasiAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/FaktorisasiAljabarPage";
import MenyederhanakanPecahanAljabarPage from "@/pages/tugas-latihan-mandiri/aljabar/MenyederhanakanPecahanAljabarPage";
import { useLanguage } from "@/contexts/LanguageContext";
import { pickLang } from "@/lib/pickLang";
import { ALJABAR_TRANSLATIONS } from "./AljabarTranslations";

const sections = [
  ["concepts", PengertianUnsurAljabarPage],
  ["additionSubtraction", PenjumlahanPenguranganAljabarPage],
  ["multiplication", PerkalianAljabarPage],
  ["division", PembagianAljabarPage],
  ["powers", PemangkatanAljabarPage],
  ["substitution", SubstitusiBilanganAljabarPage],
  ["factoring", FaktorisasiAljabarPage],
  ["algebraicFractions", MenyederhanakanPecahanAljabarPage],
] as const;

export default function AljabarPage() {
  const { language } = useLanguage();
  const translations = pickLang(ALJABAR_TRANSLATIONS, language);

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
