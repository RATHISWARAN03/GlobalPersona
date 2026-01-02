"use client";
import "./navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-left">
        <span className="brand">Globopersona</span>
        <span className="badge">PRO</span>
      </div>

      <div className="nav-center">
        <input placeholder="Search campaigns, users..." />
      </div>

      <div className="nav-right">
        <button className="icon-btn">🔔</button>
        <div className="profile">
          <span>Admin</span>
          <div className="avatar">A</div>
        </div>
      </div>
    </header>
  );
}
