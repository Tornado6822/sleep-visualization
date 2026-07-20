import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      appTitle: "Sleep Duration Dashboard",
      avgDuration: "Average Sleep Duration",
      dataSourceTitle: "Data Source",
      dataSourceValue: "Kaggle - Sleep Health and Lifestyle Dataset",
      sleepChartLegend: "Average Sleep Duration",
      professionChartTitle: "Average Sleep Duration by Profession",
      ageChartTitle: "Average Sleep Duration by Age",
      "All rights reserved": "All rights reserved",
      selectProfessions: "Select Professions",

      professions: {
        "Software Engineer": "Software Dev.",
        Doctor: "Doctor",
        "Sales Representative": "Sales Rep.",
        Teacher: "Teacher",
        Nurse: "Nurse",
        Engineer: "Engineer",
        Accountant: "Accountant",
        Scientist: "Scientist",
        Lawyer: "Lawyer",
        Salesperson: "Salesperson",
        Manager: "Manager",
      },
    },
  },
  fr: {
    translation: {
      appTitle: "Tableau de bord de la Durée de Sommeil",
      avgDuration: "Durée moyenne de Sommeil",
      dataSourceTitle: "Source de Données",
      dataSourceValue: "Kaggle - Données de Sommeil et Santé",
      sleepChartLegend: "Durée de Sommeil Moyenne",
      professionChartTitle: "Durée de Sommeil Moyenne par Métier",
      ageChartTitle: "Durée de Sommeil Moyenne par Age",
      "All rights reserved": "Tous droits réservés",
      selectProfessions: "Choisir Métiers",

      professions: {
        Doctor: "Docteur",
        "Software Engineer": "Dév. Logiciel",
        "Sales Representative": "Rep. ventes",
        Teacher: "Enseignant",
        Nurse: "Infirmière",
        Engineer: "Génie",
        Accountant: "Comptable",
        Scientist: "Scientifique",
        Lawyer: "Avocat",
        Salesperson: "Vendeur",
        Manager: "Gérant",
      },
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
