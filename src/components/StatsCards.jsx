function StatsCards({ tasks }) {
  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "30px",
        flexWrap: "wrap",
      }}
    >
      <div style={card}>
        <h4>Total Tasks</h4>
        <h1>{total}</h1>
      </div>

      <div style={card}>
        <h4>Completed</h4>
        <h1>{completed}</h1>
      </div>

      <div style={card}>
        <h4>Pending</h4>
        <h1>{pending}</h1>
      </div>
    </div>
  );
}

const card = {
  background: "linear-gradient(135deg,#1e293b,#334155)",
  color: "white",
  padding: "20px",
  borderRadius: "15px",
  minWidth: "220px",
  boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
};

export default StatsCards;