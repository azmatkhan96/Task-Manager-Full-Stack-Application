import { useEffect, useState, useRef } from "react";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask,
} from "../services/taskService";

import { useAuth } from "../context/AuthContext";

function Dashboard() {
    const { user, logout } = useAuth();

    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const [status, setStatus] = useState("");

    const [form, setForm] = useState({
        title: "",
        description: "",
        status: "todo",
        priority: "medium",
        due_date: "",
    });

    const [editId, setEditId] = useState(null);
    const isSaving = useRef(false);
    const isDeleting = useRef(new Set());
    const isFetching = useRef(false);

    const fetchTasks = async () => {
        if (isFetching.current) return;

        isFetching.current = true;

        try {
            setLoading(true);
            setError("");

            const response = await getTasks({
                status: status || undefined,
                per_page: 10,
            });

            setTasks(response.data.data.data);
        } catch (err) {
            setError(err.response?.data?.message || "Unable to load tasks");
        } finally {
            setLoading(false);
            isFetching.current = false;
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [status]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isSaving.current) return;

        isSaving.current = true;

        try {
            setError("");

            if (editId) {
                await updateTask(editId, form);
            } else {
                await createTask(form);
            }

            setForm({
                title: "",
                description: "",
                status: "todo",
                priority: "medium",
                due_date: "",
            });

            setEditId(null);

            await fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to save task");
        } finally {
            isSaving.current = false;
        }
    };

    const handleEdit = (task) => {
        setEditId(task.id);

        setForm({
            title: task.title,
            description: task.description || "",
            status: task.status,
            priority: task.priority,
            due_date: task.due_date ? task.due_date.substring(0, 10) : "",
        });
    };

    const handleDelete = async (id) => {
        if (isDeleting.current.has(id)) return;

        if (!window.confirm("Delete this task?")) return;

        isDeleting.current.add(id);

        try {
            setError("");

            await deleteTask(id);

            await fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || "Unable to delete task");
        } finally {
            isDeleting.current.delete(id);
        }
    };

    return (
        <div className="dashboard">
            <header>
                <div>
                    <h2>Task Manager</h2>
                    <p>Welcome, {user?.name}</p>
                </div>

                <button onClick={logout}>Logout</button>
            </header>

            <section className="task-form">
                <h3>{editId ? "Edit Task" : "Create New Task"}</h3>

                <form onSubmit={handleSubmit}>
                    <input
                        name="title"
                        placeholder="Task title"
                        value={form.title}
                        onChange={handleChange}
                        maxLength={255}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={form.description}
                        onChange={handleChange}
                    />

                    <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                    >
                        <option value="todo">Todo</option>
                        <option value="in-progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>

                    <select
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>

                    <input
                        type="date"
                        name="due_date"
                        value={form.due_date}
                        onChange={handleChange}
                    />

                    <button
                        type="submit"
                        disabled={loading || isSaving.current}
                    >
                        {isSaving.current
                            ? "Saving..."
                            : editId
                              ? "Update Task"
                              : "Add Task"}
                    </button>
                </form>
            </section>

            <section className="task-list">
                <h3>All Tasks</h3>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="">All Status</option>
                    <option value="todo">Todo</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                </select>

                {error && <p className="error">{error}</p>}

                {loading ? (
                    <p>Loading tasks...</p>
                ) : tasks.length === 0 ? (
                    <p>No tasks found</p>
                ) : (
                    tasks.map((task) => (
                        <div className="task-card" key={task.id}>
                            <h3>{task.title}</h3>

                            <p>{task.description}</p>

                            <p>Status: {task.status}</p>

                            <p>Priority: {task.priority}</p>

                            <p>Due: {task.due_date || "Not set"}</p>

                            {user?.role?.name === "admin" && (
                                <p>Owner: {task.user?.name}</p>
                            )}

                            <button onClick={() => handleEdit(task)}>
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(task.id)}
                                disabled={isDeleting.current.has(task.id)}
                            >
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </section>
        </div>
    );
}

export default Dashboard;
