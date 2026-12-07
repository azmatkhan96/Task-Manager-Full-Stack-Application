function TaskList({
    tasks,
    loading,
    onEdit,
    onDelete,
    onStatusChange,
    isAdmin,
}) {
    if (loading) {
        return <p>Loading tasks...</p>;
    }

    if (!tasks.length) {
        return <p>No tasks found.</p>;
    }

    return (
        <div className="task-grid">
            {tasks.map((task) => (
                <div className="task-card" key={task.id}>
                    <h3>{task.title}</h3>

                    <p>{task.description}</p>

                    <p>
                        Priority:
                        <strong> {task.priority}</strong>
                    </p>

                    {isAdmin && <p>Owner: {task.user?.name}</p>}

                    <p>Due: {task.due_date || "Not set"}</p>

                    <select
                        value={task.status}
                        onChange={(e) =>
                            onStatusChange(task.id, e.target.value)
                        }
                    >
                        <option value="todo">Todo</option>
                        <option value="in-progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>

                    <div className="task-actions">
                        <button onClick={() => onEdit(task)}>Edit</button>

                        <button
                            className="danger"
                            onClick={() => onDelete(task.id)}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TaskList;
