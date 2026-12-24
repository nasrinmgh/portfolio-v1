import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import Nav from "./components/Nav.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Hero from "./components/Hero.jsx";
import Work from "./components/Work.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ProjectModal from "./components/ProjectModal.jsx";

const THEME_KEY = "portfolio-theme";
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(
  /\/+$/,
  "",
);
/* WebGL companion — kept in its own chunk so Three.js never blocks first paint */
const RobotCompanion = lazy(
  () => import("./components/robot/RobotCompanion.jsx"),
);

function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="brand-mark loader-mark" aria-hidden="true">
        EM
      </span>
      <span className="loader-bar" aria-hidden="true">
        <i />
      </span>
      <span className="sr-only">Loading portfolio…</span>
    </div>
  );
}

function PageError({ onRetry }) {
  return (
    <div className="page-error" role="alert">
      <span className="brand-mark" aria-hidden="true">
        EM
      </span>
      <h1>Couldn&apos;t load the portfolio</h1>
      <p>
        The API didn&apos;t respond. Make sure the Express server is running on
        port 3000, then try again.
      </p>
      <button type="button" className="btn btn-primary" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}

export default function App() {
  const [site, setSite] = useState(null);
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const [active, setActive] = useState(null);
  const reduceMotion = useReducedMotion();
  const [robotReady, setRobotReady] = useState(false);
  const [robotFailed, setRobotFailed] = useState(false);

  const [theme, setTheme] = useState(() =>
    typeof document !== "undefined" &&
    document.documentElement.dataset.theme === "dark"
      ? "dark"
      : "light",
  );

  /* Theme */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#0b0e13" : "#f7f6f2");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* storage may be unavailable — ignore */
    }
  }, [theme]);

  /* Data: site info + projects from the Express API */
  useEffect(() => {
    let cancelled = false;
    setStatus("loading");

    Promise.all([
      fetch(`${API_BASE_URL}/api/site`).then((res) => {
        if (!res.ok) throw new Error("site");
        return res.json();
      }),
      fetch(`${API_BASE_URL}/api/projects`).then((res) => {
        if (!res.ok) throw new Error("projects");
        return res.json();
      }),
    ])
      .then(([siteData, projectData]) => {
        if (cancelled) return;
        setSite(siteData);
        setProjects(Array.isArray(projectData) ? projectData : []);
        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  useEffect(() => {
    if (site)
      document.title = `${site.name} — ${site.heroTitle} ${site.heroAccent}`;
  }, [site]);

  const retry = useCallback(() => setAttempt((n) => n + 1), []);
  const openProject = useCallback((project) => setActive(project), []);
  const closeProject = useCallback(() => setActive(null), []);
  const toggleTheme = useCallback(
    () => setTheme((t) => (t === "dark" ? "light" : "dark")),
    [],
  );
  const robotIsReady = useCallback(() => setRobotReady(true), []);
  const robotHasFailed = useCallback(() => setRobotFailed(true), []);
  const useRobot3D = !reduceMotion && !robotFailed;
  const showPoster = !useRobot3D || !robotReady;

  const yearSpan = useMemo(() => {
    const years = projects
      .map((p) => {
        const match = String(p.year ?? "").match(/\b(19|20)\d{2}\b/);
        return match ? Number(match[0]) : NaN;
      })
      .filter((y) => Number.isFinite(y));
    if (!years.length) return "";
    return `${Math.min(...years)}—${Math.max(...years)}`;
  }, [projects]);

  if (status === "loading") return <PageLoader />;
  if (status === "error" || !site) return <PageError onRetry={retry} />;

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav site={site} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero
          site={site}
          projectCount={projects.length}
          years={yearSpan}
          robotPosterVisible={showPoster}
        />
        <Work projects={projects} onOpen={openProject} />
        <About site={site} />
        <Contact site={site} />
      </main>
      <Footer site={site} />
      <ProjectModal project={active} onClose={closeProject} />
      {useRobot3D && (
        <Suspense fallback={null}>
          <RobotCompanion onReady={robotIsReady} onFail={robotHasFailed} />
        </Suspense>
      )}
    </MotionConfig>
  );
}
