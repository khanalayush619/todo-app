import { useState } from "react";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import FilterButton from "./components/FilterButton";
import Sidebar from "./components/Sidebar";

const SEED_TASKS = [
  {
    id: 1,
    text: "Review quarterly research findings",
    completed: false,
    reminder: "Tomorrow, 10:00 AM",
  },
  {
    id: 2,
    text: "Draft architecture for TaskFocus API",
    completed: false,
    reminder: "Today, 4:30 PM",
  },
  {
    id: 3,
    text: "Complete deep work session #1",
    completed: true,
    reminder: null,
  },
  {
    id: 4,
    text: "Update design system tokens",
    completed: false,
    reminder: null,
  },
];

function parseReminder(reminder) {
  if (!reminder) return Infinity;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const parseTime = (base, timePart) => {
    const [time, modifier] = timePart.trim().split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    return new Date(
      base.getFullYear(),
      base.getMonth(),
      base.getDate(),
      hours,
      minutes,
    ).getTime();
  };

  if (reminder.startsWith("Today"))
    return parseTime(today, reminder.replace("Today, ", ""));
  if (reminder.startsWith("Tomorrow")) {
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    return parseTime(tomorrow, reminder.replace("Tomorrow, ", ""));
  }
  return new Date(reminder).getTime() || Infinity;
}

function App() {
  const [tasks, setTasksRaw] = useState(() => {
    try {
      const stored = localStorage.getItem("taskfocus-tasks");
      return stored ? JSON.parse(stored) : SEED_TASKS;
    } catch {
      return SEED_TASKS;
    }
  });

  const [filter, setFilter] = useState("All");

  const setTasks = (updater) => {
    setTasksRaw((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      localStorage.setItem("taskfocus-tasks", JSON.stringify(next));
      return next;
    });
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.reminder && b.reminder)
      return parseReminder(a.reminder) - parseReminder(b.reminder);
    if (a.reminder) return -1;
    if (b.reminder) return 1;
    return 0;
  });

  const filteredTasks = sortedTasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Header tasks={tasks} filter={filter} setFilter={setFilter} />
      <Sidebar
        tasks={tasks}
        filter={filter}
        setFilter={setFilter}
        setTasks={setTasks}
      />
      <main className="flex-1 ml-56">
        <TodoInput setTasks={setTasks} />
        <FilterButton
          tasks={filteredTasks}
          filter={filter}
          setFilter={setFilter}
          setTasks={setTasks}
        />
      </main>
    </div>
  );
}

export default App;
