import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";

import { useState } from "react";

import hamburger from "../../assets/energy-icons--menu-48-bold.svg";
import closeIcon from "../../assets/close-svgrepo-com.svg";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  let pages = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/contact", label: "Contact" },
    {path: "/projects", label: "Projects"}
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className={styles.bra}>
      <div className={styles.heaDer}>
        <h1 className={styles.paul}>
          PAUL <span className={styles.dot}>.</span>
        </h1>
        <nav className={styles.info}>
          {pages.map((page) => {
            return (
              <NavLink
                key={page.path}
                to={page.path}
                className={styles.navigators}
              >
                {page.label}
              </NavLink>
            );
          })}
        </nav>
        <img
          className={styles.menu}
          src={menuOpen ? closeIcon : hamburger}
          alt={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        />
      </div>

      <nav
        className={`${styles.dropdown} ${
          menuOpen ? styles.dropdownActive : ""
        }`}
      >
        {pages.map((page) => (
          <NavLink
            key={page.path}
            to={page.path}
            className={styles.dropdownLink}
            onClick={closeMenu}
          >
            {page.label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
};

export default Header;
