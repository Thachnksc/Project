"use client";

import { useState } from "react";
import { Home, Compass, User, Flame } from "lucide-react";

type NavPage = "home" | "explore" | "profile";

const navItems: { id: NavPage; label: string; icon: React.ElementType }[] = [
  { id: "home", label: "Trang chủ", icon: Home },
  { id: "explore", label: "Khám phá", icon: Compass },
  { id: "profile", label: "Hồ sơ", icon: User },
];

export default function Navbar() {
  const [activePage, setActivePage] = useState<NavPage>("home");

  return (
    <>
      {/* ── SIDEBAR (Desktop ≥ 769px) ── */}
      <aside className="sidebar">
        {/* Logo */}
        <div className="sidebar-logo">
          <Flame size={26} className="sidebar-logo-icon" />
          <span className="sidebar-logo-text">VScroll</span>
        </div>

        {/* Nav items */}
        <nav className="sidebar-nav">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              id={`sidebar-nav-${id}`}
              className={`sidebar-nav-item${activePage === id ? " active" : ""}`}
              onClick={() => setActivePage(id)}
              aria-label={label}
            >
              <span className="sidebar-nav-icon-wrap">
                <Icon size={22} strokeWidth={activePage === id ? 2.5 : 1.8} />
                {activePage === id && <span className="sidebar-active-dot" />}
              </span>
              <span className="sidebar-nav-label">{label}</span>
            </button>
          ))}
        </nav>

        {/* Footer hint */}
        <div className="sidebar-footer">
          <span>© 2026 VScroll</span>
        </div>
      </aside>

      {/* ── BOTTOM NAV (Mobile < 769px) ── */}
      <nav className="bottom-nav" role="navigation" aria-label="Main navigation">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            id={`bottom-nav-${id}`}
            className={`bottom-nav-item${activePage === id ? " active" : ""}`}
            onClick={() => setActivePage(id)}
            aria-label={label}
          >
            <span className="bottom-nav-icon-wrap">
              <Icon
                size={24}
                strokeWidth={activePage === id ? 2.5 : 1.8}
                className="bottom-nav-icon"
              />
              {activePage === id && <span className="bottom-nav-active-bg" />}
            </span>
            <span className="bottom-nav-label">{label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
