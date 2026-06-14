function TaskItem({
  task,
  deleteTask,
  toggleComplete
}) {
  return (
    <div className="task-card">

      <h3>{task.title}</h3>

      <p>Category : {task.category}</p>

      <p>Priority : {task.priority}</p>

      <p>Due Date : {task.dueDate}</p>

      <p>
        Status :
        {task.completed
          ? " Completed"
          : " Pending"}
      </p>

      <button
        className="btn-success"
        onClick={() => toggleComplete(task.id)}
      >
        Complete
      </button>

      <button
        className="btn-danger"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>

    </div>
  );
}

export default TaskItem;