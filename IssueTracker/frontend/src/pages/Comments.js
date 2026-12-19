import React, { useEffect, useState } from "react";
import { apiRequest } from "../api";

function Comments({ issueId }) {
    const [comments, setComments] = useState([]);
    const [message, setMessage] = useState("");

    const loadComments = async () => {
        try {
            const data = await apiRequest(
                `/issues/${issueId}/comments`
            );

            setComments(data);
        } catch (error) {
            alert(error.message);
        }
    };

    useEffect(() => {
        loadComments();
    }, [issueId]);

    const addComment = async (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        try {
            await apiRequest(`/issues/${issueId}/comments`, {
                method: "POST",
                body: JSON.stringify({ message })
            });

            setMessage("");
            loadComments();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="comments-section">

            <h3>Discussion</h3>

            {comments.map(comment => (
                <div className="comment" key={comment._id}>
                    <strong>{comment.user?.name}</strong>
                    <p>{comment.message}</p>
                </div>
            ))}

            <form onSubmit={addComment}>
                <textarea
                    placeholder="Write a comment..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    required
                />

                <button type="submit">Post Comment</button>
            </form>

        </div>
    );
}

export default Comments;