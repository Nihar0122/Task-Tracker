import { useState, useEffect } from "react";

const initialState = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
};

export default function TaskForm({ onSubmit, editTask, onCancel }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  // If editing, pre-fill the form
  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title || "",
        description: editTask.description || "",
        status: editTask.status || "todo",
        priority: editTask.priority || "medium",
      });
    } else {
      setForm(initialState);
    }
  }, [editTask]);

  const validate = () => {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Title is required";
    else if (form.title.length > 100) newErrors.title = "Max 100 characters";
    if (form.description.length > 500) newErrors.description = "Max 500 characters";
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(form);
    setForm(initialState);
    setErrors({});
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.modalHeader}>
          <h2 style={styles.modalTitle}>
            {editTask ? "✏️ Edit Task" : "✨ New Task"}
          </h2>
          <button onClick={onCancel} style={styles.closeBtn}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Title */}
          <div style={styles.field}>
            <label style={styles.label}>Title *</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="What needs to be done?"
              style={{
                ...styles.input,
                ...(errors.title ? styles.inputError : {}),
              }}
            />
            {errors.title && <span style={styles.error}>{errors.title}</span>}
          </div>

          {/* Description */}
          <div style={styles.field}>
            <label style={styles.label}>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Add some details... (optional)"
              rows={3}
              style={{
                ...styles.input,
                resize: "vertical",
                ...(errors.description ? styles.inputError : {}),
              }}
            />
            {errors.description && <span style={styles.error}>{errors.description}</span>}
          </div>

          {/* Status + Priority */}
          <div style={styles.row}>
            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Status</label>
              <select name="status" value={form.status} onChange={handleChange} style={styles.select}>
                <option value="todo">📋 To Do</option>
                <option value="in-progress">⚡ In Progress</option>
                <option value="completed">✅ Completed</option>
              </select>
            </div>

            <div style={{ ...styles.field, flex: 1 }}>
              <label style={styles.label}>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange} style={styles.select}>
                <option value="low">🟢 Low</option>
                <option value="medium">🟡 Medium</option>
                <option value="high">🔴 High</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div style={styles.btnRow}>
            <button type="button" onClick={onCancel} style={styles.cancelBtn}>
              Cancel
            </button>
            <button type="submit" style={styles.submitBtn}>
              {editTask ? "Update Task" : "Add Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed", inset: 0,
    background: "rgba(0,0,0,0.7)",
    backdropFilter: "blur(4px)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 1000, padding: "16px",
  },
  modal: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "16px",
    padding: "28px",
    width: "100%", maxWidth: "520px",
    boxShadow: "0 0 40px var(--border-glow)",
  },
  modalHeader: {
    display: "flex", justifyContent: "space-between", alignItems: "center",
    marginBottom: "24px",
  },
  modalTitle: {
    fontFamily: "'Space Grotesk', sans-serif",
    fontSize: "1.3rem", fontWeight: 600,
    color: "var(--text-primary)",
  },
  closeBtn: {
    background: "none", border: "none",
    color: "var(--text-muted)", fontSize: "1.2rem",
    padding: "4px 8px", borderRadius: "6px",
    transition: "color 0.2s",
  },
  form: { display: "flex", flexDirection: "column", gap: "18px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "0.8rem", fontWeight: 500, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em" },
  input: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "8px", padding: "10px 14px",
    color: "var(--text-primary)", fontSize: "0.95rem",
    outline: "none", transition: "border-color 0.2s",
    width: "100%",
  },
  inputError: { borderColor: "var(--danger)" },
  error: { fontSize: "0.78rem", color: "var(--danger)" },
  select: {
    background: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "8px", padding: "10px 14px",
    color: "var(--text-primary)", fontSize: "0.95rem",
    outline: "none", width: "100%",
  },
  row: { display: "flex", gap: "14px" },
  btnRow: { display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" },
  cancelBtn: {
    background: "transparent",
    border: "1px solid var(--border)",
    color: "var(--text-secondary)",
    padding: "10px 20px", borderRadius: "8px",
    fontSize: "0.9rem", fontWeight: 500,
  },
  submitBtn: {
    background: "linear-gradient(135deg, var(--accent-purple), var(--accent-cyan))",
    border: "none", color: "#fff",
    padding: "10px 24px", borderRadius: "8px",
    fontSize: "0.9rem", fontWeight: 600,
    boxShadow: "0 0 20px var(--border-glow)",
  },
};