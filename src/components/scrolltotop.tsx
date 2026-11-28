import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollBehavior } from "../utils/motion.ts";

const MAX_WAIT_MS = 3000;
const POLL_INTERVAL_MS = 100;

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // La section peut ne pas encore exister (transition de page, chargement à la demande) :
    // on attend qu'elle apparaisse avant de défiler.
    const id = decodeURIComponent(hash.slice(1));
    let elapsed = 0;

    const tryScroll = () => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: scrollBehavior() });
        return true;
      }
      return false;
    };

    if (tryScroll()) return;

    const interval = window.setInterval(() => {
      elapsed += POLL_INTERVAL_MS;
      if (tryScroll() || elapsed >= MAX_WAIT_MS) window.clearInterval(interval);
    }, POLL_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
