import { Link, useLocation, useNavigate } from "react-router-dom";
import type { MouseEvent } from "react";
import { scrollBehavior } from "../utils/motion.ts";

type HeaderNavProps = {
  type?: "desktop" | "mobile";
  id?: string;
  className?: string;
  hidden?: boolean;
  onNavigate?: () => void;
};

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: scrollBehavior() });
};

function HeaderNav({ type = "desktop", id, className = "", hidden = false, onNavigate }: HeaderNavProps) {
  const navigate = useNavigate();
  const location = useLocation();

  // Sur l'accueil, on défile vers la section ; ailleurs, le lien « /#section »
  // ramène à l'accueil et ScrollToTop se charge du défilement.
  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    onNavigate?.();
    if (location.pathname !== "/") return;

    event.preventDefault();
    navigate(`#${sectionId}`, { replace: true });
    scrollToSection(sectionId);
  };

  return (
    <nav
      id={id}
      className={`header-nav ${type} ${className}`}
      aria-label="Navigation principale"
      inert={hidden}
    >
      <Link className="header-nav__link" to="/services/" onClick={onNavigate}>
        Services
      </Link>
      <Link
        className="header-nav__link"
        to="/#realisations"
        onClick={(event) => handleSectionClick(event, "realisations")}
      >
        Réalisations
      </Link>
      <Link
        className="header-nav__link"
        to="/#experiences"
        onClick={(event) => handleSectionClick(event, "experiences")}
      >
        Expériences
      </Link>
      <a href="#contact" className="contact-btn bouton" onClick={onNavigate}>
        Contact
      </a>
    </nav>
  );
}

export default HeaderNav;
