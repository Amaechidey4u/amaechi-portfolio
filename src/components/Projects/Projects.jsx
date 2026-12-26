import styles from "./Projects.module.css";
import PIXORA from "../../assets/PIXORA.png"
import SHOPSPHERE from "../../assets/SHOPSPHERE.png"
import CINESCOPE from "../../assets/CINESCOPE.png"

const projects = [
  {
    id: 1,
    number: "01",
    title: "CineScope",
    category: "MOVIE DISCOVERY PLATFORM",
    description:
      "A cinematic movie discovery platform that allows users to explore trending movies, browse genres, search for titles, and manage a personalized watchlist.",
    technologies: ["HTML", "CSS", "JavaScript", "TMDB API"],
    image: CINESCOPE,
    liveLink: "https://https://cinescopehq.vercel.app",
    githubLink: "https://github.com/Amaechidey4u/CineScope",
  },
  {
    id: 2,
    number: "02",
    title: "PIXORA",
    category: "PHOTOGRAPHY DISCOVERY PLATFORM",
    description:
      "An image discovery platform powered by the Unsplash API, allowing users to explore, search, preview, and download high-quality images.",
    technologies: ["HTML", "CSS", "JavaScript", "Unsplash API"],
    image: PIXORA,
    liveLink: "https://pixora-visuals.vercel.app",
    githubLink: "https://github.com/Amaechidey4u/PIXORA",
  },
  {
    id: 3,
    number: "03",
    title: "ShopSphere",
    category: "E-COMMERCE APPLICATION",
    description:
      "A modern e-commerce frontend application featuring product discovery, category filtering, shopping cart management, wishlist functionality, and a streamlined checkout experience.",
    technologies: ["React", "CSS Modules", "React Router", "DummyJSON"],
    image: SHOPSPHERE,
    liveLink: "https://shopsphere-marketplace.netlify.app",
    githubLink: "https://github.com/Amaechidey4u/ShopSphere",
  },
];

function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.projectsContainer}>
        
        <div className={styles.sectionHeader}>
          <p className={styles.sectionLabel}>SELECTED WORK</p>

          <h2 className={styles.sectionTitle}>
            My <span>Projects.</span>
          </h2>

          <p className={styles.sectionDescription}>
            A collection of projects built to explore ideas, solve problems, and
            create meaningful digital experiences.
          </p>
        </div>

       
        <div className={styles.projectsGrid}>
          {projects.map((project) => (
            <article key={project.id} className={styles.projectCard}>
            
              <div className={styles.projectImageWrapper}>
                <img
                  src={project.image}
                  alt={`${project.title} website preview`}
                  className={styles.projectImage}
                  loading="lazy"
                />

                <span className={styles.projectNumber}>{project.number}</span>
              </div>

              
              <div className={styles.projectContent}>
                <p className={styles.projectCategory}>{project.category}</p>

                <h3 className={styles.projectTitle}>{project.title}</h3>

                <p className={styles.projectDescription}>
                  {project.description}
                </p>

              
                <div className={styles.technologies}>
                  {project.technologies.map((technology) => (
                    <span key={technology} className={styles.technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                <div className={styles.projectLinks}>
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.liveLink}
                  >
                    Live Demo <span>↗</span>
                  </a>

                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.githubLink}
                  >
                    GitHub <span>↗</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
