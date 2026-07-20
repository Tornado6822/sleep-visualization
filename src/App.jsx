import { useState } from "react";
import { parseCsvData } from "./util/parseCsvData";
import SleepBarChart from "./components/SleepBarChart";
import { transformData, getSleepData, getAvgSleep } from "./util/transformData";
import DashboardNavbar from "./components/DashboardNav";
import AgeLineChart from "./components/AgeLineChart";
import InfoCard from "./components/InfoCard";
import { useTranslation } from "react-i18next";
import Select from "react-select";

import "./app.css";

function App() {
  const { t, i18n } = useTranslation();
  const { rows, loading, error } = parseCsvData("./sleepData.csv");

  const [selectedProfessions, setSelectedProfessions] = useState([]);
  const professions = [...new Set(rows.map((p) => p.Occupation))];

  const data1 = transformData(rows, selectedProfessions);
  const data2 = getSleepData(rows);

  const avgSleep = getAvgSleep(rows);

  return (
    <>
      <DashboardNavbar />
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-12">
            <InfoCard title="avgDuration" value={avgSleep + "hrs"} />
          </div>
          <div className="col-md-6 col-12">
            <InfoCard title="dataSourceTitle" value="dataSourceValue" />
          </div>
        </div>
        <div className="chart-card container my-4">
          <h4>{t("professionChartTitle")}</h4>
          <SleepBarChart data={data1} />
          <Select
            isMulti
            className="profession-select"
            classNamePrefix="select"
            placeholder={t("selectProfessions")}
            options={professions.map((profession) => ({
              value: profession,
              label: t(`professions.${profession}`),
            }))}
            onChange={(selected) =>
              setSelectedProfessions(
                selected ? selected.map((item) => item.value) : [],
              )
            }
          />
        </div>
        <div className="chart-card">
          <h4>{t("ageChartTitle")}</h4>
          <AgeLineChart data={data2} />
        </div>
      </div>
      <footer className=" text-center py-4">
        <small> © 2026 Patrick Morel. {t("All rights reserved")}.</small>
      </footer>
    </>
  );
}

export default App;
