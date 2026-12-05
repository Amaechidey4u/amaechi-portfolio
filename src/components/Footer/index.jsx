
import { NavLink } from "react-router-dom";
import styles from "./Footer.module.css";

const Footer = () => {
  const pages = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/contact", label: "Contacts" },
    // { path: "/projects", label: "Projects" },
  ];

  const socials = [
    { name: "GitHub", url: "https://github.com/Amaechidey4u" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/amaechi-paul-b772bb3a9/",
    },
    { name: "X / Twitter", url: "https://x.com/1bigFamous" },
  ];

  const backToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <h2>
              AMAECHI<span>.</span>
            </h2>
            <p>
              Building digital experiences with creativity, curiosity and
              passion.
            </p>
          </div>

          <div className={styles.links}>
            <div>
              <h3>Explore</h3>
              {pages.map((page) => (
                <NavLink key={page.path} to={page.path}>
                  {page.label}
                </NavLink>
              ))}
            </div>

            <div>
              <h3>Connect</h3>
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.name} ↗
                </a>
              ))}
              <a href="mailto:paulamaechi.text.me@gmail.com">Email ↗</a>
            </div>
          </div>

          <button
            className={styles.topButton}
            onClick={backToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            ↑
          </button>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Amaechi Paul. All rights reserved.</p>
          <p>Designed & Built with React.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
