import { useCallback, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { allProjets } from "../components/data/realisations-data.tsx";
import Error from "../components/404.tsx";
import ImageModal from "../components/image-modal.tsx";

const RealisationsDetails = () => {
  const { projetId } = useParams();

  // Les hooks restent au début du composant, avant tout retour anticipé.
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const closeModal = useCallback(() => setModalIndex(null), []);

  const currentIndex = allProjets.findIndex((p) => p.idRea === projetId);
  const projet = allProjets[currentIndex];

  if (!projet) {
    return <Error />;
  }

  const previousProjet = allProjets[currentIndex - 1];
  const nextProjet = allProjets[currentIndex + 1];

  // Toutes les images de la page, dans l'ordre d'affichage, pour la navigation dans la modale.
  const allImages = projet.contentPage.flatMap((content) => content.imagesPage.images);
  let imageOffset = 0;

  return (
    <section id="realisation-details">
      <div className="container-fluid realisation-detail">
        <div className="row-top-title">
          <h1>{projet.titre}</h1>
        </div>

        <nav className="navigation-buttons" aria-label="Navigation entre les réalisations">
          {previousProjet && (
            <Link
              className="bouton btn-navigation prec"
              to={`/realisations/${previousProjet.idRea}/`}
            >
              <span aria-hidden="true">←</span> Réalisation précédente
            </Link>
          )}

          <Link to="/realisations/" className="btn-back-to-rea">
            Retour aux réalisations
          </Link>

          {nextProjet && (
            <Link
              className="bouton btn-navigation suiv"
              to={`/realisations/${nextProjet.idRea}/`}
            >
              Réalisation suivante <span aria-hidden="true">→</span>
            </Link>
          )}
        </nav>

        <div className="row row-content">
          <div className="col-lg-18 col-24 col-left">
            {projet.contentPage.map((content, index) => (
              <div key={index}>
                {content.leftSection.map((section, idx) => (
                  <div className="container-title-text" key={idx}>
                    <h3>{section.title}</h3>
                    <p>{section.content}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="col-lg-5 col-24 col-right">
            {projet.contentPage.map((content, index) => (
              <div className="container-right" key={index}>
                {content.rightSection.map((section, idx) => (
                  <div className="container-title-text" key={idx}>
                    <h3>{section.title}</h3>
                    {"lien" in section && typeof section.lien === "string" ? (
                      <p>
                        <a href={section.lien} className="btn-live" target="_blank" rel="noopener noreferrer">
                          {section.content}
                        </a>
                      </p>
                    ) : (
                      <p>{section.content}</p>
                    )}
                  </div>
                ))}
              </div>
            ))}

            <div className="bouton-live-right mobile">
              <a href={projet.lienBoutonLive} className="bouton" target="_blank" rel="noopener noreferrer">
                {projet.texteBoutonLive}
              </a>
            </div>
          </div>

          <div className="outils">
            <h3>Outils</h3>
            <p>
              {projet.outils.map((outil, index) => (
                <span key={outil} className="outil-span">
                  {outil}
                  {index < projet.outils.length - 1 ? ", " : ""}
                </span>
              ))}
            </p>
          </div>

          <div className="bouton-live-right desktop">
            <a href={projet.lienBoutonLive} className="bouton" target="_blank" rel="noopener noreferrer">
              {projet.texteBoutonLive}
            </a>
          </div>

          <div className="gallery">
            {projet.contentPage.map((content, index) => {
              const offset = imageOffset;
              imageOffset += content.imagesPage.images.length;

              return (
                <div key={index}>
                  <h3>{content.imagesPage.title}</h3>
                  <div className="image-gallery">
                    {content.imagesPage.images.map((image, imgIdx) => (
                      <button
                        type="button"
                        className="image-container button-reset"
                        key={imgIdx}
                        onClick={() => setModalIndex(offset + imgIdx)}
                        aria-label={`Agrandir l'image ${offset + imgIdx + 1}`}
                      >
                        <img
                          src={image}
                          alt={`${projet.titre} — aperçu ${offset + imgIdx + 1}`}
                          className="gallery-image"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <ImageModal
        isOpen={modalIndex !== null}
        onClose={closeModal}
        images={allImages}
        currentIndex={modalIndex ?? 0}
        onNavigate={setModalIndex}
        altPrefix={projet.titre}
      />
    </section>
  );
};

export default RealisationsDetails;
