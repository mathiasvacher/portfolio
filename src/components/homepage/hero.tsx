import LogoSocials from "../logos-socials";
import { Link } from "react-router-dom";
function Hero() {
  return (
    <section id="hero">
      <div className="gradient">
        <div className="content">
          <p className="job-title">Développeur web freelance</p>

          <h1>Des sites pensés pour vous ressembler — et vous faire avancer.</h1>

          <p className="description">
            Moi, c&apos;est Mathias. J&apos;aime transformer une idée, une activité ou une
            histoire en une expérience web claire et agréable. Je crée des sites
            vitrines sur mesure pour les entreprises qui veulent mieux présenter
            leur savoir-faire, inspirer confiance et attirer de nouveaux clients.
          </p>

          <LogoSocials />

          <div className="btn-hero">
            <Link to="/services/" className="bouton">
              Découvrir mes services
            </Link>
            <a href="#realisations" className="bouton secondary">
              Voir mes projets
            </a>
          </div>

          <nav className="hero-links" aria-label="Liens complémentaires">
            <Link to="/showcase-clients/" className="btn-live">
              Démos de sites clients
            </Link>
            <Link to="/cv/" className="btn-live">
              Mon CV
            </Link>
            <Link to="/autres-sites/" className="btn-live">
              Autres sites
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
}

export default Hero;
