import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { useTranslation } from "react-i18next";

const SleepBarChart = ({ data }) => {
  const { t, i18n } = useTranslation();

  return (
    <BarChart
      style={{
        width: "100%",
        maxWidth: "2000px",
        maxHeight: "50vh",
        aspectRatio: 1.618,
      }}
      responsive
      data={data}
      margin={{
        top: 5,
        right: 0,
        left: 0,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis
        dataKey="profession"
        tickFormatter={(value) => t(`professions.${value}`)}
      />
      <YAxis width="" />
      <Tooltip
        formatter={(value, name) => {
          return [`${value}hrs`, t("avgDuration")];
        }}
      />
      <Legend />
      <Bar
        name={t("sleepChartLegend")}
        dataKey="sleepDuration"
        fill="var(--accent)"
        activeBar={{ fill: "var(--chartBarHover)", stroke: "var(--accent)" }}
        radius={[10, 10, 0, 0]}
      />
    </BarChart>
  );
};

export default SleepBarChart;
