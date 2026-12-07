import { useEffect, useState } from "react";

const initialForm = {
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    due_date: "",
};

function TaskForm({ onSubmit, editingTask, onCancel }) {
    const [form, setForm] = useState(initialForm);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (editingTask) {
            setForm({
                title: editingTask.title,
                description: editingTask.description || "",
                status: editingTask.status,
                priority: editingTask.priority,
                due_date: editingTask.due_date
                    ? editingTask.due_date.substring(0, 10)
                    : "",
            });
        } else {
            setForm(initialForm);
        }
    }, [editingTask]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setSaving(true);
            await onSubmit(form);
            setForm(initialForm);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to save task");
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="panel">
            <h3>{editingTask ? "Edit Task" : "Create Task"}</h3>

            {error && <p className="error">{error}</p>}

            <form onSubmit={handleSubmit}>
                <label>Task Title</label>
                <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    maxLength={255}
                    required
                />

                <label>Description</label>
                <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    maxLength={5000}
                />

                <label>Status</label>
                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="todo">Todo</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                </select>

                <label>Priority</label>
                <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>

                <label>Due Date</label>
                <input
                    type="date"
                    name="due_date"
                    value={form.due_date}
                    onChange={handleChange}
                />

                <button disabled={saving}>
                    {saving
                        ? "Saving..."
                        : editingTask
                          ? "Update Task"
                          : "Create Task"}
                </button>

                {editingTask && (
                    <button type="button" onClick={onCancel}>
                        Cancel
                    </button>
                )}
            </form>
        </section>
    );
}

export default TaskForm;
