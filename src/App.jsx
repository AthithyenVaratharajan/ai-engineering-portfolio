
import "./App.css";

const featuredProjects = [
  {
    number: "01",
    name: "Reality Academy",
    subtitle: "Mobile AI Coach",
    category: "MULTIMODAL AI · COMPUTER VISION",
    description:
      "An AI-powered learning companion designed to help people master real-world skills. Combines camera-based visual understanding with conversational AI coaching.",
    technologies: ["React Native", "Expo", "Gemini Live", "Node.js", "WebSockets"],
    status: "IN DEVELOPMENT",
    private: true,
    repository: "https://github.com/AthithyenVaratharajan/reality-academy-app",
  },
  {
    number: "02",
    name: "Reality Academy",
    subtitle: "Spatial Experience",
    category: "SPATIAL COMPUTING · WEBXR",
    description:
      "An experimental immersive 3D learning environment exploring spatial interfaces and interactive virtual experiences.",
    technologies: ["Three.js", "WebXR", "Meta Immersive Web SDK", "JavaScript"],
    status: "INTERACTIVE PROTOTYPE",
    link: "https://reality-academy-beige.vercel.app/",
  },
];

const otherProjects = [
  {
    number: "03",
    name: "Google Clone",
    description: "A web project recreating the Google search experience.",
    link: "https://clone-966a7.web.app/",
    tech: "Web Development",
  },
  {
    number: "04",
    name: "Facebook Clone",
    description: "A social media interface recreation inspired by Facebook.",
    link: "https://social-media-app-cbee8.web.app/",
    tech: "Web Development",
  },
  {
    number: "05",
    name: "Amazon Clone",
    description: "An e-commerce interface recreation inspired by Amazon.",
    link: "https://clone-63f62.web.app/",
    tech: "Web Development",
  },
  {
    number: "06",
    name: "Netflix Clone",
    description: "A streaming platform interface recreation inspired by Netflix.",
    link: "https://netflix-build-f0566.web.app/",
    tech: "Web Development",
  },
  {
    number: "07",
    name: "Netflix 2.0 Clone",
    description: "A second streaming platform recreation and interface experiment.",
    link: "https://netflix-clone-a99e7.web.app/",
    tech: "Web Development",
  },
  {
    number: "08",
    name: "Grocery Ecommerce App",
    description: "A grocery e-commerce application built around CRUD functionality.",
    link: "https://frontend-two-rho-15.vercel.app/",
    tech: "E-commerce · CRUD",
  },
];

function ProjectLink({ href, children }) {
  return (
    <a className="project-link" href={href} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

function App() {
  return (
    <main>
      <nav className="navbar">
        <a className="logo" href="#home">AV<span>.</span></a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="availability" href="#contact">
          <span /> Open to opportunities
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">SOFTWARE ENGINEERING · AI · SPATIAL COMPUTING</p>
          <h1>
            Building software
            <br />
            for an <span>intelligent</span>
            <br />
            world.
          </h1>
          <p className="hero-description">
            I explore the intersection of artificial intelligence,
            computer vision, and immersive technology — building software
            that connects intelligence with the real world.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#work">Explore my work <span>↓</span></a>
            <a className="secondary-button" href="#about">A little about me ↗</a>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract digital spatial visualization">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core">
            <span>AI</span>
          </div>
          <div className="art-label label-one">VISION</div>
          <div className="art-label label-two">INTELLIGENCE</div>
          <div className="art-label label-three">SPATIAL</div>
          <div className="art-cross">✳</div>
        </div>

        <div className="hero-footer">
          <span>BASED IN CANADA</span>
          <span>SCROLL TO EXPLORE ↓</span>
          <span>PORTFOLIO · 2026</span>
        </div>
      </section>

      <section className="work-section section" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SELECTED WORK / 2026</p>
            <h2>Building what’s next.</h2>
          </div>
          <p className="section-intro">
            Experiments and projects across AI, spatial computing,
            and software engineering.
          </p>
        </div>

        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <article className="featured-card" key={project.number}>
              <div className="project-visual">
                <span className="visual-number">{project.number}</span>
                <div className="visual-orbit">
                  <div className="visual-core">
                    {project.number === "01" ? "AI" : "3D"}
                  </div>
                </div>
                <span className="visual-category">{project.category}</span>
              </div>
              <div className="project-details">
                <div className="project-meta">
                  <span>{project.category}</span>
                  <span className="status">{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <h4>{project.subtitle}</h4>
                <p>{project.description}</p>
                <div className="tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                

                <div className="project-bottom">
  {project.private ? (
    <div className="mobile-downloads">

      <a
        className="mobile-platform-button"
        href="https://github.com/AthithyenVaratharajan/ai-engineering-portfolio/releases/download/v1.0.0/Reality-Academy-Android.apk"
        
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M17.6 9.48 19.44 6.3a.5.5 0 0 0-.87-.5l-1.87 3.24a11.2 11.2 0 0 0-5.4-1.3c-1.97 0-3.83.47-5.4 1.3L4.03 5.8a.5.5 0 0 0-.87.5L5 9.48C2.13 11.05.3 13.76 0 17h24c-.3-3.24-2.13-5.95-6.4-7.52ZM7 14.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
          />
        </svg>
        <span>
          <strong>Download for Android</strong>
          <small>APK · Direct download</small>
        </span>
      </a>

      <a
        className="mobile-platform-button"
        href="https://c-athithyen-zsxz5m-my0hn3xvxduf3iat.on.expo.app"
        target="_blank"
        rel="noreferrer"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M16.37 12.16c.02 2.08 1.82 2.77 1.84 2.78-.02.05-.29 1.02-.95 2.02-.57.87-1.16 1.73-2.1 1.75-.92.02-1.22-.56-2.28-.56-1.06 0-1.4.54-2.26.58-.9.03-1.58-.94-2.16-1.8-1.18-1.72-2.08-4.86-.87-6.98.6-1.05 1.68-1.71 2.85-1.73.9-.02 1.75.61 2.28.61.53 0 1.53-.75 2.58-.64.44.02 1.68.18 2.48 1.34-.06.04-1.48.87-1.47 2.63ZM14.68 6.9c.48-.58.8-1.39.71-2.2-.69.03-1.53.46-2.03 1.04-.45.52-.84 1.34-.73 2.13.77.06 1.57-.39 2.05-.97Z"
          />
        </svg>
        <span>
          <strong>Try on iPhone</strong>
          <small>Free Expo Go · Live demo</small>
        </span>
      </a>

      <div className="mobile-source">
        <ProjectLink href={project.repository}>
          View source code
        </ProjectLink>
      </div>

    </div>
  ) : (
    <ProjectLink href={project.link}>Explore project</ProjectLink>
  )}
  <span className="project-number">{project.number}</span>
</div>


              </div>
            </article>
          ))}
        </div>

        <div className="other-heading">
          <div>
            <p className="eyebrow">MORE PROJECTS</p>
            <h2>Other engineering work.</h2>
          </div>
          <span className="project-count">06 PROJECTS</span>
        </div>

        <div className="other-grid">
          {otherProjects.map((project) => (
            <article className="other-card" key={project.number}>
              <div className="other-card-top">
                <span>{project.number} / 08</span>
                <span className="other-icon">↗</span>
              </div>
              <p className="other-tech">{project.tech}</p>
              <h3>{project.name}</h3>
              <p className="other-description">{project.description}</p>
              <ProjectLink href={project.link}>View live project</ProjectLink>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section section" id="about">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h2>
          Curious about how
          <br />
          <span>technology sees</span> the world.
        </h2>
        <p className="about-description">
          I'm a computer engineering student and software developer
          interested in building intelligent systems. My interests include
          multimodal AI, computer vision, spatial computing, and the
          next generation of human-computer interaction.
        </p>
        <div className="interest-list">
          <span>Artificial Intelligence</span>
          <span>Computer Vision</span>
          <span>Multimodal Systems</span>
          <span>Spatial Computing</span>
          <span>Full-Stack Development</span>
        </div>
      </section>

      <footer className="footer section" id="contact">
        <p className="eyebrow">HAVE SOMETHING INTERESTING IN MIND?</p>
        <h2>Let's build something<br /><span>meaningful.</span></h2>
        <div className="hero-actions">
  <a
    className="primary-button"
    href="mailto:athithyensv@gmail.com"
  >
    Get in touch ↗
  </a>

  <a
    className="secondary-button"
    href="https://github.com/athithyenvaratharajan"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>

  <a
    className="secondary-button"
    href="https://www.linkedin.com/in/athithyen-varatharajan-a10231260/"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn ↗
  </a>
</div>

<p className="contact-email">athithyensv@gmail.com</p>
        <div className="footer-bottom">
          <a className="logo" href="#home">AV<span>.</span></a>
          <span>DESIGNED & BUILT WITH CURIOSITY.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default App;


