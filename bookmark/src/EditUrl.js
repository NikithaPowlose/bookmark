import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./EditUrl.css";

function EditUrl() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (!loggedUser) {
      navigate("/login");
      return;
    }

    const userIndex = users.findIndex(u => u.email === loggedUser.email);
    if (userIndex === -1) {
      navigate("/login");
      return;
    }

    const bookmarkToEdit = users[userIndex].bookmarks.find(
      b => b.id === Number(id)
    );

    if (!bookmarkToEdit) {
      alert("Bookmark not found");
      navigate("/home");
      return;
    }

    setUser(users[userIndex]);
    setTitle(bookmarkToEdit.title);
    setUrl(bookmarkToEdit.url);
  }, [id, navigate]);

  const updateBookmark = () => {
    if (!title.trim() || !url.trim()) {
      alert("Title and URL required");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(u => u.email === user.email);
    const bookmarkIndex = users[userIndex].bookmarks.findIndex(
      b => b.id === Number(id)
    );

    users[userIndex].bookmarks[bookmarkIndex].title = title.trim();
    users[userIndex].bookmarks[bookmarkIndex].url = url.trim();

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedUser", JSON.stringify(users[userIndex]));

    alert("Bookmark updated successfully!");
    navigate("/home");
  };

  const logout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="editbookmark-page">
      <nav className="navbar">
        <div className="navbar-logo">My Bookmarks</div>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </nav>

      <div className="editbookmark-container">
        <div className="editbookmark-card">
          <h2>Edit Bookmark</h2>

          <label>Title</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Bookmark title"
          />

          <label>Website URL</label>
          <input
            type="text"
            value={url}
            onChange={e => setUrl(e.target.value)}
            placeholder="Website URL"
          />

          <div className="edit-buttons">
            <button className="update-btn" onClick={updateBookmark}>
              Update
            </button>
            <button className="cancel-btn" onClick={() => navigate("/home")}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditUrl;
