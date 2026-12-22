import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Fades in every element with the "reveal" class as it scrolls into view.
// Re-runs on each page change.
export default function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const items = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}
