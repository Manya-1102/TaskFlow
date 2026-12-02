function FilterButtons({filter,setFilter,totalTasks,activeTasks,completedTasks,}) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">

      {/* All */}

      <button
        onClick={() => setFilter("All")}
        className={`rounded-2xl p-4 transition-all duration-300 shadow-lg ${
          filter === "All"
            ? "bg-gradient-to-r from-green-500 to-amber-500 text-white scale-105"
            : "bg-white/20 backdrop-blur-md slate-700 hover:scale-105"
        }`}
      >
        <div className="text-3xl mb-2">📋</div>
        <p className="font-semibold">All</p>
        <h2 className="text-3xl font-bold">
          {totalTasks}
        </h2>
      </button>

      {/* Active */}

      <button
        onClick={() => setFilter("Active")}
        className={`rounded-2xl p-4 transition-all duration-300 shadow-lg ${
          filter === "Active"
            ? "bg-gradient-to-r from-green-500 to-amber-500 text-white scale-105"
            : "bg-white/20 backdrop-blur-md text-slate-700 hover:scale-105"
        }`}
      >
        <div className="text-3xl mb-2">⏳</div>
        <p className="font-semibold">Active</p>
        <h2 className="text-3xl font-bold">
          {activeTasks}
        </h2>
      </button>

      {/* Completed */}
      <button
        onClick={() => setFilter("Completed")}
        className={`rounded-2xl p-4 transition-all duration-300 shadow-lg ${
          filter === "Completed"
            ? "bg-gradient-to-r from-green-500 to-amber-500 text-white scale-105"
            : "bg-white/20 backdrop-blur-md text-slate-700 hover:scale-105"
        }`}
      >
        <div className="text-3xl mb-2">✅</div>
        <p className="font-semibold">Completed</p>
        <h2 className="text-3xl font-bold">
          {completedTasks}
        </h2>
      </button>

    </div>
  );
}

export default FilterButtons;