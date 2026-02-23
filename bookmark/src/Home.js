import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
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

    setUser(users[userIndex]);
  }, [navigate]);

  const deleteBookmark = id => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const userIndex = users.findIndex(u => u.email === user.email);

    users[userIndex].bookmarks =
      users[userIndex].bookmarks.filter(b => b.id !== id);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedUser", JSON.stringify(users[userIndex]));

    setUser(users[userIndex]);
  };

  const logout = () => {
    localStorage.removeItem("loggedUser");
    navigate("/login");
  };

  if (!user) return null;

  return (
    <div className="dashboard-page">
      <nav className="navbar">
        <div className="navbar-logo">My Bookmarks</div>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </nav>

      <div className="dashboard-container">
        <div className="dashboard-header">
          <h2>Your Bookmarks</h2>
          <Link to="/add">
            <button className="add-url-btn">Add Bookmark</button>
          </Link>
        </div>

        {!user.bookmarks || user.bookmarks.length === 0 ? (
          <p className="no-urls">No bookmarks saved.</p>
        ) : (
          <div className="url-list">
            {user.bookmarks.map(b => (
              <div key={b.id} className="url-card">
                <p><b>Title:</b> {b.title}</p>
                <p>
                  <b>URL:</b>{" "}
                  <a href={b.url} target="_blank" rel="noopener noreferrer">
                    {b.url}
                  </a>
                </p>
                <p><b>Saved At:</b> {b.createdAt}</p>

                <div className="url-actions">
                  <button onClick={() => navigate(`/edit/${b.id}`)}>
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteBookmark(b.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Home;
