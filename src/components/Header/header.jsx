// import styles from "./Header.module.css";
// import bi from "../../assets/bi--brightness-high.svg";
// import twotone from "../../assets/line-md--switch-twotone-to-switch-off-twotone-transition.svg";
// import tone from "../../assets/line-md--switch-twotone.svg";
// import moon from "../../assets/ant-design--moon-outlined.svg";
// import hamburger from "../../assets/energy-icons--menu-48-bold.svg"

// const Header = () => {
//   return (
//     <>
//       <header className={styles.heaDer}>
//         <h1 className={styles.paul}>
//           PAUL <span className={styles.dot}>.</span>
//         </h1>
//           <img className={styles.menu} src={hamburger} alt="" />
//         <ul className={styles.info}>
//           <li>
//             <a href="">Home</a>
//           </li>
//           <li>
//             <a href="">About</a>
//           </li>
//           <li>
//             <a href="">Skills</a>
//           </li>
//           <li>
//             <a href="">Projects</a>
//           </li>
//           <li>
//             <a href="">Journey</a>
//           </li>
//         </ul>

//         <div className={styles.imgHolder}>
//           <img src={bi} alt="" />
//           <img className={styles.white} src={twotone} alt="" />
//           <img className={styles.green} src={tone} alt="" />
//           <img src={moon} alt="" />
//         </div>
//       </header>
//     </>
//   );
// };

// export default Header;

import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import hamburger from "../../assets/energy-icons--menu-48-bold.svg";
const Header = () => {
  let pages = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/contact", label: "Contact" },
    { path: "/projects", label: "Projects" },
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
            <NavLink key={page.path} to={page.path} className={styles.congo}>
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
