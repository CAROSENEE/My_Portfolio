import { useState } from "react";
import "./Projects.css";

const projects = [
  {
    id: "01",
    title: "StudyMate",
    category: "STUDY ASSISTANT",
    description:
      "A mobile-first study assistant for planning, course materials, coursework, quizzes, peer communication, and academic progress, with a web app, Node.js API, Supabase, and Android build.",
    tech: ["React", "Node.js", "Supabase", "PostgreSQL", "Capacitor"],
    github: "https://github.com/CAROSENEE/StudyMate",
    featured: true,
  },
  {
    id: "02",
    title: "NetSentry AI",
    category: "NETWORK SECURITY",
    description:
      "A defensive network-traffic analysis platform for PCAP files and authorized passive monitoring, with explained alerts, analytics, alert management, PDF reports, and an admin console.",
    tech: ["Python", "Network Security", "PCAP", "Threat Detection"],
    github: "https://github.com/CAROSENEE/NetSentry-AI",
    featured: true,
  },
  {
    id: "03",
    title: "CyberShield AI",
    category: "PHISHING DETECTION",
    description:
      "A full-stack phishing URL analysis platform with a React security console and FastAPI backend, transparent risk scoring, scan history, and PDF reports.",
    tech: ["React", "FastAPI", "Python", "Machine Learning"],
    github: "https://github.com/CAROSENEE/CyberShield-AI",
    featured: true,
  },
  {
    id: "04",
    title: "SecureVault",
    category: "PASSWORD MANAGER",
    description:
      "A self-hosted password manager with encrypted storage, account security, password generation and strength feedback, and a searchable personal vault.",
    tech: ["React", "FastAPI", "SQLite", "Encryption"],
    github: "https://github.com/CAROSENEE/SecureVault",
    featured: false,
  },
  {
    id: "05",
    title: "Student Result Portal",
    category: "WEB APPLICATION",
    description:
      "A Laravel application for managing student profiles and course results, with an authenticated dashboard, academic statistics, grade distribution, and CRUD workflows.",
    tech: ["Laravel", "PHP", "MySQL", "JavaScript"],
    github: "https://github.com/CAROSENEE/Student-Result-Portal",
    featured: false,
  },
  {
    id: "06",
    title: "VantaSight",
    category: "COMPUTER VISION",
    description:
      "An offline computer-vision research prototype for recorded FPS footage, exploring person detection, temporary tracking, body-region estimates, crosshair distance, and evaluation tools.",
    tech: ["Python", "Computer Vision", "OpenCV", "Analytics"],
    github: "https://github.com/CAROSENEE/VantaSight",
    featured: false,
  },
  {
    id: "07",
    title: "Emergency Blood Finder",
    category: "APPLICATION",
    description:
      "A Java application focused on connecting people with blood donors and making emergency blood-search workflows easier to manage.",
    tech: ["Java"],
    github: "https://github.com/CAROSENEE/Emergency-Blood-Finder-Application",
    featured: false,
  },
  {
    id: "08",
    title: "CampusEats",
    category: "WEB APPLICATION",
    description:
      "A campus food-ordering frontend for restaurant discovery, food selection, cart management, checkout, and order tracking.",
    tech: ["React", "Vite", "JavaScript", "Context API", "CSS"],
    github: "https://github.com/CAROSENEE/Campuseats",
    featured: false,
  },
  {
    id: "09",
    title: "Mira's Birthday Gallery",
    category: "WEB APPLICATION",
    description:
      "A Laravel-powered birthday gallery with a coverflow presentation that discovers and serves images from the gallery folder.",
    tech: ["Laravel", "PHP", "JavaScript"],
    github: "https://github.com/CAROSENEE/MIRA",
    featured: false,
  },
  {
    id: "10",
    title: "ESP32 Water Level Controller",
    category: "EMBEDDED SYSTEM",
    description:
      "An automatic water-level controller using an ultrasonic sensor and relay, with separate pump thresholds to reduce rapid switching and safe handling of invalid readings.",
    tech: ["ESP32", "Embedded C++", "HC-SR04", "Relay"],
    github: "https://github.com/CAROSENEE/Water-Level-Controler",
    featured: false,
  },
  {
    id: "11",
    title: "Rubik's Cube Photo Solver",
    category: "PYTHON PROJECT",
    description:
      "A Python project that reads six cube photos and produces a solving sequence, designed to work with a different cube on each run.",
    tech: ["Python", "Computer Vision", "Algorithms"],
    github: "https://github.com/CAROSENEE/Rubik-s-Cube-Solver",
    featured: false,
  },
  {
    id: "12",
    title: "Spiking Neural Networks",
    category: "LEARNING REPOSITORY",
    description:
      "A hands-on learning path through Python and NumPy fundamentals, LIF neurons, Brian2, synapses, STDP, network behavior, and an MNIST project.",
    tech: ["Python", "NumPy", "Brian2", "Neural Networks"],
    github: "https://github.com/CAROSENEE/Spiking-Neural-Networks-SNN",
    featured: false,
  },
  {
    id: "13",
    title: "Types of Malware",
    category: "SECURITY LEARNING",
    description:
      "Defensive learning notes on 12 malware types, covering what they do, warning signs, risks, prevention, response, and further reading.",
    tech: ["Cyber Security", "Threat Research", "Documentation"],
    github: "https://github.com/CAROSENEE/Types-of-Malware",
    featured: false,
  },
  {
    id: "14",
    title: "Bangladesh Bank Cyber Heist",
    category: "SECURITY CASE STUDY",
    description:
      "A research case study of the 2016 Bangladesh Bank heist and how targeted phishing, malware, and compromised financial systems were connected.",
    tech: ["Phishing Research", "Incident Analysis", "Cyber Security"],
    github: "https://github.com/CAROSENEE/Spear-Phishing",
    featured: false,
  },
  {
    id: "15",
    title: "Block By Block",
    category: "BLOCKCHAIN LEARNING",
    description:
      "A structured beginner-to-advanced blockchain engineering roadmap focused on learning, implementing, experimenting, and building with Python and Solidity.",
    tech: ["Blockchain", "Python", "Solidity"],
    github: "https://github.com/CAROSENEE/block-by-block",
    featured: false,
  },
  {
    id: "16",
    title: "Batch Command Collection",
    category: "SYSTEM EXPERIMENT",
    description:
      "A collection of Windows batch scripting lessons covering command-line fundamentals, file and system operations, automation, networking, and defensive security concepts.",
    tech: ["Batch", "Windows CLI", "PowerShell"],
    github: "https://github.com/CAROSENEE/BATCH-Command_.bat",
    featured: false,
  },
  {
    id: "17",
    title: "Pong Game",
    category: "GAME / LOGIC",
    description:
      "A game project exploring programming logic, interaction, movement, collision handling, and real-time gameplay behavior.",
    tech: ["Programming", "Game Logic"],
    github: "https://github.com/CAROSENEE/Pong-Game",
    featured: false,
  },
];

function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 6);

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
              {showAll ? "Show featured projects" : "Show all projects"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
