import { lazy, Suspense, type ReactNode } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import "./scss/style.scss";
import Header from "./components/header.tsx";
import Footer from "./components/footer.tsx";
import ScrollToTop from "./components/scrolltotop.tsx";
import Error from "./components/404.tsx";
import Homepage from "./pages/homepage.tsx";
import PromotionBanner from "./components/promotion-banner.tsx";
import ThemeToggle from "./components/theme-toggle.tsx";
import SeoHead from "./components/seo-head.tsx";

// Les pages secondaires sont chargées à la demande pour alléger l'accueil.
const PageRealisations = lazy(() => import("./pages/realisations.tsx"));
const RealisationsDetails = lazy(() => import("./pages/realisation-details.tsx"));
const CV = lazy(() => import("./pages/cv.tsx"));
const AutresSites = lazy(() => import("./pages/autres-sites.tsx"));
const Services = lazy(() => import("./pages/services.tsx"));
const ShowcaseClients = lazy(() => import("./pages/showcase-clients.tsx"));
const GnomeEtRhoneShowcase = lazy(() => import("./components/showcase-clients/gnome-et-rhone.tsx"));
const VoyageLondres2027 = lazy(() => import("./pages/voyages/londres-2027.tsx"));

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.4 } },
};

const PageWrapper = ({ children }: { children: ReactNode }) => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pageVariants}>
    <Suspense fallback={null}>{children}</Suspense>
  </motion.div>
);

const routes: { path: string; element: ReactNode }[] = [
  { path: "/", element: <Homepage /> },
  { path: "/realisations", element: <PageRealisations /> },
  { path: "/realisations/:projetId", element: <RealisationsDetails /> },
  { path: "/cv", element: <CV /> },
  { path: "/autres-sites", element: <AutresSites /> },
  { path: "/services", element: <Services /> },
  { path: "/showcase-clients", element: <ShowcaseClients /> },
  { path: "*", element: <Error /> },
];

// Pages affichées sans l'interface du portfolio (header, footer, bannière) pour conserver leur identité propre :
// sites clients et carnets de voyage.
const standalonePages: Record<string, ReactNode> = {
  "/showcase-clients/gnome-et-rhone": <GnomeEtRhoneShowcase />,
  "/voyages/londres-2027": <VoyageLondres2027 />,
};

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {routes.map(({ path, element }) => (
          <Route key={path} path={path} element={<PageWrapper>{element}</PageWrapper>} />
        ))}
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const location = useLocation();
  const pathname = location.pathname.replace(/\/+$/, "") || "/";

  if (standalonePages[pathname]) {
    return (
      <>
        <SeoHead />
        <Suspense fallback={null}>{standalonePages[pathname]}</Suspense>
      </>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <SeoHead />
      <ScrollToTop />
      <Header />
      <main>
        <AnimatedRoutes />
      </main>
      <Footer />
      <ThemeToggle />
      <PromotionBanner
        storageKey="portfolio-services-banner-dismissed"
        message="Faites décoller votre présence en ligne avec un site sur mesure, pensé pour transformer vos visiteurs en clients."
        actionLabel="Découvrir les formules"
        actionTo="/services/"
      />
    </MotionConfig>
  );
}

export default App;
