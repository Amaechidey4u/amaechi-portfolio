import styles from "./About.module.css";
import photo from "../../assets/PORTFOLIO IMG.jpg";
import fluent from "../../assets/fluent--code-circle-32-regular.svg";
import grad from "../../assets/energy-icons--graduation-cap-20.svg";
import users from "../../assets/fa7-solid--users.svg";
import zap from "../../assets/catppuccin--zap.svg";

const About = () => {
  return (
    <div>
      <section className={styles.AboutMeSection}>
        <article className={styles.imgHolder}>
          <img className={styles.myIMG} src={photo} alt="AMAECHI'S IMG" />
        </article>

        <article className={styles.rulerCon}>
          <p className={styles.AboutMe}>ABOUT ME</p>
          <h2 className={styles.passion}>
            Passionate about clean code, <br /> functional experience, and
            solving problems.
          </h2>
          <p className={styles.heroAboutMe}>
            I'm Amaechi Paul, a passionate software developer who loves turning
            ideas <br /> into interactive, visually appealing, and user-friendly
            digital experiences. <br /> My journey into tech has been a
            continuous process of learning, building, <br /> breaking things,
            and figuring out how to make them better, from crafting <br />{" "}
            responsive interfaces, to bringing websites to life, I'm constantly
            challenging <br /> myself to grow beyond what I already know. and
            expanding my <br /> understanding of modern web development, one
            project at a time.
          </p>
          <p className={styles.heroAboutMeSecond}>
            I believe great software isn't just about writing codes it's about
            paying attention <br /> to details, and solving problems that makes
            people's lives easier.
          </p>
          <p className={styles.heroAboutMeThird}>
            Beyond coding, I'm driven by curiosity, consistency, and the desire
            to become better <br /> every day. I'm always open to collaborating
            on meaningful projects, and connecting, <br /> I'm not just learning
            to write code I'm building the skills to create things that matter.
          </p>
        </article>
      </section>

      <section className={styles.aboutHero}>
        <div className={styles.gridTemplate}>
          <article>
            <img src={fluent} alt="" className={styles.IMGs} />
            <h3 className={styles.teller}>Problem Solver</h3>
            <p className={styles.describe}>
              I enjoy breaking down complex problems, <br />
              and finding simple solutions.
            </p>
          </article>

          <article>
            <img src={grad} alt="" className={`${styles.IMGs} ${styles.gradual}`} />
            <h3 className={styles.tella}>Always Learning</h3>
            <p className={styles.describe}>
              I'm constantly improving my skills, and <br />
              exploring new technologies.
            </p>
          </article>

          <article>
            <img src={users} alt="" className={styles.IMGs} />
            <h3 className={styles.teller}>Team Player</h3>
            <p className={styles.describe}>
              I value collaboration and believe great <br />
              things are built together.
            </p>
          </article>

          <article>
            <img src={zap} alt="" className={styles.IMGs} />
            <h3 className={styles.teller}>Goal Oriented</h3>
            <p className={styles.describe}>
              I stay focused on my goals and keep <br />
              pushing until i get it done.
            </p>
          </article>

          <article className={styles.interactHolder}>
            <h3 className={styles.initiative}>Creativity</h3>
            <p className={styles.interact}>
              I turn ideas into interactive and responsive <br /> web experiences, driven by curiosity, i'm <br />
              passionate about clean code, great design <br /> and continuous
              learning...
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};

export default About;
