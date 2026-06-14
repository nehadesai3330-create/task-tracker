import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function ProgressBar() {

  const { tasks } = useContext(TaskContext);

  const completed =
    tasks.filter(task => task.completed).length;

  const percentage =
    tasks.length === 0
      ? 0
      : (completed / tasks.length) * 100;

  return (

    <div className="card">

      <h2>Productivity</h2>

      <div className="progress">

        <div
          className="progress-fill"
          style={{
            width: `${percentage}%`
          }}
        ></div>

      </div>

      <p>{percentage.toFixed(0)}% Completed</p>

    </div>

  );
}

export default ProgressBar;