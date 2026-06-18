import { useState } from "react";

function TodoInput({ setTasks }) {
  const [text, setText] = useState("");
  const [reminder, setReminder] = useState("");
  const [showPicker, setShowPicker] = useState(false);

  const handleChange = (e) => {
    setText(e.target.value);
  };

  const handleClick = (e) => {
    if (text.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      reminder: reminder ? formatReminder(reminder) : null,
    };

    setTasks((prevTask) => [newTask, ...prevTask]);
    setText("");
    setReminder("");
    setShowPicker(false);
  };

  const formatReminder = (datetimeLocal) => {
    const date = new Date(datetimeLocal);
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const isToday = date.toDateString() === today.toDateString();
    const isTommorow = date.toDateString() === tomorrow.toDateString();

    const timeStr = date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    if (isToday) return `Today, ${timeStr}`;
    if (isTommorow) return `Tomorrow, ${timeStr}`;
    return `${date.toLocaleDateString([], { month: "short", day: "numeric" })}`;
  };

  return (
    <section className="flex flex-col mt-15 pt-5 gap-6 mx-auto max-w-2xl w-full">
      <div className="flex flex-col gap-2">
        <span
          className="text-3xl font-semibold
        "
        >
          Good morning, Alex
        </span>
        <p className="text-gray-600 text-sm tracking-wide">
          Your productivity target is 80% today. Stay focused.
        </p>
      </div>
      <div className="bg-white border-2 border-gray-200 rounded-xl pl-5 p-2 flex w-full">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={handleChange}
          className="outline-none w-full"
        />

        <button
          onClick={() => setShowPicker((prev) => !prev)}
          className={`text-lg px-2 cursor-pointer ${reminder ? "text-blue-600" : "text-gray-400 hover:text-blue-500"}`}
        >
          🔔
        </button>

        <button
          onClick={handleClick}
          className="whitespace-nowrap text-xs font-medium bg-blue-800 rounded-lg text-white px-5 py-2 cursor-pointer"
        >
          + Add Task
        </button>
      </div>

      {showPicker && (
          <div className="absolute top-16 right-0 bg-white border border-gray-200 rounded-xl shadow-lg p-4 z-50 flex flex-col gap-3 w-72">
            <p className="text-sm font-semibold text-gray-700">Set Reminder</p>
            <input
              type="datetime-local"
              value={reminder}
              onChange={(e) => setReminder(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500"
            />
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => { setReminder(""); setShowPicker(false); }}
                className="text-xs text-gray-500 px-3 py-1 rounded-lg hover:bg-gray-100"
              >
                Clear
              </button>
              <button
                onClick={() => setShowPicker(false)}
                className="text-xs bg-blue-700 text-white px-3 py-1 rounded-lg"
              >
                Done
              </button>
            </div>
          </div>
        )}

      {/* Show selected reminder preview */}
      {reminder && (
        <p className="text-xs text-blue-600 -mt-4">
          🔔 Reminder set for: {formatReminder(reminder)}
        </p>
      )}
    </section>
  );
}

export default TodoInput;
