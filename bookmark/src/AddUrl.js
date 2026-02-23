import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./AddUrl.css";

function AddUrl() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [loggedUser, setLoggedUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("loggedUser"));
    if (!user) {
      navigate("/login");
    } else {
      setLoggedUser(user);
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  const addBookmark = () => {
    if (!title || !url) {
      alert("Title and URL required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(u => u.email === loggedUser.email);
    if (userIndex === -1) return;

    if (!users[userIndex].bookmarks) users[userIndex].bookmarks = [];

    users[userIndex].bookmarks.push({
      id: Date.now(),
      title,
      url,
      createdAt: new Date().toLocaleString(),
    });

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedUser", JSON.stringify(users[userIndex]));

    navigate("/home");
  };

  return (
    <div className="addbookmark-page">
      <nav className="navbar">
        <div className="navbar-logo">My Bookmarks</div>
        {loggedUser && (
          <button className="logout-btn" onClick={logout}>
            Logout
          </button>
        )}
      </nav>

      <div className="addbookmark-container">
        <div className="addbookmark-card">
          <h2>Add Bookmark</h2>

          <input
            placeholder="Bookmark Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
          />

          <input
            placeholder="Website URL"
            value={url}
            onChange={e => setUrl(e.target.value)}
          />

          <button onClick={addBookmark}>Save Bookmark</button>

          <p className="link-text">
            View bookmarks? <Link to="/home">Go to Home</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AddUrl;
