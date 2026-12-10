import { useEffect, useMemo, useState } from "react";
import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Plus,
  Search,
  Trash2,
  Pencil,
  X,
  Check,
  Target,
  TrendingUp,
  Sparkles,
  Menu,
} from "lucide-react";

import "./App.css";

const initialTasks = [
  {
    id: 1,
    title: "Complete DSA practice",
    priority: "High",
    dueDate: "",
    category: "Study",
    completed: false,
  },
  {
    id: 2,
    title: "Complete college assignment",
    priority: "Medium",
    dueDate: "",
    category: "College",
    completed: false,
  },
  {
    id: 3,
    title: "Learn React basics",
    priority: "Low",
    dueDate: "",
    category: "Learning",
    completed: true,
  },
];

function App() {
  // Load saved tasks from browser storage
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("taskflow_tasks");
      return saved ? JSON.parse(saved) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [category, setCategory] = useState("Study");
  const [editingId, setEditingId] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  // Save tasks whenever they change
  useEffect(() => {
    localStorage.setItem("taskflow_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Dashboard statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  const progress = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  // Search and page filtering
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase());

      if (activePage === "Completed") {
        return matchesSearch && task.completed;
      }

      if (activePage === "Pending") {
        return matchesSearch && !task.completed;
      }

      if (activePage === "Calendar") {
        return matchesSearch && task.dueDate;
      }

      return matchesSearch;
    });
  }, [tasks, search, activePage]);

  // Add or update a task
  function handleSubmit(e) {
    e.preventDefault();

    if (!newTask.trim()) {
      alert("Please enter a task title.");
      return;
    }

    if (editingId !== null) {
      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === editingId
            ? {
                ...task,
                title: newTask.trim(),
                priority,
                dueDate,
                category,
              }
            : task
        )
      );

      setEditingId(null);
    } else {
      const task = {
        id: Date.now(),
        title: newTask.trim(),
        priority,
        dueDate,
        category,
        completed: false,
      };

      setTasks((previousTasks) => [...previousTasks, task]);
    }

    setNewTask("");
    setPriority("Medium");
    setDueDate("");
    setCategory("Study");
  }

  // Edit task
  function editTask(task) {
    setEditingId(task.id);
    setNewTask(task.title);
    setPriority(task.priority);
    setDueDate(task.dueDate || "");
    setCategory(task.category || "Study");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Delete task
  function deleteTask(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== id)
    );
  }

  // Complete or undo task
  function toggleTask(id) {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "My Tasks", icon: ListTodo },
    { name: "Pending", icon: Clock3 },
    { name: "Completed", icon: CheckCircle2 },
    { name: "Calendar", icon: CalendarDays },
  ];

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <Target size={24} />
          </div>
          <span>TaskFlow</span>
          <button
            className="mobile-close"
            onClick={() => setMobileMenu(false)}
          >
            <X size={20} />
          </button>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav className="navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActivePage(item.name);
                  setMobileMenu(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <Sparkles size={20} />
            <h4>Stay productive!</h4>
            <p>Small progress every day leads to big results.</p>
          </div>
          <p className="sidebar-version">TaskFlow v1.0</p>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
          >
            <Menu size={23} />
          </button>

          <div>
            <span className="breadcrumb">Workspace / </span>
            <strong>{activePage}</strong>
          </div>

          <div className="profile">
            <div className="profile-avatar">A</div>
            <div className="profile-info">
              <strong>My Workspace</strong>
              <span>Personal Account</span>
            </div>
          </div>
        </header>

        <div className="dashboard-content">

          {/* PAGE HEADING */}
          <section className="welcome-section">
            <div>
              <p className="welcome-date">
                <Sparkles size={15} /> YOUR PRODUCTIVITY SPACE
              </p>
              <h1>
                {activePage === "Dashboard"
                  ? "My Dashboard"
                  : activePage}
              </h1>
              <p className="subtitle">
                Plan your day, focus on your goals and get things done.
              </p>
            </div>
          </section>

          {/* STATISTICS */}
          <section className="stats-grid">

            <div className="stat-card">
              <div className="stat-top">
                <span>Total Tasks</span>
                <div className="stat-icon blue">
                  <ListTodo size={21} />
                </div>
              </div>
              <h2>{totalTasks}</h2>
              <p>All your tasks</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Completed</span>
                <div className="stat-icon green">
                  <CheckCircle2 size={21} />
                </div>
              </div>
              <h2>{completedTasks}</h2>
              <p>Tasks finished</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Pending</span>
                <div className="stat-icon orange">
                  <Clock3 size={21} />
                </div>
              </div>
              <h2>{pendingTasks}</h2>
              <p>Tasks remaining</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Productivity</span>
                <div className="stat-icon purple">
                  <TrendingUp size={21} />
                </div>
              </div>
              <h2>{progress}%</h2>
              <p>Completion progress</p>
            </div>

          </section>

          {/* PROGRESS */}
          <section className="progress-card">
            <div className="progress-heading">
              <div>
                <h3>Daily Progress</h3>
                <p>Track your task completion</p>
              </div>
              <strong>{progress}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="progress-footer">
              {completedTasks} out of {totalTasks} tasks completed
            </p>
          </section>

          {/* TASK SECTION */}
          <section className="task-panel">

            <div className="panel-heading">
              <div>
                <h2>
                  {editingId !== null ? "Edit Task" : "Manage Tasks"}
                </h2>
                <p>Create and organize your daily work</p>
              </div>
              <span className="task-count">
                {filteredTasks.length} Tasks
              </span>
            </div>

            {/* TASK FORM */}
            <form className="task-form" onSubmit={handleSubmit}>

              <div className="form-group full-width">
                <label>Task Title</label>
                <input
                  type="text"
                  placeholder="What do you need to accomplish?"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
              </div>

              <div className="form-group">
                <label>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Study">Study</option>
                  <option value="College">College</option>
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Learning">Learning</option>
                </select>
              </div>

              <div className="form-group">
                <label>Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="primary-button">
                  {editingId !== null ? (
                    <><Check size={18} /> Save Changes</>
                  ) : (
                    <><Plus size={18} /> Add Task</>
                  )}
                </button>

                {editingId !== null && (
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={() => {
                      setEditingId(null);
                      setNewTask("");
                      setPriority("Medium");
                      setDueDate("");
                      setCategory("Study");
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>

            </form>

            {/* SEARCH */}
            <div className="search-box">
              <Search size={19} />
              <input
                type="text"
                placeholder="Search your tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={17} />
                </button>
              )}
            </div>

            {/* TASK LIST */}
            <div className="task-list">

              {filteredTasks.length === 0 ? (
                <div className="empty-state">
                  <ListTodo size={40} />
                  <h3>No tasks found</h3>
                  <p>Add a new task or change your search.</p>
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <article
                    className={`task-item ${
                      task.completed ? "completed-task" : ""
                    }`}
                    key={task.id}
                  >

                    <button
                      className={`complete-button ${
                        task.completed ? "is-complete" : ""
                      }`}
                      onClick={() => toggleTask(task.id)}
                      title="Toggle completion"
                    >
                      {task.completed && <Check size={15} />}
                    </button>

                    <div className="task-details">
                      <h3>{task.title}</h3>

                      <div className="task-meta">
                        <span className={`priority ${task.priority.toLowerCase()}`}>
                          {task.priority}
                        </span>

                        <span className="category-tag">
                          {task.category}
                        </span>

                        {task.dueDate && (
                          <span className="date-tag">
                            <CalendarDays size={13} />
                            {task.dueDate}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="task-actions">
                      <button
                        onClick={() => editTask(task)}
                        title="Edit task"
                      >
                        <Pencil size={17} />
                      </button>

                      <button
                        onClick={() => deleteTask(task.id)}
                        title="Delete task"
                        className="delete-action"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                  </article>
                ))
              )}

            </div>

          </section>

          <footer className="app-footer">
            <span>TaskFlow © 2026</span>
            <span>Built with React & JavaScript</span>
          </footer>

        </div>
      </main>

    </div>
  );
}

export default App;