import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import TodoForm from "./components/TodoForm.jsx";
import FilterButtons from "./components/FilterButtons.jsx";
import TodoItem from "./components/TodoItem.jsx";
import TodoList from "./components/TodoList.jsx";
import ClearCompletedButton from "./components/ClearCompletedButton";
import DeleteConfirmBox from "./components/DeleteConfirmBox";
import SortDropdown from "./components/SortDropdown";
import { useState , useEffect } from "react";

function App() {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    return JSON.parse(savedTasks);
  }
  return [];
});

useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

const totalTasks = tasks.length;
  const activeTasks = tasks.filter(
    (task) => !task.completed
  ).length;
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

const [newTask, setNewTask] = useState("");
const [newDescription, setNewDescription] = useState("");
const [priority, setPriority] = useState("Low");
const [dueDate, setDueDate] = useState("");

const addTask = () => {
 if (newTask.trim() === "") {
    alert("Please enter a task title.");
    return;
  }

  if (newDescription.trim() === "") {
    alert("Please enter a description.");
    return;
  }

  if (dueDate === "") {
    alert("Please select a due date.");
    return;
  }
  if (editingTask) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === editingTask.id) {
        return {
          ...task,
          title: newTask,
          description: newDescription,
          priority,
          dueDate,
        };
      }
      return task;
    });
    setTasks(updatedTasks);
    setEditingTask(null);
  } else 
    {
  const task = {
    id: Date.now(),
    title: newTask,
    description: newDescription,
    priority: priority,
    dueDate: dueDate,
    completed: false,
  };
  setTasks([...tasks, task]);
}
  setNewTask("");
  setNewDescription("");
  setPriority("Low");
  setDueDate("");
};

const deleteTask = (id) => {
  const updatedTasks = tasks.filter((task) => task.id !== id);
  setTasks(updatedTasks);
};

const [taskToDelete, setTaskToDelete] = useState(null);

const clearCompleted = () => {
  const confirmDelete = window.confirm(
    "Are you sure you want to clear all completed tasks?"
  );
  if (!confirmDelete) return;
  const activeTasks = tasks.filter(
    task => !task.completed
  );
  setTasks(activeTasks);
};

const toggleComplete = (id) => {
  const updatedTasks = tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        completed: !task.completed,
      };
    }
    return task;
  });
  setTasks(updatedTasks);
};

const [editingTask, setEditingTask] = useState(null);
const editTask = (task) => {
  setEditingTask(task);
  setNewTask(task.title);
  setNewDescription(task.description);
  setPriority(task.priority);
  setDueDate(task.dueDate);
};

const [filter, setFilter] = useState("All");
let filteredTasks = tasks;
if (filter === "Active") {
    filteredTasks = tasks.filter(
        task  =>!task.completed
    );
}
if (filter === "Completed") {
    filteredTasks = tasks.filter(
        task => task.completed
    );
}

const [searchTerm, setSearchTerm] = useState("");
const [sortBy, setSortBy] = useState("Newest");
const searchedTasks = filteredTasks.filter((task) =>
  task.title.toLowerCase().includes(searchTerm.toLowerCase())
);
const sortedTasks = [...searchedTasks];
if (sortBy === "Newest") {
  sortedTasks.sort((a, b) => b.id - a.id);
}

if (sortBy === "Oldest") {
  sortedTasks.sort((a, b) => a.id - b.id);
}
if (sortBy === "Due Date") {
  sortedTasks.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)
  );
}
const priorityOrder = {
  High: 1, Medium: 2, Low: 3
};
if (sortBy === "Priority") {
  sortedTasks.sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );
}
if (sortBy === "A-Z") {
  sortedTasks.sort((a, b) =>
    a.title.localeCompare(b.title)
  );
}

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-500 via-cyan-300 to-pink-600 flex justify-center px-3 py-4 sm:px-6 sm:py-6">
  <div className="w-full max-w-2xl rounded-3xl bg-white/20 backdrop-blur-lg border border-white/90 shadow-2xl p-4 sm:p-6 md:p-8">
    < Header />
    <TodoForm
  newTask={newTask}
  setNewTask={setNewTask}
  newDescription={newDescription}
  setNewDescription={setNewDescription}
  priority={priority}
  setPriority={setPriority}
  dueDate={dueDate}
  setDueDate={setDueDate}
  addTask={addTask}
  editingTask={editingTask}
/>
 <SearchBar
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
<SortDropdown
  sortBy={sortBy}
  setSortBy={setSortBy}
/>
    <FilterButtons
    filter={filter}
    setFilter={setFilter}
    totalTasks={totalTasks}
    activeTasks={activeTasks}
    completedTasks={completedTasks}
/>

    <TodoList
    tasks={sortedTasks}
    setTaskToDelete={setTaskToDelete}
    toggleComplete={toggleComplete}
    editTask={editTask}
/> 
<ClearCompletedButton
   completedTasks={completedTasks}
   clearCompleted={clearCompleted}
/>
<DeleteConfirmBox
  taskToDelete={taskToDelete}
  setTaskToDelete={setTaskToDelete}
  deleteTask={deleteTask}
/>
    </div>
    </main>
  );
}
export default App;