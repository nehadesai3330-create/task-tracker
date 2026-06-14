import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Dashboard() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "UI Design", status: "Completed" },
    { id: 2, title: "API Integration", status: "Pending" },
    { id: 3, title: "Testing", status: "Pending" },
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask,
        status: "Pending",
      },
    ]);

    setNewTask("");
  };

  const completeTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, status: "Completed" }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const completed = tasks.filter(
    (t) => t.status === "Completed"
  ).length;

  const pending = tasks.filter(
    (t) => t.status === "Pending"
  ).length;

  const monthlyData = [
    { month: "Jan", tasks: 12 },
    { month: "Feb", tasks: 18 },
    { month: "Mar", tasks: 14 },
    { month: "Apr", tasks: 22 },
    { month: "May", tasks: 19 },
    { month: "Jun", tasks: 28 },
  ];

  const pieData = [
    { name: "Completed", value: completed },
    { name: "Pending", value: pending },
  ];

  const COLORS = ["#22c55e", "#f59e0b"];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        fontFamily: "Arial",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: "250px",
          background: "#111827",
          padding: "25px",
        }}
      >
        <h2>🚀 Tasks</h2>

        <div style={{ marginTop: "40px" }}>
          <p></p>
          <p></p>
          <p></p>
          <p></p>
          <p></p>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, padding: "30px" }}>
        <h1>Task Tracker Dashboard</h1>

        {/* Cards */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "15px",
              width: "220px",
            }}
          >
            <h3>Total Tasks</h3>
            <h1>{tasks.length}</h1>
          </div>

          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "15px",
              width: "220px",
            }}
          >
            <h3>Completed</h3>
            <h1>{completed}</h1>
          </div>

          <div
            style={{
              background: "#1e293b",
              padding: "20px",
              borderRadius: "15px",
              width: "220px",
            }}
          >
            <h3>Pending</h3>
            <h1>{pending}</h1>
          </div>
        </div>

        {/* Add Task */}
        <div style={{ marginTop: "30px" }}>
          <input
            type="text"
            placeholder="Add new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            style={{
              padding: "12px",
              width: "300px",
              borderRadius: "10px",
              border: "none",
            }}
          />

          <button
            onClick={addTask}
            style={{
              marginLeft: "10px",
              padding: "12px 20px",
              background: "#2563eb",
              color: "white",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Add Task
          </button>
        </div>

        {/* Task List */}
        <div
          style={{
            marginTop: "30px",
            background: "#1e293b",
            padding: "20px",
            borderRadius: "15px",
          }}
        >
          <h2>Tasks</h2>

          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px",
                marginBottom: "10px",
                background: "#334155",
                borderRadius: "10px",
              }}
            >
              <span>
                {task.title} - {task.status}
              </span>

              <div>
                <button
                  onClick={() => completeTask(task.id)}
                  style={{ marginRight: "10px" }}
                >
                  Complete
                </button>

                <button onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              width: "600px",
              height: "350px",
              background: "#1e293b",
              borderRadius: "15px",
              padding: "20px",
            }}
          >
            <h3>Monthly Progress</h3>

            <ResponsiveContainer width="100%" height="85%">
              <BarChart data={monthlyData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="tasks" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div
            style={{
              width: "350px",
              height: "350px",
              background: "#1e293b",
              borderRadius: "15px",
              padding: "20px",
            }}
          >
            <h3>Task Status</h3>

            <ResponsiveContainer width="100%" height="85%">
              <PieChart>
                <Pie data={pieData} dataKey="value" outerRadius={100}>
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;