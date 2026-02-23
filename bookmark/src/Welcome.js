import { Link } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  return (
    <div className="welcome-container">
      <div className="overlay">
        <h1>Welcome to Personal Bookmark Manager</h1>

        <p className="welcome-para">
          Save, organize, and manage your favorite website links in one place.
          Access your bookmarks anytime and keep your important URLs safe and easy to find.
        </p>

        <Link to="/signup" className="signup-link">
          Start Saving Bookmarks
        </Link>
      </div>
    </div>
  );
}

export default Welcome;
