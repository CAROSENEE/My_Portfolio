import { useEffect, useRef, useState } from "react";
import logo from "../assets/carosine-emblem.png";
import CircuitAnimation from "./CircuitAnimation";
import "./Navbar.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const projectNavigationPending = useRef(false);

  /* ========================================
     TOP / SCROLL DETECTION
  ======================================== */

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 24);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ========================================
     ACTIVE SECTION DETECTION
  ======================================== */

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    if (!sections.length) return;

    let scrollIdleTimer;

    const updateSectionAfterProjectNavigation = () => {
      projectNavigationPending.current = false;
      const activationLine = window.innerHeight * 0.35;
      let currentSection = sections[0];

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationLine) {
          currentSection = section;
        } else {
          break;
        }
      }

      setActiveSection(currentSection.id);
    };

    const handleProjectScroll = () => {
      if (!projectNavigationPending.current) return;

      window.clearTimeout(scrollIdleTimer);
      scrollIdleTimer = window.setTimeout(
        updateSectionAfterProjectNavigation,
        180
      );
    };

    window.addEventListener("scroll", handleProjectScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (projectNavigationPending.current) {
          setActiveSection("projects");
          return;
        }

        const projectsSection = document.getElementById("projects");
        const projectsBounds = projectsSection?.getBoundingClientRect();
        const activeLine = window.innerHeight * 0.35;

        if (
          window.location.hash === "#projects" &&
          projectsBounds &&
          projectsBounds.top <= activeLine &&
          projectsBounds.bottom > activeLine
        ) {
          setActiveSection("projects");
          return;
        }

        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length > 0) {
          setActiveSection(
            visibleSections[0].target.id
          );
        }
      },
      {
        root: null,

        // Navbar area বাদ দিয়ে section detect করবে
        rootMargin: "-25% 0px -55% 0px",

        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleProjectScroll);
      window.clearTimeout(scrollIdleTimer);
    };
  }, []);

  /* ========================================
     NAVIGATION CLICK
  ======================================== */

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`navbar ${
        menuOpen ? "menu-open" : ""
      } ${
        isAtTop
          ? "navbar-top"
          : "navbar-scrolled"
      }`}
    >
      {/* ======================================
          IDENTITY / LOGO
      ====================================== */}

      <div className="identity-panel">
        <CircuitAnimation active={isAtTop} />

        <a
          href="#home"
          className="navbar-logo"
          aria-label="Go to home"
          onClick={handleNavClick}
        >
          <img
            src={logo}
            alt="CAROSINE Logo"
            className="logo-image"
          />

          <span className="logo-text">
            <span className="logo-name">
              Md. Moshiur Rahman Sajol
            </span>

            <span className="logo-sub">
              CAROSENEE
            </span>
          </span>
        </a>
      </div>

      {/* ======================================
          DESKTOP NAVIGATION
      ====================================== */}

      <nav className="navbar-links">
        {navItems.map((item) => {
          const sectionId = item.href.substring(1);

          return (
            <a
              key={item.label}
              href={item.href}
              className={
                activeSection === sectionId
                  ? "active"
                  : ""
              }
              onClick={() => {
                if (sectionId === "projects") {
                  projectNavigationPending.current = true;
                  setActiveSection("projects");
                } else {
                  projectNavigationPending.current = false;
                }
                handleNavClick();
              }}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      {/* ======================================
          STATUS + MOBILE BUTTON
      ====================================== */}

      <div className="navbar-right">
        <div className="navbar-status">
          <span className="navbar-status-dot"></span>
          ONLINE
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() =>
            setMenuOpen((prev) => !prev)
          }
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* ======================================
          MOBILE MENU
      ====================================== */}

      <div
        className={`mobile-menu ${
          menuOpen ? "show" : ""
        }`}
      >
        <div className="mobile-menu-header">
          <span>ACCESS_MENU</span>
          <span>STATUS: ACTIVE</span>
        </div>

        {navItems.map((item, index) => {
          const sectionId = item.href.substring(1);

          return (
            <a
              key={item.label}
              href={item.href}
              className={
                activeSection === sectionId
                  ? "active"
                  : ""
              }
              onClick={() => {
                if (sectionId === "projects") {
                  projectNavigationPending.current = true;
                  setActiveSection("projects");
                } else {
                  projectNavigationPending.current = false;
                }
                handleNavClick();
              }}
            >
              <span className="mobile-menu-number">
                0{index + 1}
              </span>

              <span className="mobile-menu-label">
                {item.label}
              </span>

              <b>↗</b>
            </a>
          );
        })}
      </div>
    </header>
  );
}

export default Navbar;
