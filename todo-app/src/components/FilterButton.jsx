import TodoList from "./TodoList";

function FilterButton({ tasks, filter, setFilter, setTasks }) {
  const completedCount = tasks.filter((t) => t.completed).length;

  const clearCompleted = () =>
    setTasks((prev) => prev.filter((t) => !t.completed));

  return (
    <div className="max-w-2xl bg-white border-2 border-gray-200 rounded-xl mx-auto mt-10 flex flex-col max-h-103">
      {/* Filter tabs - fixed, never scrolls */}
      <div className="flex gap-x-12 text-gray-600 text-sm font-semibold border-b border-gray-200 px-6 py-4 shrink-0">
        {["All", "Active", "Completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`${filter === f ? "bg-blue-700 text-white px-3 py-1 rounded-full" : ""}`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Scrollable task list only */}
      <div className="overflow-y-auto flex-1">
        <TodoList tasks={tasks} setTasks={setTasks} />
      </div>

      {/* Footer - fixed at bottom, never scrolls */}
      <div className="flex justify-between items-center px-6 py-3 text-sm font-semibold text-gray-700 border-t border-gray-200 shrink-0 bg-blue-50 rounded-b-xl">
        <span>{tasks.filter((t) => !t.completed).length} items remaining</span>
        <button
          onClick={clearCompleted}
          disabled={completedCount === 0}
          className={`font-semibold transition-colors ${
            completedCount > 0
              ? "text-blue-600 hover:text-blue-800 cursor-pointer"
              : "text-gray-300 cursor-not-allowed"
          }`}
        >
          Clear All Completed
        </button>
      </div>
    </div>
  );
}

export default FilterButton;
