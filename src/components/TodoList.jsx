import TodoItem from "./TodoItem";
function TodoList({ tasks,  setTaskToDelete, editTask,toggleComplete}) {
  if (tasks.length === 0) {
  return (
    <div className="mt-10 rounded-3xl bg-white/20 backdrop-blur-md border border-white/30 p-10 text-center shadow-lg">

      <div className="text-6xl mb-4">
        📝
      </div>

      <h2 className="text-2xl font-bold text-slate-800">
        No tasks yet
      </h2>

      <p className="text-slate-600 mt-2">
        Start by adding your first task!
      </p>

    </div>
  );
}
  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task}  setTaskToDelete={setTaskToDelete}  editTask={editTask} toggleComplete={toggleComplete}/>
      ))}
    </div>
  );
}

export default TodoList;