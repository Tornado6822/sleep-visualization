import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      appTitle: "Canada Population Dashboard",
      populationOfCanada: "Population of Canada",
      latestQuarter: "latest quarter",
      largestProvince: "Largest province",
      dataSource: "Data source",
      sourceName: "Statistics Canada",
      populationOverTime: "Population over time",
      populationByProvince: "Population by province",
      shareOfPopulation: "Share of national population",
      loadError: "Failed to load data",
    },
  },
  fr: {
    translation: {
      appTitle: "Tableau de bord de la population du Canada",
      populationOfCanada: "Population du Canada",
      latestQuarter: "dernier trimestre",
      largestProvince: "Province la plus peuplée",
      dataSource: "Source des données",
      sourceName: "Statistique Canada",
      populationOverTime: "Population au fil du temps",
      populationByProvince: "Population par province",
      shareOfPopulation: "Part de la population nationale",
      loadError: "Échec du chargement des données",
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en", // default language
  fallbackLng: "en",
  interpolation: { escapeValue: false }, // React already escapes
});

export default i18n;
