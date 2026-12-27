
import { useEffect, useState } from "react";
import CreatePost from "./Createpost";
import "../Feed.css";

function Feed() {
    const [posts, setPosts] = useState([]);
    const [commentTexts, setCommentTexts] = useState({});

    const fetchPosts = async () => {
        try {
            const response = await fetch("http://localhost:5000/posts");
            const data = await response.json();

            if (response.ok) {
                setPosts(data.posts);
            }
        } catch (error) {
            console.log("Error fetching posts:", error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleLike = async (postId) => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/posts/${postId}/like`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (response.ok) {
                fetchPosts();
            } else {
                alert(data.message);
            }
        } catch (error) {
            alert("Like failed");
        }
    };

    const handleComment = async (postId) => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `http://localhost:5000/posts/${postId}/comment`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        text: commentTexts[postId]
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setCommentTexts({
                    ...commentTexts,
                    [postId]: ""
                });
                fetchPosts();
            } else {
                alert(data.message);
            }
        } catch (error) {
            alert("Comment failed");
        }
    };

    return (
        <div className="feed-page">
           <div className="feed-navbar">
    <div className="feed-header">
        <h1>Social Feed</h1>

        <button
            className="logout-btn"
            onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                window.location.reload();
            }}
        >
            Logout
        </button>
    </div>
</div>

            <div className="feed-content">
                <CreatePost onPostCreated={fetchPosts} />
                  <h2 style={{ color: "#ffffff" }}>
    Recent Posts
</h2>

                {posts.map((post) => (
                    <div className="post-card" key={post._id}>
                       <div className="post-user">
    <div className="avatar" aria-hidden="true">
        <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#4f46e5"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </svg>
    </div>

    <div className="post-user-info">
        <h3>{post.user?.name}</h3>
        <span className="post-time">
            {new Date(post.createdAt).toLocaleString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit"
            })}
        </span>
    </div>
</div>
    

                        <p>{post.content}</p>

                        <div className="post-action-row">
                            <button
                                className="action-count-btn"
                                onClick={() => handleLike(post._id)}
                            >
                                {post.likes?.some(
                                    (user) =>
                                        user._id === JSON.parse(localStorage.getItem("user"))?.id
                                ) ? "❤️" : "♡"} {post.likes?.length || 0}
                            </button>

                            <button
                                className="action-count-btn"
                                onClick={() =>
                                    document.getElementById(`comment-${post._id}`)?.focus()
                                }
                            >
                                💬 {post.comments?.length || 0}
                            </button>
                        </div>

                        <div className="likers">
                            {post.likes?.map((user) => (
                                <span key={user._id}>
                                    {user.name}{" "}
                                </span>
                            ))}
                        </div>

                        <input
                            id={`comment-${post._id}`}
                            className="comment-input"
                            type="text"
                            placeholder="Write a comment..."
                            value={commentTexts[post._id] || ""}
                            onChange={(e) =>
                                setCommentTexts({
                                    ...commentTexts,
                                    [post._id]: e.target.value
                                })
                            }
                        />

                        <button
                            className="comment-btn"
                            onClick={() => handleComment(post._id)}
                        >
                            Comment
                        </button>

                        {post.comments?.map((comment) => (
                            <div className="comment-item" key={comment._id}>
                                <strong>{comment.user?.name}</strong>
                                <p>{comment.text}</p>
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Feed;
