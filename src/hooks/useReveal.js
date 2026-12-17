import { useEffect } from "react";

export default function useReveal() {
  useEffect(() => {
    const root = document.documentElement;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observed = new WeakSet();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08,
      },
    );

    const scan = () => {
      document
        .querySelectorAll("[data-reveal]:not(.is-visible)")
        .forEach((element) => {
          if (!observed.has(element)) {
            observed.add(element);
            observer.observe(element);
          }
        });
    };

    root.classList.add("js");

    scan();

    const mutationObserver = new MutationObserver(scan);

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      root.classList.remove("js");
    };
  }, []);
}
