import React, { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Issues({ user }) {
    const [issues, setIssues] = useState([]);
    const [users, setUsers] = useState([]);

    const [form, setForm] = useState({
        title: "",
        description: "",
        priority: "Medium"
    });

    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");

    const loadIssues = async () => {
        try {
            const data = await apiRequest("/issues");
            setIssues(data);
        } catch (error) {
            setError(error.message);
        }
    };

    useEffect(() => {
        loadIssues();

        if (user.role === "admin") {
            apiRequest("/issues/users/list")
                .then(setUsers)
                .catch(error => setError(error.message));
        }
    }, [user.role]);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const saveIssue = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const url = editingId
                ? `/issues/${editingId}`
                : "/issues";

            await apiRequest(url, {
                method: editingId ? "PUT" : "POST",
                body: JSON.stringify(form)
            });

            setForm({
                title: "",
                description: "",
                priority: "Medium"
            });

            setEditingId(null);
            loadIssues();

        } catch (error) {
            setError(error.message);
        }
    };

    const editIssue = (issue) => {
        setEditingId(issue._id);

        setForm({
            title: issue.title,
            description: issue.description,
            priority: issue.priority
        });
    };

    const deleteIssue = async (id) => {
        if (!window.confirm("Are you sure you want to delete this issue?")) {
            return;
        }

        try {
            await apiRequest(`/issues/${id}`, {
                method: "DELETE"
            });

            loadIssues();

        } catch (error) {
            setError(error.message);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await apiRequest(`/issues/${id}`, {
                method: "PUT",
                body: JSON.stringify({ status })
            });

            loadIssues();

        } catch (error) {
            setError(error.message);
        }
    };

    const assignUser = async (id, assignedTo) => {
        try {
            await apiRequest(`/issues/${id}`, {
                method: "PUT",
                body: JSON.stringify({ assignedTo })
            });

            loadIssues();

        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="issues-page">

            <h1>Issue Management</h1>
            <p>Create and manage reported issues.</p>

            <form className="issue-form" onSubmit={saveIssue}>

                <h2>{editingId ? "Edit Issue" : "Create New Issue"}</h2>

                <input
                    name="title"
                    placeholder="Issue title"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <textarea
                    name="description"
                    placeholder="Describe the issue..."
                    value={form.description}
                    onChange={handleChange}
                    required
                />

                <select
                    name="priority"
                    value={form.priority}
                    onChange={handleChange}
                >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <button type="submit">
                    {editingId ? "Update Issue" : "Add Issue"}
                </button>

                {editingId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditingId(null);
                            setForm({
                                title: "",
                                description: "",
                                priority: "Medium"
                            });
                        }}
                    >
                        Cancel
                    </button>
                )}

            </form>

            {error && <p className="error">{error}</p>}

            <h2>All Issues</h2>

            <div className="issue-list">

                {issues.map(issue => (
                    <div className="issue-card" key={issue._id}>

                        <h3>{issue.title}</h3>
                        <p>{issue.description}</p>

                        <p>
                            Priority: <strong>{issue.priority}</strong>
                        </p>

                        <p>
                            Created by: {issue.createdBy?.name || "Unknown"}
                        </p>

                        <p>
                            Assigned to: {issue.assignedTo?.name || "Unassigned"}
                        </p>

                        <label>Status: </label>

                        <select
                            value={issue.status}
                            disabled={
                                user.role !== "admin" &&
                                issue.assignedTo?._id !== user.id
                            }
                            onChange={(e) =>
                                updateStatus(issue._id, e.target.value)
                            }
                        >
                            <option>Open</option>
                            <option>In Progress</option>
                            <option>Closed</option>
                        </select>

                        <div className="issue-actions">

                            <button onClick={() => editIssue(issue)}>
                                Edit
                            </button>

                            {user.role === "admin" && (
                                <>
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteIssue(issue._id)}
                                    >
                                        Delete
                                    </button>

                                    <select
                                        value={issue.assignedTo?._id || ""}
                                        onChange={e =>
                                            assignUser(issue._id, e.target.value)
                                        }
                                    >
                                        <option value="">Unassigned</option>

                                        {users.map(item => (
                                            <option
                                                key={item._id}
                                                value={item._id}
                                            >
                                                {item.name}
                                            </option>
                                        ))}
                                    </select>
                                </>
                            )}

                        </div>

                    </div>
                ))}

                {issues.length === 0 && (
                    <p>No issues have been created yet.</p>
                )}

            </div>

        </div>
    );
}

export default Issues;