import { useState } from "react";
import { parseCsvData } from "./util/parseCsvData";
import SleepBarChart from "./components/SleepBarChart";
import { transformData, getSleepData } from "./util/transformData";
import DashboardNavbar from "./components/DashboardNav";
import AgeLineChart from "./components/AgeLineChart";

function App() {
  const { rows, loading, error } = parseCsvData("./sleepData.csv");

  const data1 = transformData(rows);
  const data2 = getSleepData(rows);

  console.log(data2);

  return (
    <>
      <DashboardNavbar />
      <div className="container">
        <SleepBarChart data={data1} />
        <AgeLineChart data={data2} />
      </div>
    </>
  );
}

export default App;
