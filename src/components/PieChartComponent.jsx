import { PieChart, Pie, Tooltip } from "recharts";

const data = [
  { name: "Completed", value: 60 },
  { name: "Pending", value: 30 },
  { name: "Overdue", value: 10 },
];

const PieChartComponent = () => {
  return (
    <PieChart width={300} height={250}>
      <Pie data={data} dataKey="value" nameKey="name" fill="#6366f1" />
      <Tooltip />
    </PieChart>
  );
};

export default PieChartComponent;