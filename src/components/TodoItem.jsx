function TodoItem({
  task,
  setTaskToDelete,
  toggleComplete,
  editTask,
}) {
  // Check whether the task is overdue
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(task.dueDate);
  dueDate.setHours(0, 0, 0, 0);

  const isOverdue = dueDate < today && !task.completed;

  return (
    <div
      className={`bg-white/20 backdrop-blur-md border rounded-2xl p-5 shadow-lg ${
        isOverdue ? "border-red-500" : "border-transparent"
      }`}
    >
      {/* Top Section */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-start">
        <div className="flex gap-3">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleComplete(task.id)}
          />

          <div>
            <h3
              className={
                task.completed
                  ? "text-lg font-bold line-through text-gray-400"
                  : "text-black text-lg font-semibold"
              }
            >
              {task.title}
            </h3>

            <p
              className={
                task.completed
                  ? "line-through text-gray-400"
                  : ""
              }
            >
              {task.description}
            </p>
          </div>
        </div>

        {/* Priority + Overdue */}
        <div className="flex flex-wrap gap-2 items-center">
          {isOverdue && (
            <span className="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-semibold">
              🔴 Overdue
            </span>
          )}

          <span className="bg-red-500 text-black text-xs px-3 py-1 rounded-full">
            {task.priority}
          </span>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center mt-5">
        <span className="text-black/70 text-sm">
          {task.dueDate}
        </span>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          {/* Edit Button */}
          <button
            onClick={() => editTask(task)}
            className="bg-yellow-400 px-3 py-2 rounded-lg hover:scale-105 hover:bg-amber-500 transition"
          >
            Edit ✏️
          </button>

          {/* Delete Button */}
          <button
            onClick={() => setTaskToDelete(task)}
            className="bg-red-500 px-3 py-2 rounded-lg hover:scale-105 hover:bg-red-600 transition"
          >
            Delete 🗑️
          </button>
        </div>
      </div>
    </div>
  );
}

export default TodoItem;