function DeleteConfirmBox({
  taskToDelete,
  setTaskToDelete,
  deleteTask,
}) {

  if (!taskToDelete) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-md shadow-2xl">

        <div className="text-5xl text-center mb-4">
          🗑️
        </div>

        <h2 className="text-2xl font-bold text-center mb-3">
          Delete Task
        </h2>

        <p className="text-center text-gray-600 mb-2">
          Are you sure you want to delete
        </p>

        <p className="font-semibold text-center text-lg mb-6">
          "{taskToDelete.title}" ?
        </p>

        <p className="text-center text-red-500 text-sm mb-8">
          This action cannot be undone.
        </p>

        <div className="flex justify-center gap-4">

          <button
            onClick={() => setTaskToDelete(null)}
            className="px-6 py-2 rounded-xl bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              deleteTask(taskToDelete.id);
              setTaskToDelete(null);
            }}
            className="px-6 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600"
          >
            Delete
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteConfirmBox;