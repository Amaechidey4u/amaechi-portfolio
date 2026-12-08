import { useState } from "react";
import styles from "./Main.module.css";
import photo from "../../assets/PORTRAIT.png";
import port from "../../assets/PORTFOLIO IMG.jpg";
import copy from "../../assets/ic--baseline-copyright.svg";
import arrow from "../../assets/akar-icons--arrow-up-right.svg";
import BGK from "../../assets/BGK_Emblem_Replica.png";
import logo from "../../assets/logo-refined (1).svg";
import right from "../../assets/basil--arrow-right-outline (1).svg";
import fluent from "../../assets/fluent--code-circle-32-regular.svg";
import grad from "../../assets/energy-icons--graduation-cap-20.svg";
import users from "../../assets/fa7-solid--users.svg";
import zap from "../../assets/catppuccin--zap.svg";
import HTML from "../../assets/material-icon-theme--html.svg";
import CSS from "../../assets/skill-icons--css.svg";
import JAVASCRIPT from "../../assets/logos--javascript.svg";
import GIT from "../../assets/devicon--git.svg";
import GITHUB from "../../assets/akar-icons--github-fill.svg";
import REACT from "../../assets/devicon--react-wordmark.svg";
import linkedin from "../../assets/linkedin-svgrepo-com.svg";
import email from "../../assets/email-download-svgrepo-com.svg";
import whatsapp from "../../assets/whatsapp-svgrepo-com.svg";
import X from "../../assets/bi--twitter-x.svg";
import IN from "../../assets/linkedin-svgrepo-com (1).svg";

const Main = () => {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResult("");

    const formData = new FormData(event.target);

    formData.append("access_key", "bfba8505-0148-439a-a300-39321f3648d6");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Message sent successfully! I'll get back to you soon.");
        event.target.reset();
      } else {
        setResult("Something went wrong. Please try again.");
      }
    } catch (error) {
      setResult("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className={styles.maIN}>
        <section className={styles.setUP}>
          <div className={styles.closer}>
            <h1 className={styles.content}>AMAECHI</h1>
          </div>
          <div className={styles.container}>
            <img className={styles.portrait} src={photo} alt="PAUL'S IMG" />
          </div>

          <div className={styles.post}>
            <p>
              I turn ideas into interactive <br /> and responsive web
              experiences,
              <br /> i'm passionate about clean code, <br /> great design and
              continuous learning...
            </p>
          </div>

          <div className={styles.above}>
            <p>
              I turn ideas into interactive <br /> and responsive web <br />
              experiences, i'm passionate <br /> about clean code, great design{" "}
              <br /> and continuous learning...
            </p>
          </div>

          <div className={styles.build}>
            <article>
              <h1>Build</h1>
              <h1>Create</h1>
              <h1>Grow</h1>
            </article>
          </div>

          <div className={styles.holding}>
            <article className={styles.bvn}>
              <h2 className={styles.year}>
                <img src={copy} alt="" className={styles.copyright} />
                2026
              </h2>
              <h1 className={styles.rename}>AMAECHI</h1>
            </article>

            <article>
              <a
                className={styles.secondArticle}
                aria-label="Linkedin"
                title="Linkedin"
                href="https://www.linkedin.com/in/amaechi-paul-b772bb3a9/"
              >
                <img
                  className={styles.MyImg}
                  src={port}
                  alt="Paul LinkedIn Profile"
                />
                <nav className={styles.front}>
                  <p className={styles.talk}>Let's talk</p>
                  <h3 className={styles.btn}>Amaechi</h3>
                  <p className={styles.brn}>FRONTEND DEVELOPER</p>
                </nav>
                <img
                  className={styles.arrowLink}
                  src={linkedin}
                  alt="paul linkedin"
                  aria-label="Linkedin"
                  title="Linkedin"
                />
              </a>
            </article>
          </div>
        </section>

        <section>
          <div className={styles.lilAbout}>
            <article className={styles.dev}>
              <section className={styles.child}>
                <h2 className={styles.mess}>HELLO, I'M</h2>
                <h1 className={styles.paulo}>
                  AMAECHI <span className={styles.paulos}>PAUL .</span>
                </h1>
                <h3 className={styles.job}>Frontend Developer .</h3>
                <p className={styles.strong}>
                  With a strong interest in building visually appealing, <br />{" "}
                  functional and user-friendly web applications, <br /> i enjoy
                  solving problems, learning new technologies, <br /> and
                  turning ideas into real projects.
                </p>
              </section>
              <h4 className={styles.more}>
                More about me{" "}
                <span>
                  <img src={right} alt="" className={styles.right} />
                </span>
              </h4>
            </article>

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
                <img
                  src={grad}
                  alt=""
                  className={`${styles.IMGs} ${styles.gradual}`}
                />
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
            </div>
          </div>
        </section>

        <section className={styles.academyHolder}>
          <article>
            <h1 className={styles.academy}>TRUSTED BY THESE BRANDS.</h1>
            <div className={styles.trust}>
              {" "}
              <h4 className={styles.deBrain}>DE'BRAINS TECH INSTITUTION</h4>
              <div className={styles.deBrainLogoHolder}>
                <img src={logo} alt="DE'BRAINS ICON" className={styles.deb} />
              </div>
            </div>
            <div className={styles.kiddies}>
              <h4 className={styles.gem}>
                BLOOMING GEMS KIDDIES <br /> ACADEMY
              </h4>

              <div className={styles.bloomLogoHolder}>
                <img
                  src={BGK}
                  alt="BLOOMING GEM'S ICON"
                  className={styles.bloom}
                />
              </div>
            </div>
          </article>
        </section>
        <section>
          <div className={styles.skillsSection}>
            <h1>TECHNOLOGIES I WORK WITH</h1>
            <div className={styles.skillHolder}>
              <div
                className={styles.skillsParent}
                aria-label="HTML"
                title="HTML"
              >
                <div>
                  <img src={HTML} alt="html" className={styles.SKILL} />
                  <div className={styles.html}>HTML</div>
                </div>
              </div>

              <div className={styles.skillsParent} aria-label="CSS" title="CSS">
                <div>
                  <img src={CSS} alt="css" className={styles.SKILL} />
                  <div className={styles.css}>CSS</div>
                </div>
              </div>

              <div
                className={styles.skillsParent}
                aria-label="JAVASCRIPT"
                title="JAVASCRIPT"
              >
                <div>
                  <img
                    src={JAVASCRIPT}
                    alt="javascript"
                    className={styles.SKILL}
                  />
                  <div className={styles.javascript}>JAVASCRIPT</div>
                </div>
              </div>

              <div className={styles.skillsParent} aria-label="GIT" title="GIT">
                <div>
                  <img src={GIT} alt="git" className={styles.SKILL} />
                  <div className={styles.git}>GIT</div>
                </div>
              </div>

              <div
                className={styles.skillsParent}
                aria-label="GITHUB"
                title="GITHUB"
              >
                <div className={styles.githubParent}>
                  <img src={GITHUB} alt="github" className={styles.SKILL} />
                  <div className={styles.github}>GITHUB</div>
                </div>
              </div>

              <div
                className={styles.skillsParent}
                aria-label="REACT"
                title="REACT"
              >
                <div>
                  <img src={REACT} alt="react" className={styles.SKILL} />
                  <div className={styles.react}>REACT</div>
                </div>
              </div>
            </div>
          </div>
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
                  I discovered web development and started learning the basics
                  and fundamentals of how websites are built.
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
                <span className={styles.timelineTech}>
                  React · React Router
                </span>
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

              <div className={`${styles.timelineDate} ${styles.nextjs}`}>What's Next...?</div>

              <div className={styles.timelineCard}>
                <span className={styles.timelineNumber}>VI</span>
                <h3 className={styles.milestone}>Building & Growing.</h3>
                <p>
                  TypeScript, backend development, databases, and deeper
                  software engineering knowledge.
                </p>
                <span className={styles.timelineTech}>
                  Projects · Continuous Learning
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.contactSection}>
          <div>
            <div>
              <h1 className={styles.heroContact}>CONTACT ME.</h1>
              <h2 className={styles.contactSemi}>
                Let's build something exceptional.
              </h2>
              <p className={styles.contactP}>
                Have an idea, opportunity, or project in mind? i'd <br /> love
                to hear from you, get in touch using the below <br /> channels,
                and i'll get back as soon as possible.
              </p>
            </div>
            <div className={styles.contactChild}>
              <article>
                <a
                  className={styles.socialHolder}
                  href="Mailto:paulamaechi.text.me@gmail.com"
                >
                  <div className={styles.imgCon}>
                    {" "}
                    <img
                      className={styles.contactImg}
                      src={email}
                      alt=""
                      aria-label="Email"
                      title="Email"
                    />
                  </div>
                  <div className={styles.socialInfo}>
                    <p>EMAIL</p>
                    <p>paulamaechi.text.me@gmail.com</p>
                  </div>
                </a>

                <a
                  className={styles.socialHolder}
                  href="https://www.linkedin.com/in/amaechi-paul-b772bb3a9/"
                >
                  <div className={styles.imgCon}>
                    <img
                      className={styles.contactLink}
                      src={IN}
                      alt=""
                      aria-label="in"
                      title="in"
                    />
                  </div>
                  <div className={styles.socialInfo}>
                    <p>LINKEDIN</p>
                    <p>Amaechi Paul</p>
                  </div>
                </a>

                <a
                  className={styles.socialHolder}
                  href="https://wa.me/2348145696307"
                >
                  <div className={styles.imgCont}>
                    <img
                      className={styles.contactWah}
                      src={whatsapp}
                      alt=""
                      aria-label="WhatsApp"
                      title="WhatsApp"
                    />
                  </div>
                  <div className={styles.socialInfo}>
                    <p>WHATSAPP</p>
                    <p>08145696307</p>
                  </div>
                </a>

                <a className={styles.twitter} href="https://x.com/1bigFamous">
                  <div className={styles.imgCon}>
                    <img
                      className={styles.contactX}
                      src={X}
                      alt=""
                      aria-label="X"
                      title="X"
                    />
                  </div>
                  <div className={styles.socialInfo}>
                    <p>TWITTER</p>
                    <p>@1bigFamous</p>
                  </div>
                </a>
              </article>

              <article className={styles.formContainer}>
                <form className={styles.contactForm} onSubmit={onSubmit}>
                  <div className={styles.inputGroup}>
                    <label htmlFor="name">Name</label>
                    <input
                      className={styles.inputForm}
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="email">Email</label>
                    <input
                      className={styles.inputForm}
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Example@gmail.com"
                      required
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="subject">Subject</label>
                    <input
                      className={styles.inputForm}
                      type="text"
                      id="subject"
                      name="subject"
                      placeholder="Project enquiry"
                      required
                    />
                  </div>

                  <div className={styles.inputGroup}>
                    <label htmlFor="message">Message</label>
                    <textarea
                      name="message"
                      id="message"
                      placeholder="Write your message..."
                      rows={6}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className={styles.submit}
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send message"}
                  </button>

                  {result && (
                    <p
                      className={styles.formMessage}
                      role="status"
                      aria-live="polite"
                    >
                      {result}
                    </p>
                  )}
                </form>
              </article>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Main;
