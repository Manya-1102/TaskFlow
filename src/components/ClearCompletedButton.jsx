function ClearCompletedButton({completedTasks,clearCompleted,
}) {

  if (completedTasks === 0) {
    return null;
  }

  return (
    <div className="flex justify-end mt-6">
      <button
        onClick={clearCompleted}
        className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-semibold transition"
      >
        🗑 Clear Completed ({completedTasks})
      </button>
    </div>
  );
}

export default ClearCompletedButton;