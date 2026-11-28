import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import HeaderNav from "./headernav.tsx";
import { scrollBehavior } from "../utils/motion.ts";

function Header() {
  const [menuActive, setMenuActive] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setMenuActive((prev) => !prev);
  };

  // Ferme le menu si on clique ailleurs
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuActive(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuActive(false);
    };

    if (menuActive) {
      document.addEventListener("click", handleClickOutside);
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuActive]);

  const handleLogoClick = (event: React.MouseEvent) => {
    event.preventDefault();
    navigate("/");
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  return (
    <header>
      <div className="header-wrapper">
        <div className="header-container desktop">
          <div className="nom">
            <Link to="/" onClick={handleLogoClick}>
              <span className="site-name">Mathias Vacher</span>
            </Link>
          </div>
          <HeaderNav type="desktop" />
        </div>

        <div className="header-container mobile" ref={menuRef}>
          <div className="nom">
            <Link to="/" onClick={handleLogoClick}>
              <span className="site-name">Mathias Vacher</span>
            </Link>
          </div>

          <button
            type="button"
            className={`menu-icon button-reset ${menuActive ? "active" : ""}`}
            onClick={toggleMenu}
            aria-expanded={menuActive}
            aria-controls="mobile-navigation"
            aria-label={menuActive ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <div aria-hidden="true">
              <span></span>
              <span></span>
            </div>
          </button>
        </div>

        <HeaderNav
          type="mobile"
          id="mobile-navigation"
          className={menuActive ? "active" : ""}
          hidden={!menuActive}
          onNavigate={() => setMenuActive(false)}
        />
      </div>
    </header>
  );
}

export default Header;