function Sidebar({ tasks, filter, setFilter, setTasks }) {
  const upcomingReminders = tasks
    .filter((t) => t.reminder && !t.completed)
    .sort((a, b) => parseReminder(a.reminder) - parseReminder(b.reminder));

  const navItems = [
    { label: "All Tasks", icon: "☰", value: "All" },
    { label: "Active", icon: "○", value: "Active" },
    { label: "Completed", icon: "✓", value: "Completed" },
  ];

  return (
    <aside className="fixed left-0 top-16 bottom-0 w-56 bg-blue-50 border-r border-gray-200 flex flex-col px-4 py-6 gap-6">
      <div>
        <h2 className="text-blue-700 font-bold text-lg">Filters</h2>
        <p className="text-gray-400 text-xs">Organize your day</p>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map(({ label, icon, value }) => (
          <button
            key={value}
            onClick={() => setFilter(value)}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-left w-full
              ${filter === value ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:bg-gray-100"}`}
          >
            <span>{icon}</span>
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="bg-blue-100 rounded-xl p-3 flex flex-col min-h-0 flex-1">
        <div className="flex items-center justify-between mb-3 shrink-0">
          <h3 className="text-sm font-bold">Upcoming Reminders</h3>
          <span>🔔</span>
        </div>
        <div className="overflow-y-auto flex-1 pr-1 space-y-2">
          {upcomingReminders.length === 0 && (
            <p className="text-xs text-gray-400 text-center mt-2">
              No upcoming reminders
            </p>
          )}
          {upcomingReminders.map((t) => (
            <div key={t.id} className="bg-white rounded-lg p-2 mb-2">
              <p className="text-sm font-semibold text-gray-800">{t.text}</p>
              <p
                className={`text-xs font-bold mt-1 ${t.reminder?.startsWith("Today") ? "text-blue-600" : "text-gray-500"}`}
              >
                {t.reminder}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3 shrink-0">
        <button
          onClick={() => setTasks([])}
          className="bg-gray-800 text-white rounded-lg py-2 text-sm font-semibold w-full"
        >
          Clear All
        </button>
        <div className="flex items-center gap-2 text-gray-500 text-sm px-1 cursor-pointer hover:text-gray-700">
          <span>⚙</span>
          <span>Settings</span>
        </div>
      </div>
    </aside>
  );
}
function parseReminder(reminder) {
  if (!reminder) return Infinity;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (reminder.startsWith("Today")) {
    const timePart = reminder.replace("Today, ", "");
    const [time, modifier] = timePart.split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    return new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
      hours,
      minutes,
    ).getTime();
  }

  if (reminder.startsWith("Tomorrow")) {
    const timePart = reminder.replace("Tomorrow, ", "");
    const [time, modifier] = timePart.split(" ");
    let [hours, minutes] = time.split(":").map(Number);
    if (modifier === "PM" && hours !== 12) hours += 12;
    if (modifier === "AM" && hours === 12) hours = 0;
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    return new Date(
      tomorrow.getFullYear(),
      tomorrow.getMonth(),
      tomorrow.getDate(),
      hours,
      minutes,
    ).getTime();
  }
  return new Date(reminder).getTime() || Infinity;
}

export default Sidebar;
