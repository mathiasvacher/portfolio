import LogoSocials from "./logos-socials";
import Contact from "./contact.tsx";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <Contact />

      <div className="footer-container">
        <p className="site-name">Mathias Vacher</p>

        <LogoSocials />

        <div className="bottom-footer">
          <p suppressHydrationWarning>
            Copyright © {currentYear} Mathias Vacher. - Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
