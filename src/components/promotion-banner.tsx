import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

type PromotionBannerProps = {
  storageKey: string;
  message: string;
  actionLabel: string;
  actionTo: string;
};

/**
 * Bannière réutilisable : chaque annonce possède sa propre clé de fermeture.
 */
function PromotionBanner({
  storageKey,
  message,
  actionLabel,
  actionTo,
}: PromotionBannerProps) {
  // Masquée au premier rendu (identique au HTML pré-généré), puis affichée si elle n'a pas été fermée.
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    try {
      setIsVisible(localStorage.getItem(storageKey) !== "dismissed");
    } catch {
      setIsVisible(true);
    }
  }, [storageKey]);

  const dismissBanner = () => {
    try {
      localStorage.setItem(storageKey, "dismissed");
    } catch {
      // La bannière reste simplement fermée pendant la session en cours.
    }

    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside className="promotion-banner" aria-label="Information">
      <p>{message}</p>
      <Link className="promotion-banner__action" to={actionTo}>
        {actionLabel}
      </Link>
      <button
        className="promotion-banner__close"
        type="button"
        onClick={dismissBanner}
        aria-label="Fermer la bannière"
      >
        <span aria-hidden="true">×</span>
      </button>
    </aside>
  );
}

export default PromotionBanner;
