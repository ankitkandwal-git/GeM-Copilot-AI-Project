import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import Card from "../common/Card";

const PIE_COLORS = ["#1d4ed8", "#059669", "#d97706", "#64748b"];

const ChartCard = ({ title, type = "bar", data = [] }) => (
  <Card>
    <h3 className="mb-4 text-sm font-bold text-slate-900">{title}</h3>
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        {type === "bar" ? (
          <BarChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Bar dataKey="value" fill="#1d4ed8" radius={[6, 6, 0, 0]} />
          </BarChart>
        ) : type === "area" ? (
          <AreaChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#1d4ed8"
              fill="#dbeafe"
              strokeWidth={2}
            />
          </AreaChart>
        ) : (
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={75}
              label
            >
              {data.map((entry, idx) => (
                <Cell
                  key={entry.name}
                  fill={PIE_COLORS[idx % PIE_COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  </Card>
);

export default ChartCard;
