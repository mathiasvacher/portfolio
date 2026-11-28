import { useEffect, useRef } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  currentIndex: number;
  onNavigate: (index: number) => void;
  altPrefix: string;
}

function ImageModal({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNavigate,
  altPrefix,
}: ModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft" && hasPrevious) onNavigate(currentIndex - 1);
      if (event.key === "ArrowRight" && hasNext) onNavigate(currentIndex + 1);
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen, currentIndex, hasPrevious, hasNext, onClose, onNavigate]);

  if (!isOpen) return null;

  const imageUrl = images[currentIndex];

  return (
    <div
      className="image-modal"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${altPrefix} — image ${currentIndex + 1} sur ${images.length}`}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeButtonRef}
          className="close-modal bouton"
          type="button"
          onClick={onClose}
          aria-label="Fermer l'image"
        >
          ×
        </button>

        <div className="modal-image-container">
          <img
            src={imageUrl}
            alt={`${altPrefix} — image ${currentIndex + 1}`}
            className="modal-image"
          />
        </div>

        <div className="open-new-tab-container">
          <a
            href={imageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="open-new-tab-button bouton"
          >
            Ouvrir dans un nouvel onglet
          </a>
        </div>

        <div className="navigation-buttons-modal">
          <button
            className="prev-button-modal bouton"
            type="button"
            onClick={() => onNavigate(currentIndex - 1)}
            disabled={!hasPrevious}
            aria-label="Image précédente"
          >
            ←
          </button>
          <button
            className="next-button-modal bouton"
            type="button"
            onClick={() => onNavigate(currentIndex + 1)}
            disabled={!hasNext}
            aria-label="Image suivante"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}

export default ImageModal;
