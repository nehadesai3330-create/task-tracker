import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function AddTask() {
  const { addTask } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = () => {
    if (!title) return;

    const newTask = {
      id: Date.now(),
      title,
      category,
      priority,
      dueDate,
      completed: false
    };

    addTask(newTask);

    setTitle("");
    setCategory("Work");
    setPriority("Medium");
    setDueDate("");
  };

  return (
    <div className="card mb-4">

      <h2>Add Task</h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Work</option>
        <option>Study</option>
        <option>Personal</option>
      </select>

      <br /><br />

      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <br /><br />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <br /><br />

      <button className="btn-primary" onClick={handleSubmit}>
        Add Task
      </button>

    </div>
  );
}

export default AddTask;