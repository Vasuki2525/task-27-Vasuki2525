import { Link, NavLink } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Header({ theme, onToggleTheme }) {
  const user = useUser();
  return (
    <header className="header">
      <div className="header-inner">
        <Link className="brand" to="/">
          <span className="brand-mark">L</span>
          <span>Learn<span>Flow</span></span>
        </Link>
        <nav className="nav">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>
        <div className="header-actions">
          <button className="theme-btn" onClick={onToggleTheme} aria-label="Toggle theme">
            {theme === "light" ? "☾" : "☀"}
          </button>
          <Link className="user-chip" to="/profile">
            <span className="avatar">{user.name.charAt(0)}</span>
            <span className="user-name">{user.name}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}