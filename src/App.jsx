import { useState } from "react";
import { parseCsvData } from "./util/parseCsvData";
import SleepBarChart from "./components/SleepBarChart";
import { transformData } from "./util/transformData";

function App() {
  const { rows, loading, error } = parseCsvData("./sleepData.csv");
  //console.log(rows);
  const data = transformData(rows);
  console.log(data);
  return <SleepBarChart data={data} />;
}

export default App;
