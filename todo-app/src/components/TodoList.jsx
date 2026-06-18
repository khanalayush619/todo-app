function TodoList({ tasks, setTasks }) {
  const toggleTask = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const clearCompleted = () =>
    setTasks((prev) => prev.filter((t) => !t.completed));

  return (
    <div>
      {tasks.length === 0 && (
        <p className="text-center text-sm text-gray-400 py-10">
          No tasks here! Add Task
        </p>
      )}

      {tasks.map((task) => (
        <div
          key={task.id}
          className="flex items-center gap-4 border-b border-gray-200 px-6 py-5"
        >
          {/* Checkbox */}
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTask(task.id)}
            className="w-4 h-4 accent-blue-700 cursor-pointer shrink-0"
          />

          {/* Task text with strikethrough when completed */}
          <span
            className={`flex-1 text-sm transition-all duration-200 ${
              task.completed ? "line-through text-gray-400" : "text-gray-800"
            }`}
          >
            {task.text}
          </span>

          {/* Reminder badge */}
          {task.reminder && (
            <span className="text-xs text-blue-600 whitespace-nowrap">
              🔔 {task.reminder}
            </span>
          )}

          {/* Delete button */}
          <button
            onClick={() => deleteTask(task.id)}
            className="text-gray-300 hover:text-red-500 transition-colors text-lg leading-none shrink-0 cursor-pointer"
            title="Delete task"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default TodoList;
