import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

/**
 * Minimal router with two URL strategies:
 *  - "history" (production): real paths, e.g. /services/website-design-development
 *  - "hash" (single-file preview): #services--website-design-development, because the
 *    hosted preview only supports plain #names.
 * Navigation state (e.g. a pre-selected service for the enquiry form) travels in `state`.
 */
export const HASH_MODE = import.meta.env.MODE === "single";
export const SITE_URL = "https://rrhdigitalsolutions.com";

const normalize = (p) => {
  if (!p) return "/";
  const clean = p.split("?")[0].split("#")[0].replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
};

export function toHref(path, section) {
  if (HASH_MODE)
    return path === "/" ? "#home" : `#${path.slice(1).replaceAll("/", "--")}`;
  return section ? `${path}#${section}` : path;
}

function readLocation() {
  if (typeof window === "undefined") return { path: "/", section: null };
  if (HASH_MODE) {
    const h = window.location.hash.slice(1);
    if (!h || h === "home" || h === "top") return { path: "/", section: null };
    return { path: `/${h.replaceAll("--", "/")}`, section: null };
  }
  return {
    path: normalize(window.location.pathname),
    section: window.location.hash.slice(1) || null,
  };
}

const RouterContext = createContext(null);

export function RouterProvider({ initialPath, children }) {
  const [loc, setLoc] = useState(() =>
    initialPath
      ? { path: normalize(initialPath), section: null }
      : readLocation(),
  );
  const [state, setState] = useState({});
  const first = useRef(true);

  useEffect(() => {
    const sync = () => {
      setLoc(readLocation());
      setState({});
    };
    window.addEventListener(HASH_MODE ? "hashchange" : "popstate", sync);
    return () =>
      window.removeEventListener(HASH_MODE ? "hashchange" : "popstate", sync);
  }, []);

  // Scroll handling: section target if given, otherwise top. Then move focus to the page
  // heading so keyboard and screen-reader users land on the new content.
  useEffect(() => {
    const target = loc.section || state.section;

    const frame = requestAnimationFrame(() => {
      const isFirst = first.current;
      first.current = false;

      const el = target && document.getElementById(target);

      if (el) {
        el.scrollIntoView({ block: "start" });
      } else if (!isFirst) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }

      if (!isFirst) {
        const h1 = document.querySelector("main h1");

        if (h1) {
          h1.setAttribute("tabindex", "-1");
          h1.focus({ preventScroll: true });
        }
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [loc, state.section]);

  const navigate = useCallback((path, opts = {}) => {
    const next = normalize(path);
    setState(opts.state || {});
    if (HASH_MODE) {
      const href = toHref(next);
      if (window.location.hash !== href) {
        try {
          window.history.pushState(null, "", href);
        } catch {
          /* sandboxed previews may block pushState; state below still renders the page */
        }
      }
      setLoc({ path: next, section: null });
      if (opts.state?.section) setState({ ...opts.state });
    } else {
      const url = opts.section ? `${next}#${opts.section}` : next;
      window.history.pushState(null, "", url);
      setLoc({ path: next, section: opts.section || null });
    }
  }, []);

  const value = useMemo(
    () => ({ path: loc.path, state, navigate }),
    [loc.path, state, navigate],
  );
  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export const useRouter = () => useContext(RouterContext);

/**
 * Internal link. Real <a href> (crawlable, open-in-new-tab works) with client-side navigation.
 * `section` scrolls to an element id on the target page; `state` passes data along.
 * `activeMatch`: "exact" | "prefix" — sets aria-current for navigation highlighting.
 */
export function Link({
  to,
  section,
  state,
  activeMatch,
  className = "",
  children,
  onClick,
  ...rest
}) {
  const { path, navigate } = useRouter();
  const active =
    activeMatch === "exact"
      ? path === to
      : activeMatch === "prefix"
        ? path === to || path.startsWith(`${to}/`)
        : false;
  return (
    <a
      href={toHref(to, section)}
      aria-current={active ? "page" : undefined}
      className={className}
      onClick={(e) => {
        onClick?.(e);
        if (
          e.defaultPrevented ||
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.button !== 0
        )
          return;
        e.preventDefault();
        navigate(to, {
          section,
          state: section && HASH_MODE ? { ...state, section } : state,
        });
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
