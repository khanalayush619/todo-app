function Header({ tasks, filter, setFilter }) {
  const activeCount = tasks.filter((task) => !task.completed).length;
  return (
    <header className="fixed top-0 w-full bg-white border-b border-gray-200 z-50">
      <div className=" max-w-5xl flex align-center justify-between mx-auto py-4 px-8">
        <span className="text-gray-900 font-bold text-2xl">TaskFocus</span>
        <ul className="flex items-center gap-6 text-sm font-semibold text-gray-600">
          <li
            className={`cursor-pointer ${filter === "All" ? "text-blue-700 border-b-2 border-blue-700 pb-1" : ""}`}
            onClick={() => setFilter("All")}
          >
            All Tasks
          </li>
          <li
            className={`cursor-pointer ${filter === "Active" ? "text-blue-700 border-b-2 border-blue-700 pb-1" : ""}`}
            onClick={() => setFilter("Active")}
          >
            Active
          </li>
          <li
            className={`cursor-pointer ${filter === "Completed" ? "text-blue-700 border-b-2 border-blue-700 pb-1" : ""}`}
            onClick={() => setFilter("Completed")}
          >
            Completed
          </li>
        </ul>
        <span className="bg-blue-50 text-blue-700 font-bold text-sm px-3 py-1 rounded-full">
          {activeCount} task{activeCount !== 1 ? "s" : ""} left
        </span>
      </div>
    </header>
  );
}

export default Header;
