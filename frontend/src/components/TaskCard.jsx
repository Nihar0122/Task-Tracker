export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  const priorityConfig = {
    high:   { color: "#ef4444", bg: "#ef444415", label: "High" },
    medium: { color: "#f59e0b", bg: "#f59e0b15", label: "Medium" },
    low:    { color: "#10b981", bg: "#10b98115", label: "Low" },
  };

  const statusConfig = {
    "todo":        { color: "#94a3b8", label: "To Do",       next: "in-progress" },
    "in-progress": { color: "#06b6d4", label: "In Progress", next: "completed" },
    "completed":   { color: "#10b981", label: "Completed",   next: "todo" },
  };

  const p = priorityConfig[task.priority] || priorityConfig.medium;
  const s = statusConfig[task.status] || statusConfig.todo;

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div style={styles.card}>
      {/* Top row — priority badge + actions */}
      <div style={styles.topRow}>
        <span style={{ ...styles.priorityBadge, color: p.color, background: p.bg }}>
          {p.label}
        </span>
        <div style={styles.actions}>
          <button onClick={() => onEdit(task)} style={styles.editBtn} title="Edit">✏️</button>
          <button onClick={() => onDelete(task._id)} style={styles.deleteBtn} title="Delete">🗑️</button>
        </div>
      </div>

      {/* Title */}
      <h3 style={{
        ...styles.title,
        textDecoration: task.status === "completed" ? "line-through" : "none",
        color: task.status === "completed" ? "var(--text-muted)" : "var(--text-primary)",
      }}>
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p style={styles.description}>{task.description}</p>
      )}

      {/* Bottom row — status + date */}
      <div style={styles.bottomRow}>
        <button
          onClick={() => onStatusChange(task._id, s.next)}
          style={{ ...styles.statusBadge, color: s.color, borderColor: s.color + "40" }}
          title="Click to change status"
        >
          {s.label} →
        </button>
        <span style={styles.date}>{formatDate(task.createdAt)}</span>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "12px",
    padding: "18px",
    display: "flex", flexDirection: "column", gap: "10px",
    transition: "border-color 0.2s, transform 0.2s, box-shadow 0.2s",
    cursor: "default",
  },
  topRow: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  priorityBadge: {
    fontSize: "0.72rem", fontWeight: 600,
    padding: "3px 10px", borderRadius: "20px",
    textTransform: "uppercase", letterSpacing: "0.05em",
  },
  actions: { display: "flex", gap: "6px" },
  editBtn: {
    background: "var(--accent-purple-dim)", border: "none",
    borderRadius: "6px", padding: "4px 8px", fontSize: "0.85rem",
  },
  deleteBtn: {
    background: "var(--danger-dim)", border: "none",
    borderRadius: "6px", padding: "4px 8px", fontSize: "0.85rem",
  },
  title: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "1rem", fontWeight: 600, lineHeight: 1.4,
  },
  description: {
    fontSize: "0.875rem", color: "var(--text-secondary)",
    lineHeight: 1.5,
    display: "-webkit-box", WebkitLineClamp: 2,
    WebkitBoxOrient: "vertical", overflow: "hidden",
  },
  bottomRow: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", marginTop: "4px",
  },
  statusBadge: {
    background: "transparent",
    border: "1px solid",
    borderRadius: "20px", padding: "3px 12px",
    fontSize: "0.75rem", fontWeight: 500,
  },
  date: { fontSize: "0.75rem", color: "var(--text-muted)" },
};