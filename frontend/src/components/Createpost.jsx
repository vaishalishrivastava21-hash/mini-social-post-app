
import { useState } from "react";

function CreatePost({ onPostCreated }) {
    const [content, setContent] = useState("");

    const handlePost = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await fetch("http://localhost:5000/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({ content })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Post created successfully");
                setContent("");
                onPostCreated();
            } else {
                alert(data.message);
            }

        } catch (error) {
            alert("Post creation failed");
        }
    };

    return (
        <div className="create-post-container">
            <form onSubmit={handlePost}>
                <h2>Create Post</h2>

                <textarea
                    placeholder="What's on your mind?"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                />

                <button type="submit">Post</button>
            </form>
        </div>
    );
}

export default CreatePost;
