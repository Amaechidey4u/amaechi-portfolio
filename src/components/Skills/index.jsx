import styles from "./Skills.module.css";

import HTML from "../../assets/material-icon-theme--html.svg";
import CSS from "../../assets/skill-icons--css.svg";
import JAVASCRIPT from "../../assets/logos--javascript.svg";
import GIT from "../../assets/devicon--git.svg";
import GITHUB from "../../assets/akar-icons--github-fill.svg";
import REACT from "../../assets/devicon--react-wordmark.svg";

const Skills = () => {
  return (
    <section>
      <h1 className={styles.tech}>MY TECHNICAL SKILLS</h1>
      <section className={styles.skillsHolder}>
        <h2 className={styles.stack}>STACKS</h2>
        <article>
          <div className={styles.skillsSection}>
            <div className={styles.html} aria-label="HTML" title="HTML">
              <div>
                <img src={HTML} alt="html" />
                <h1 className={styles.skills}>HTML</h1>
              </div>
            </div>

            <div className={styles.css} aria-label="CSS" title="CSS">
              <div>
                <img src={CSS} alt="css" />
                <h1 className={styles.skills}>CSS</h1>
              </div>
            </div>

            <div
              className={styles.javascript}
              aria-label="JAVASCRIPT"
              title="JAVASCRIPT"
            >
              <div>
                <img src={JAVASCRIPT} alt="javascript" />
                <h1 className={styles.skills}>JAVASCRIPT</h1>
              </div>
            </div>

            <div className={styles.react} aria-label="REACT" title="REACT">
              <div>
                <img src={REACT} alt="react" />
                <h1 className={styles.skills}>REACT</h1>
              </div>
            </div>

            <div className={styles.git} aria-label="GIT" title="GIT">
              <div>
                <img src={GIT} alt="git" />
                <h1 className={styles.skills}>GIT</h1>
              </div>
            </div>

            <div className={styles.gitH} aria-label="GITHUB" title="GITHUB">
              <div>
                <img src={GITHUB} alt="github" />
                <h1 className={styles.skills}>GITHUB</h1>
              </div>
            </div>
          </div>
        </article>

        <h3 className={styles.flow}>TOOLS AND WORKFLOW</h3>
        <article className={styles.toolsContainer}>
          <div className={styles.workflow}>
            <h1>Git</h1>
            <p>Tool</p>
          </div>

          <div className={styles.workflow}>
            <h1>GitHub</h1>
            <p>Tool</p>
          </div>

          <div className={styles.workflow}>
            <h1>VS CODE</h1>
            <p>Tool</p>
          </div>

          <div className={styles.workflow}>
            <h1>NPM</h1>
            <p>Tool</p>
          </div>

          <div className={styles.workflow}>
            <h1>Vite</h1>
            <p>Tool</p>
          </div>

          <div className={styles.workflow}>
            <h1>Figma</h1>
            <p>Tool</p>
          </div>

          <div className={styles.workflow}>
            <h1>Vercel</h1>
            <p>Tool</p>
          </div>

          <div className={styles.workflow}>
            <h1>CloudFare</h1>
            <p>Tool</p>
          </div>
        </article>

        <article className={styles.conceptContainer}>
          <div>
            <h2 className={styles.dev}>Development Concepts</h2>
            <ul className={styles.concept}>
              <li>Responsive Web Design</li>
              <li>CSS Flexbox & Grid</li>
              <li>React Components & Props</li>
              <li>React Hooks</li>
              <li>React Router</li>
              <li>API Integration</li>
              <li>Version Control</li>
            </ul>
          </div>

          <div>
            <h2 className={styles.beyond}>Beyond the code</h2>
            <ul className={styles.concept}>
              <li>Problem Solving</li>
              <li>Teamwork</li>
              <li>Adaptability</li>
              <li>Continuous Learning</li>
              <li>Communication</li>
              <li>Creativity</li>
              <li>Initiative</li>
            </ul>
          </div>
        </article>
      </section>

      <section className={styles.journey}>
        <div className={styles.journeyHeader}>
          <span className={styles.sectionTag}>MY JOURNEY</span>
          <h2>
            My Learning <span>Timeline</span>
          </h2>
          <p>
            Every step has taught me something new. Here's how my journey into
            web development has evolved coming far.
          </p>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>

            <div className={styles.timelineDate}>01</div>

            <div className={styles.timelineCard}>
              <span className={styles.timelineNumber}>I</span>
              <h3 className={styles.milestone}>The Beginning.</h3>
              <p>
                I discovered web development and started learning the basics and
                fundamentals of how websites are built.
              </p>
              <span className={styles.timelineTech}>Getting started</span>
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>

            <div className={styles.timelineDate}>02</div>

            <div className={styles.timelineCard}>
              <span className={styles.timelineNumber}>II</span>
              <h3 className={styles.milestone}>HTML & CSS.</h3>
              <p>
                I learned how to structure web pages and style them into
                responsive, visually appealing interfaces.
              </p>
              <span className={styles.timelineTech}>HTML · CSS</span>
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>

            <div className={styles.timelineDate}>03</div>

            <div className={styles.timelineCard}>
              <span className={styles.timelineNumber}>III</span>
              <h3 className={styles.milestone}>JavaScript.</h3>
              <p>
                I moved into programming fundamentals, learning how to make
                websites interactive and dynamic.
              </p>
              <span className={styles.timelineTech}>JavaScript · DOM</span>
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>

            <div className={styles.timelineDate}>04</div>

            <div className={styles.timelineCard}>
              <span className={styles.timelineNumber}>IV</span>
              <h3 className={styles.milestone}>React.</h3>
              <p>
                I maneuvered into learning React, exploring components, props,
                state, hooks, and building reusable interfaces.
              </p>
              <p>PS: I built my portfolio with React.</p>
              <span className={styles.timelineTech}>React · React Router</span>
            </div>
          </div>

          <div className={styles.timelineItem}>
            <div className={styles.timelineDot}></div>

            <div className={styles.timelineDate}>NOW</div>

            <div className={styles.timelineCard}>
              <span className={styles.timelineNumber}>V</span>
              <h3 className={styles.milestone}>Python.</h3>
              <p>
                I started learning Python to strengthen my development skills,
                building personal projects, and working towards becoming a
                well-rounded software developer.
              </p>
              <span className={styles.timelineTech}>
                Python · Programming Fundamentals
              </span>
            </div>

            <div className={styles.timelineDate}>What's Next?</div>

            <div className={styles.timelineCard}>
              <span className={styles.timelineNumber}>VI</span>
              <h3 className={styles.milestone}>Building & Growing.</h3>
              <p>
                TypeScript, backend development, databases, and deeper software
                engineering knowledge.
              </p>
              <span className={styles.timelineTech}>
                Projects · Continuous Learning
              </span>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Skills;
