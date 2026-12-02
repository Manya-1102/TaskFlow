function TodoForm({
  newTask,
  setNewTask,
  newDescription,
  setNewDescription,
  priority,
  setPriority,
  dueDate,
  setDueDate,
  addTask,
  editingTask,
}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">

      {/* Title */}
      <input
        type="text"
        placeholder="Enter task title..."
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        className="w-full px-4 py-3 rounded-2xl bg-white/20 border border-white/30 text-purple-600 placeholder:text-gray-700 outline-none focus:ring-2 focus:ring-purple-400"
      />

      {/* Description */}
      <textarea
        placeholder="Enter description..."
        value={newDescription}
        onChange={(e) => setNewDescription(e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-2xl bg-white/20 border border-white/30 text-purple-600 placeholder:text-gray-700 outline-none resize-none focus:ring-2 focus:ring-purple-400"
      />

      {/* Priority */}
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full px-4 py-3 rounded-2xl bg-white/20 border border-white/30 text-purple-600 outline-none"
      >
        <option value="Low">🟢 Low</option>
        <option value="Medium">🟡 Medium</option>
        <option value="High">🔴 High</option>
      </select>

      {/* Due Date */}
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="w-full px-4 py-3 rounded-2xl bg-white/20 border border-white/30 text-purple-600 outline-none"
      />

      {/* Add / Update Button */}
      <button
        onClick={addTask}
        className="w-full sm:col-span-2 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-cyan-600 text-white font-semibold shadow-lg hover:scale-[1.02] transition"
      >
        {editingTask ? "Update Task" : "Add Task"}
      </button>

    </div>
  );
}

export default TodoForm;