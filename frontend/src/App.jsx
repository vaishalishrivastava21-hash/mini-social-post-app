
import { useState } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Feed from "./components/Feed";
import "./App.css";

function App() {
    const [page, setPage] = useState(
        localStorage.getItem("token") ? "feed" : "auth"
    );

    const [authTab, setAuthTab] = useState("signup");

    return (
        <div>
            {page === "auth" && (
                <div className="auth-page">
                    <div className="auth-card">
                        <h1>Welcome</h1>
                        <p className="auth-subtitle">
                            Connect and share your thoughts.
                        </p>

                        <div className="auth-tabs">
                            <button
                                className={authTab === "signup" ? "active" : ""}
                                onClick={() => setAuthTab("signup")}
                            >
                                Sign Up
                            </button>

                            <button
                                className={authTab === "login" ? "active" : ""}
                                onClick={() => setAuthTab("login")}
                            >
                                Login
                            </button>
                        </div>

                        {authTab === "signup" && <Signup />}

                        {authTab === "login" && (
                            <Login onLogin={() => setPage("feed")} />
                        )}
                    </div>
                </div>
            )}

            {page === "feed" && <Feed />}
        </div>
    );
}

export default App;
