import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { invitationData } from "../lib/invitationData";

export default function TopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="topNav" aria-label="Навигация">
      <div className="topNavInner">
        <Link to="/" className="topNavBrand">
          {invitationData.coupleTitle}
        </Link>

        <button
          className="topNavBurger"
          type="button"
          aria-label="Открыть меню"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={isMenuOpen ? "topNavLinks topNavLinks--open" : "topNavLinks"}>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "navLink navLink--active" : "navLink")}
            onClick={() => setIsMenuOpen(false)}
          >
            Приглашение
          </NavLink>
          <NavLink
            to="/rsvp"
            className={({ isActive }) => (isActive ? "navLink navLink--active" : "navLink")}
            onClick={() => setIsMenuOpen(false)}
          >
            Анкета
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

