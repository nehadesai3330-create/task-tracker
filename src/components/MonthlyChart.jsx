import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

function MonthlyChart() {

  const data = [
    { month: "Jan", tasks: 10 },
    { month: "Feb", tasks: 15 },
    { month: "Mar", tasks: 8 },
    { month: "Apr", tasks: 20 },
    { month: "May", tasks: 25 },
    { month: "Jun", tasks: 18 }
  ];

  return (
    <div className="card">
      <h2>Monthly Productivity</h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />

          <Line
            type="monotone"
            dataKey="tasks"
            stroke="#3B82F6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyChart;