import styles from "./BackToTop.module.css";

import ArrowUp from "../../assets/arrow-sm-up-svgrepo-com.svg";

import { useEffect, useState } from "react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  let scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div>
      <button
        className={`${styles.backToTop} ${visible ? styles.show : ""}`}
        onClick={scrollToTop}
        aria-label="Back to top"
        title="Back to top"
      >
        <img className={styles.topArrow} src={ArrowUp} alt="" />
      </button>
    </div>
  );
};

export default BackToTop;
