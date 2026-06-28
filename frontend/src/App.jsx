import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import TaskForm from "./components/TaskForm";
import TaskCard from "./components/TaskCard";
import FilterBar from "./components/FilterBar";

const API = "https://task-tracker-g5zo.onrender.com/api/tasks";
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);
  const [toast, setToast] = useState("");
  const [filters, setFilters] = useState({ status: "all", priority: "all", sort: "newest" });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.status !== "all") params.status = filters.status;
      if (filters.priority !== "all") params.priority = filters.priority;
      if (filters.sort) params.sort = filters.sort;
      const res = await axios.get(API, { params });
      setTasks(res.data.data);
      setError("");
    } catch {
      setError("Failed to load tasks. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleSubmit = async (formData) => {
    try {
      if (editTask) {
        await axios.put(`${API}/${editTask._id}`, formData);
        showToast("✅ Task updated!");
      } else {
        await axios.post(API, formData);
        showToast("✨ Task created!");
      }
      setShowForm(false);
      setEditTask(null);
      fetchTasks();
    } catch (err) {
      showToast("❌ " + (err.response?.data?.message || "Something went wrong"));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await axios.delete(`${API}/${id}`);
      showToast("🗑️ Task deleted");
      fetchTasks();
    } catch {
      showToast("❌ Failed to delete");
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`${API}/${id}`, { status: newStatus });
      showToast("✅ Status updated!");
      fetchTasks();
    } catch {
      showToast("❌ Failed to update status");
    }
  };

  const handleEdit = (task) => {
    setEditTask(task);
    setShowForm(true);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const counts = {
    total: tasks.length,
    inProgress: tasks.filter((t) => t.status === "in-progress").length,
    completed: tasks.filter((t) => t.status === "completed").length,
  };

  return (
    <div style={styles.app}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>⚡</span>
            <span style={styles.logoText}>TaskFlow</span>
          </div>
          <button
            onClick={() => { setEditTask(null); setShowForm(true); }}
            style={styles.addBtn}
          >
            + New Task
          </button>
        </div>
      </header>

      {/* Main */}
      <main style={styles.main}>
        <FilterBar filters={filters} onChange={handleFilterChange} counts={counts} />

        {/* States */}
        {loading && (
          <div style={styles.center}>
            <div style={styles.spinner} />
            <p style={{ color: "var(--text-muted)", marginTop: "12px" }}>Loading tasks...</p>
          </div>
        )}

        {error && !loading && (
          <div style={styles.errorBox}>{error}</div>
        )}

        {!loading && !error && tasks.length === 0 && (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>📋</div>
            <h3 style={styles.emptyTitle}>No tasks yet</h3>
            <p style={styles.emptyText}>Click "+ New Task" to get started</p>
          </div>
        )}

        {/* Task Grid */}
        {!loading && !error && tasks.length > 0 && (
          <div style={styles.grid}>
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal Form */}
      {showForm && (
        <TaskForm
          onSubmit={handleSubmit}
          editTask={editTask}
          onCancel={() => { setShowForm(false); setEditTask(null); }}
        />
      )}

      {/* Toast */}
      {toast && <div style={styles.toast}>{toast}</div>}
    </div>
  );
}

const styles = {
  app: { minHeight: "100vh", background: "var(--bg-primary)" },
  header: {
    borderBottom: "1px solid var(--border)",
    background: "var(--bg-secondary)",
    position: "sticky", top: 0, zIndex: 100,
    backdropFilter: "blur(10px)",
  },
  headerInner: {
    maxWidth: "1100px", margin: "0 auto",
    padding: "16px 24px",
    display: "flex", justifyContent: "space-between", alignItems: "center",
  },
  logo: { display: "flex", alignItems: "center", gap: "10px" },
  logoIcon: { fontSize: "1.4rem" },
  logoText: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "1.4rem", fontWeight: 700,
    background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
  },
  addBtn: {
    background: "linear-gradient(135deg, #f59e0b, #fbbf24)",
    border: "none", color: "#000",
    padding: "10px 20px", borderRadius: "8px",
    fontSize: "0.9rem", fontWeight: 700,
    boxShadow: "0 0 20px #f59e0b40",
  },
  main: { maxWidth: "1100px", margin: "0 auto", padding: "28px 24px" },
  center: { display: "flex", flexDirection: "column", alignItems: "center", padding: "60px 0" },
  spinner: {
    width: "36px", height: "36px",
    border: "3px solid var(--border)",
    borderTop: "3px solid var(--accent-purple)",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  errorBox: {
    background: "var(--danger-dim)", border: "1px solid var(--danger)",
    borderRadius: "10px", padding: "16px 20px",
    color: "var(--danger)", textAlign: "center",
  },
  empty: {
    textAlign: "center", padding: "80px 20px",
    display: "flex", flexDirection: "column", alignItems: "center", gap: "12px",
  },
  emptyIcon: { fontSize: "3rem" },
  emptyTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "1.3rem", color: "var(--text-secondary)",
  },
  emptyText: { color: "var(--text-muted)", fontSize: "0.9rem" },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "16px",
  },
  toast: {
    position: "fixed", bottom: "24px", right: "24px",
    background: "var(--bg-card)",
    border: "1px solid var(--accent-purple)",
    borderRadius: "10px", padding: "12px 20px",
    color: "var(--text-primary)", fontSize: "0.9rem",
    boxShadow: "0 0 20px var(--border-glow)",
    zIndex: 9999, animation: "fadeIn 0.3s ease",
  },
};