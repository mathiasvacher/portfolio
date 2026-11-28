import { useId, useState, type MouseEvent } from 'react';

type Formation = {
    nomEcole: string;
    niveauDiplome: string;
    nomDiplome: string;
    niveauPostBac: string;
    dates: string;
    description: string;
    titreListe: string;
    elementsListe: string[];
    lien: string;
    texteBouton: string;
};

type TimelineProps = {
  formations: Formation[];
};

const Timeline = ({ formations }: TimelineProps) => {
  return (
    <div className="timeline">
      {formations.map((formation, index) => (
        <TimelineItem key={index} formation={formation} />
      ))}
    </div>
  );
};

const TimelineItem = ({ formation }: { formation: Formation }) => {
  const [isOpen, setIsOpen] = useState(false);
  const detailsId = useId();

  const toggleDetails = () => {
    setIsOpen((open) => !open);
  };

  // Les clics sur les boutons et liens internes ne doivent pas replier la carte.
  const stopPropagation = (event: MouseEvent) => event.stopPropagation();

  return (
    <div className="timeline-item" onClick={toggleDetails}>
      <button
        type="button"
        className="instruction-container button-reset"
        onClick={(event) => {
          stopPropagation(event);
          toggleDetails();
        }}
        aria-expanded={isOpen}
        aria-controls={detailsId}
      >
        <span className="instruction-arrow bottom-arrow" aria-hidden="true">{isOpen ? "↑" : "↓"}</span>
        <span className='instruction'>{isOpen ? "Masquer les détails" : "Voir plus de détails"}</span>
        <span className="instruction-arrow bottom-arrow" aria-hidden="true">{isOpen ? "↑" : "↓"}</span>
      </button>

      <div className="timeline-point"></div>
      <div className="timeline-info"><p>{formation.niveauPostBac}</p></div>

      <div className="timeline-content">
        <h4>{formation.nomEcole}</h4>
        <h3 className='diplome'>
          <span>{formation.niveauDiplome} </span> - {formation.nomDiplome}
        </h3>
        <p className='date'>{formation.dates}</p>

        <div
          id={detailsId}
          className={`timeline-details ${isOpen ? 'open' : ''}`}
          inert={!isOpen}
          onClick={stopPropagation}
        >
          <p>{formation.description}</p>

          <p className='titre-liste'>{formation.titreListe}</p>

          <ul>
            {formation.elementsListe.map((element, idx) => (
              <li key={idx}>{element}</li>
            ))}
          </ul>

          <a className="bouton btn-formation" href={formation.lien} target="_blank" rel="noopener noreferrer">
            {formation.texteBouton}
          </a>
        </div>
      </div>
    </div>
  );
};

  

export default Timeline;
