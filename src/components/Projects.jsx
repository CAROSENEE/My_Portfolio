import { useState } from "react";
import "./Projects.css";

const projects = [
  {
    id: "01",
    title: "VantaSight",
    category: "COMPUTER VISION",
    description:
      "An offline computer-vision research prototype for recorded FPS footage, exploring person detection, temporary tracking, body-region estimates, crosshair distance, and evaluation tools.",
    tech: ["Python", "Computer Vision", "OpenCV", "Analytics"],
    github: "https://github.com/CAROSENEE/VantaSight",
    featured: true,
  },
  {
    id: "02",
    title: "CyberShield-AI",
    category: "PHISHING DETECTION",
    description:
      "A full-stack phishing URL analysis platform with a React security console and FastAPI backend, transparent risk scoring, scan history, and PDF reports.",
    tech: ["React", "FastAPI", "Python", "Machine Learning"],
    github: "https://github.com/CAROSENEE/CyberShield-AI",
    featured: true,
  },
  {
    id: "03",
    title: "StudyMate",
    category: "STUDY ASSISTANT",
    description:
      "A mobile-first study assistant for planning, course materials, coursework, quizzes, peer communication, and academic progress, with a web app, Node.js API, Supabase, and Android build.",
    tech: ["React", "Node.js", "Supabase", "PostgreSQL", "Capacitor"],
    github: "https://github.com/CAROSENEE/StudyMate",
    featured: true,
  },
  {
    id: "04",
    title: "NetSentry-AI",
    category: "NETWORK SECURITY",
    description:
      "A defensive network-traffic analysis platform for PCAP files and authorized passive monitoring, with explained alerts, analytics, PDF reports, and an admin console.",
    tech: ["Python", "Network Security", "PCAP", "Threat Detection"],
    github: "https://github.com/CAROSENEE/NetSentry-AI",
  },
  {
    id: "05",
    title: "SecureVault",
    category: "PASSWORD MANAGER",
    description:
      "A self-hosted password manager with encrypted storage, account security, password generation and strength feedback, and a searchable personal vault.",
    tech: ["React", "FastAPI", "SQLite", "Encryption"],
    github: "https://github.com/CAROSENEE/SecureVault",
  },
  {
    id: "06",
    title: "Student-Result-Portal",
    category: "WEB APPLICATION",
    description:
      "A Laravel application for managing student profiles and course results, with an authenticated dashboard, academic statistics, grade distribution, and CRUD workflows.",
    tech: ["Laravel", "PHP", "MySQL", "JavaScript"],
    github: "https://github.com/CAROSENEE/Student-Result-Portal",
  },
  {
    id: "07",
    title: "Campuseats",
    category: "WEB APPLICATION",
    description:
      "A campus food-ordering frontend for restaurant discovery, food selection, cart management, checkout, and order tracking.",
    tech: ["React", "Vite", "JavaScript", "Context API", "CSS"],
    github: "https://github.com/CAROSENEE/Campuseats",
  },
  {
    id: "08",
    title: "My_Portfolio",
    category: "PERSONAL PORTFOLIO",
    description:
      "A personal portfolio presenting projects, technical interests, research areas, and contact information.",
    tech: ["React", "Vite", "JavaScript", "CSS"],
    github: "https://github.com/CAROSENEE/My_Portfolio",
  },
  {
    id: "09",
    title: "Spiking-Neural-Networks-SNN",
    category: "LEARNING REPOSITORY",
    description:
      "A hands-on learning path through Python and NumPy fundamentals, LIF neurons, Brian2, synapses, STDP, network behavior, and an MNIST project.",
    tech: ["Python", "NumPy", "Brian2", "Neural Networks"],
    github: "https://github.com/CAROSENEE/Spiking-Neural-Networks-SNN",
  },
  {
    id: "10",
    title: "Rubik-s-Cube-Solver",
    category: "PYTHON PROJECT",
    description:
      "A Python project that reads six cube photos and produces a solving sequence, designed to work with a different cube on each run.",
    tech: ["Python", "Computer Vision", "Algorithms"],
    github: "https://github.com/CAROSENEE/Rubik-s-Cube-Solver",
  },
  {
    id: "11",
    title: "Mira's Birthday",
    category: "WEB APPLICATION",
    description:
      "A Laravel-powered birthday gallery with a coverflow presentation that discovers and serves images from the gallery folder.",
    tech: ["Laravel", "PHP", "JavaScript"],
    github: "https://github.com/CAROSENEE/MIRA",
  },
  {
    id: "12",
    title: "Emergency-Blood-Finder-Application",
    category: "APPLICATION",
    description:
      "A Java application focused on connecting people with blood donors and supporting emergency blood-search workflows.",
    tech: ["Java"],
    github: "https://github.com/CAROSENEE/Emergency-Blood-Finder-Application",
  },
  {
    id: "13",
    title: "Web-Engineering",
    category: "WEB DEVELOPMENT",
    description:
      "A repository for web-engineering coursework, practice, and development work.",
    tech: ["Web Development", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/CAROSENEE/Web-Engineering",
  },
  {
    id: "14",
    title: "Cyber_Security-Tools",
    category: "CYBER SECURITY",
    description:
      "A repository for cybersecurity tools and related programming practice.",
    tech: ["Cyber Security", "Python", "Security Tools"],
    github: "https://github.com/CAROSENEE/Cyber_Security-Tools",
  },
  {
    id: "15",
    title: "Spear-Phishing",
    category: "SECURITY CASE STUDY",
    description:
      "A research case study of the 2016 Bangladesh Bank heist and how targeted phishing, malware, and compromised financial systems were connected.",
    tech: ["Phishing Research", "Incident Analysis", "Cyber Security"],
    github: "https://github.com/CAROSENEE/Spear-Phishing",
  },
  {
    id: "16",
    title: "Types-of-Malware",
    category: "SECURITY LEARNING",
    description:
      "Defensive learning notes on 12 malware types, covering behavior, warning signs, risks, prevention, response, and further reading.",
    tech: ["Cyber Security", "Threat Research", "Documentation"],
    github: "https://github.com/CAROSENEE/Types-of-Malware",
  },
  {
    id: "17",
    title: "C99_C",
    category: "PROGRAMMING REPOSITORY",
    description:
      "A repository for C programming practice and code examples.",
    tech: ["C", "Programming"],
    github: "https://github.com/CAROSENEE/C99_C",
  },
  {
    id: "18",
    title: "C_Plus",
    category: "PROGRAMMING REPOSITORY",
    description:
      "A repository for C++ programming practice and code examples.",
    tech: ["C++", "Programming"],
    github: "https://github.com/CAROSENEE/C_Plus",
  },
  {
    id: "19",
    title: "Python",
    category: "PROGRAMMING REPOSITORY",
    description:
      "A collection of Python programming practice and learning work.",
    tech: ["Python", "Programming"],
    github: "https://github.com/CAROSENEE/Python",
  },
  {
    id: "20",
    title: "Database-Management-System",
    category: "DATABASE LEARNING",
    description:
      "A repository for database management system study and practice.",
    tech: ["Database", "SQL", "DBMS"],
    github: "https://github.com/CAROSENEE/Database-Management-System",
  },
  {
    id: "21",
    title: "Microprocessor-Microcontroller-And-Embedded-System",
    category: "EMBEDDED SYSTEMS",
    description:
      "A repository for learning and coursework related to microprocessors, microcontrollers, and embedded systems.",
    tech: ["Microprocessors", "Microcontrollers", "Embedded Systems"],
    github: "https://github.com/CAROSENEE/Microprocessor-Microcontroller-And-Embedded-System",
  },
  {
    id: "22",
    title: "JavaScript",
    category: "PROGRAMMING REPOSITORY",
    description:
      "A collection of JavaScript programming practice and learning work.",
    tech: ["JavaScript", "Programming"],
    github: "https://github.com/CAROSENEE/JavaScript",
  },
  {
    id: "23",
    title: "BATCH-Command_.bat",
    category: "SYSTEM EXPERIMENT",
    description:
      "Windows batch scripting lessons covering command-line fundamentals, file and system operations, automation, networking, and defensive security concepts.",
    tech: ["Batch", "Windows CLI", "PowerShell"],
    github: "https://github.com/CAROSENEE/BATCH-Command_.bat",
  },
  {
    id: "24",
    title: "canvas-playground",
    category: "CANVAS EXPERIMENTS",
    description:
      "A playground repository for experimenting with browser canvas and interactive graphics.",
    tech: ["JavaScript", "HTML Canvas", "Web Development"],
    github: "https://github.com/CAROSENEE/canvas-playground",
  },
  {
    id: "25",
    title: "block-by-block",
    category: "BLOCKCHAIN LEARNING",
    description:
      "A structured blockchain engineering learning roadmap focused on understanding, implementing, experimenting, and building with Python and Solidity.",
    tech: ["Blockchain", "Python", "Solidity"],
    github: "https://github.com/CAROSENEE/block-by-block",
  },
  {
    id: "26",
    title: "CAROSENEE",
    category: "GITHUB PROFILE",
    description:
      "The GitHub profile and public repository collection for CAROSENEE.",
    tech: ["GitHub", "Open Source"],
    github: "https://github.com/CAROSENEE",
  },
];

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 7);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">
        <div className="section-label">
          <span>03</span>
          PROJECT VAULT
        </div>

        <div className="projects-header">
          <div>
            <p className="projects-kicker">MISSION_ARCHIVE</p>
            <h2>
              Things I
              <br />
              <span>built.</span>
            </h2>
          </div>

          <div className="projects-header-copy">
            <p>
              A collection of applications, security tools, research experiments,
              and learning projects from my development journey.
            </p>
            <span className="vault-status">
              <span className="vault-dot"></span>
              VAULT ACCESS: GRANTED
            </span>
          </div>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              className={`project-card ${project.featured ? "project-featured" : ""}`}
              key={project.id}
            >
              <div className="project-top">
                <span className="project-number">{project.id}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <div className="project-main">
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>

              <div className="project-footer">
                <span className="project-state">
                  <span></span>
                  PROJECT REPOSITORY
                </span>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  VIEW REPOSITORY
                  <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="projects-note">
          <span className="note-mark">+</span>
          <p>
            Showing {visibleProjects.length} of {projects.length} projects.
            <br />
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              aria-expanded={showAll}
              style={{ background: "none", border: 0, padding: 0, color: "inherit", font: "inherit", cursor: "pointer", textDecoration: "underline" }}
            >
              {showAll ? "Show fewer projects" : "Expand to show all projects"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
