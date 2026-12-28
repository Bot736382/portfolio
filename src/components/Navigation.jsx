import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "@fontsource/bricolage-grotesque/latin-700.css";
import cvUrl from "../../current CV/MANAN_CV_FINAL_YEAR_CMU.pdf?url";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/education", label: "Education" },
  { path: "/projects", label: "Projects" },
  { path: "/gallery", label: "Gallery" },
  { path: cvUrl, label: "My CV", newTab: true },
];

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [preview, setPreview] = useState(null);
  const menuRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLayoutEffect(() => {
    const menu = menuRef.current;
    const target = menu.querySelector(".pill-target");

    const positionPill = () => {
      menu.style.setProperty("--pill-x", `${target?.offsetLeft ?? 0}px`);
      menu.style.setProperty("--pill-width", `${target?.offsetWidth ?? 0}px`);
    };

    positionPill();
    const observer = new ResizeObserver(positionPill);
    observer.observe(menu);
    menu.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [pathname, preview]);

  return (
    <nav className={`navigation ${isScrolled ? "scrolled" : ""}`} aria-label="Main">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Manan Mehta
        </Link>
        <ul
          className="nav-menu"
          ref={menuRef}
          onPointerLeave={() => setPreview(null)}
        >
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                target={item.newTab ? "_blank" : undefined}
                rel={item.newTab ? "noopener noreferrer" : undefined}
                end
                className={({ isActive }) =>
                  (preview ? preview === item.path : isActive) ? "pill-target" : ""
                }
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setPreview(item.path);
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setPreview(item.path);
                }}
                onBlur={(event) => {
                  if (!menuRef.current.contains(event.relatedTarget)) setPreview(null);
                }}
                onClick={() => {
                  if (item.newTab) setPreview(null);
                }}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
