import { useEffect } from "react";

// Fades `.reveal` elements in as they scroll into view. Runs once per page load.
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("vis"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("vis");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    els.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 0.08}s`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}
