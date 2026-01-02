"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  // ✅ FIX: add explicit types
  const navItem = (href: string, label: string) => (
    <Link
      href={href}
      className={`nav-link ${pathname === href ? "active" : ""}`}
    >
      {label}
    </Link>
  );

  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-header">
        <h1>Globopersona</h1>
        <span className="badge">PRO</span>
      </div>

      <nav className="nav-section">
        <p className="section-title">MAIN</p>
        {navItem("/dashboard", "Dashboard")}
        {navItem("/campaigns", "Campaigns")}
        {navItem("/analytics", "Analytics")}
        {navItem("/audience", "Audience")}
        {navItem("/templates", "Templates")}
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="avatar">R</div>
          <div>
            <p className="name">Rathiswaran</p>
            <span className="email">rathis@globopersona.io</span>
          </div>
        </div>

        <button className="logout-btn">Logout</button>

        <p className="copyright">
          © 2025 Globopersona
          <br />
          v1.0.0
        </p>
      </div>
    </aside>
  );
}
