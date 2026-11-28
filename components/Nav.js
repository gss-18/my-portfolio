import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  return (
    <nav className={scrolled ? "scrolled" : ""}>
      <div className="wrap">
        <a className="logo" href="#top">
          Trivikram <span aria-hidden="true">👋</span>
        </a>
        <div className="nl">
          <a className="t" href="#work">Work</a>
          <a className="t" href="#journey">Journey</a>
          <a className="t" href="#about">About</a>
          <button className="theme" onClick={toggle} aria-label="Toggle dark mode">
            {theme === "dark" ? "☀" : "☾"}
          </button>
          <a className="btn y sm" href="#contact">Say hi</a>
        </div>
      </div>
    </nav>
  );
}
