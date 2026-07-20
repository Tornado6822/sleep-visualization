import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Brush,
} from "recharts";
import { useTranslation } from "react-i18next";

function AgeLineChart({ data }) {
  const { t, i18n } = useTranslation();
  return (
    <ResponsiveContainer width="100%" height={270}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="6 6" />
        <XAxis dataKey="age" />
        <YAxis
          tickFormatter={(v) => v.toFixed(1) + "Hrs"}
          domain={["auto", "auto"]}
        />
        <Tooltip
          formatter={(value, name) => {
            return [`${value}hrs`, t("avgDuration")];
          }}
        />
        <Line
          type="monotone"
          dataKey="sleepDuration"
          stroke="var(--accent)"
          strokeWidth={2}
          dot={false}
        />
        <Brush
          dataKey="age"
          height={24}
          stroke="var(--accent)"
          travellerWidth={10}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default AgeLineChart;
