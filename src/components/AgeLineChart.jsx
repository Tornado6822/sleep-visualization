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

function PopulationLineChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="6 6" />
        <XAxis dataKey="age" />
        <YAxis
          tickFormatter={(v) => (v / 1000000).toFixed(1) + "M"}
          domain={["auto", "auto"]}
        />
        <Tooltip formatter={(v) => v.toLocaleString()} />
        <Line
          type="monotone"
          dataKey="sleepDuration"
          stroke="#0d6efd"
          strokeWidth={2}
          dot={false}
        />
        <Brush dataKey="age" height={24} stroke="#0d6efd" travellerWidth={10} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default PopulationLineChart;
