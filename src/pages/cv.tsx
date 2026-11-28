import CvFile from '../assets/cv/CV_Mathias_Vacher.pdf';
import CvImg from '../assets/cv/CV_Mathias_Vacher.webp';

function CV() {
  return (
    <section id="cv-page">
      <div className="gradient">
        <div className="content">
          <h1 className="visually-hidden">CV de Mathias Vacher</h1>

          <img src={CvImg} alt="CV de Mathias Vacher, développeur web" width={1414} height={2000} />

          <div className="btn-hero">
            <a
              href={CvFile}
              className="bouton"
              download="CV_Mathias_Vacher.pdf"
            >
              Télécharger
            </a>

            <a
              href={CvFile}
              className="bouton secondary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ouvrir
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CV;
