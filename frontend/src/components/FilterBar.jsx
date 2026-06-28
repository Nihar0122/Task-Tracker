export default function FilterBar({ filters, onChange, counts }) {
  const statusOptions = [
    { value: "all", label: "All Tasks" },
    { value: "todo", label: "To Do" },
    { value: "in-progress", label: "In Progress" },
    { value: "completed", label: "Completed" },
  ];

  const priorityOptions = [
    { value: "all", label: "All Priorities" },
    { value: "high", label: "🔴 High" },
    { value: "medium", label: "🟡 Medium" },
    { value: "low", label: "🟢 Low" },
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "title", label: "By Title" },
  ];

  return (
    <div style={styles.wrapper}>
      <div style={styles.counts}>
        <span style={styles.countItem}>
          <span style={{ color: "var(--accent-purple)" }}>{counts.total}</span> Total
        </span>
        <span style={styles.dot}>·</span>
        <span style={styles.countItem}>
          <span style={{ color: "#06b6d4" }}>{counts.inProgress}</span> Active
        </span>
        <span style={styles.dot}>·</span>
        <span style={styles.countItem}>
          <span style={{ color: "#10b981" }}>{counts.completed}</span> Done
        </span>
      </div>

      <div style={styles.filters}>
        <select
          value={filters.status}
          onChange={(e) => onChange("status", e.target.value)}
          style={styles.select}
        >
          {statusOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          value={filters.priority}
          onChange={(e) => onChange("priority", e.target.value)}
          style={styles.select}
        >
          {priorityOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <select
          value={filters.sort}
          onChange={(e) => onChange("sort", e.target.value)}
          style={styles.select}
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex", justifyContent: "space-between",
    alignItems: "center", flexWrap: "wrap", gap: "16px",
    padding: "16px 20px",
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "12px", marginBottom: "20px",
  },
  counts: { display: "flex", alignItems: "center", gap: "8px" },
  countItem: { fontSize: "0.875rem", color: "var(--text-secondary)", fontWeight: 500 },
  dot: { color: "var(--text-muted)" },
  filters: { display: "flex", gap: "10px", flexWrap: "wrap" },
  select: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "8px", padding: "7px 12px",
    color: "var(--text-primary)", fontSize: "0.85rem",
    outline: "none",
  },
};