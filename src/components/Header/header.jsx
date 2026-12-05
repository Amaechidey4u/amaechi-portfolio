
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import hamburger from "../../assets/energy-icons--menu-48-bold.svg";
const Header = () => {
  let pages = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/contact", label: "Contact" },
    // { path: "/projects", label: "Projects" },
  ];

  return (
    <header className={styles.bra}>
      <div className={styles.heaDer}>
        <h1 className={styles.paul}>
        PAUL <span className={styles.dot}>.</span>
      </h1>
      <nav className={styles.info}>
        {pages.map((page) => {
          return (
            <NavLink key={page.path} to={page.path} className={styles.navigators}>
              {page.label}
            </NavLink>
          );
        })}
      </nav>
      <img className={styles.menu} src={hamburger} alt="Menu" />
      </div>
    </header>
  );
};

export default Header;
