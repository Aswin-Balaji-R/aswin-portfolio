import React, { useState } from "react";
import "./App.css";

function App() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  const projects = [
    {
      title: "Lifeline Health Hub – Healthcare Web Portal",
      role: "Frontend · UI/UX · Healthcare",
      description:
        "Developed the front-end and user flow for a hospital–doctor–patient portal to help manage appointments and medical information in a structured way.",
      highlights: [
        "Designed responsive pages using React and modern UI principles",
        "Improved navigation flow between patient, doctor, and admin views",
        "Collaborated on documentation and user journey mapping",
      ],
      linkLabel: "View Project (GitHub soon)",
      link: "#",
    },
    {
      title: "Smart Menstrual Hygiene Monitoring System",
      role: "IoT · ESP8266 · Blynk App",
      description:
        "Built an IoT-based prototype using ESP8266 and a moisture sensor to detect menstrual periods and trigger notifications via the Blynk mobile app.",
      highlights: [
        "Integrated sensor data with Wi-Fi-enabled ESP8266 module",
        "Configured real-time notifications using the Blynk platform",
        "Documented system workflow and potential analytics use-cases",
      ],
      linkLabel: "Project Documentation",
      link: "#",
    },
    {
      title: "V-Mart E-Commerce Website",
      role: "Frontend Development · React · JavaScript",
      description:
        "Collaborated with AK Codelab to build a responsive UI for an e-commerce platform focused on clean layout, product cards, and smooth user interaction.",
      highlights: [
        "Developed reusable components for product listing and navigation",
        "Used HTML, CSS, JavaScript and React for interactive UI",
        "Enhanced user experience with responsive design for web and mobile",
      ],
      linkLabel: "View UI Screens (GitHub soon)",
      link: "#",
    },
  ];

  const skills = {
    "Data & Analytics": [
      "Excel (formulas, basic dashboards)",
      "Power BI (beginner level)",
      "Basic statistics & data cleaning",
    ],
    Programming: ["Python (beginner: Pandas, NumPy)", "C (basics)", "Java (basics)"],
    "Web & Databases": [
      "HTML, CSS, React.js",
      "Node.js, MongoDB (basics)",
      "SQL fundamentals",
    ],
    Tools: ["Git", "Google Colab", "MS Office", "Canva"],
    "Soft Skills": [
      "Problem solving",
      "Analytical thinking",
      "Adaptability",
      "Team collaboration",
      "Time management",
    ],
  };

  const closeNav = () => setIsNavOpen(false);

  return (
    <div className={`page ${isNavOpen ? "nav-open" : ""}`}>
      {/* Navbar */}
      <header className="nav">
        <div className="nav-inner">
          <div className="nav-brand">
            <img
              src="/aswin-logo.png"
              alt="Aswin logo"
              className="nav-icon"
            />
            <span className="nav-name">Aswin Balaji R</span>
          </div>

          <button
            className="nav-toggle"
            onClick={() => setIsNavOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            <span />
            <span />
            <span />
          </button>

          <div className={`nav-links ${isNavOpen ? "nav-links-open" : ""}`}>
            <a href="#about" onClick={closeNav}>
              About
            </a>
            <a href="#skills" onClick={closeNav}>
              Skills
            </a>
            <a href="#projects" onClick={closeNav}>
              Projects
            </a>
            <a href="#experience" onClick={closeNav}>
              Experience
            </a>
            <a href="#contact" onClick={closeNav}>
              Contact
            </a>
            <a
              href="/aswin-resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="nav-resume"
              onClick={closeNav}
            >
              Download Resume
            </a>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Hero */}
        <section className="hero fade-in">
          <div className="hero-left">
            <p className="hero-tag">
              Aspiring Data Analyst · Biomedical Engineer
            </p>
            <h1 className="hero-title">
              Turning data, code & healthcare ideas into clear, simple insights.
            </h1>
            <p className="hero-text">
              I am a Biomedical Engineering student with growing experience in
              medical devices, IoT systems and web development, and a beginner
              in data analytics. I’m currently building my foundation in Excel,
              SQL, Python and Power BI, and applying these skills to projects
              across healthcare and web applications.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                View My Projects
              </a>
              <a
                href="/aswin-resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                Download Resume
              </a>
            </div>
            <div className="hero-chips">
              <span className="chip">Coimbatore, India</span>
              <span className="chip">Open to Data Analyst / Intern roles</span>
              <span className="chip">B.E. Biomedical Engineering (2022–2026)</span>
            </div>
          </div>

          <div className="hero-right fade-in-delay">
            <div className="hero-photo-card">
              <div className="hero-photo-wrapper">
                {/* image file at public/aswin-photo.jpg */}
                <img
                  src="/aswin-photo.jpg"
                  alt="Aswin Balaji"
                  className="hero-photo"
                />
              </div>
              <div className="hero-photo-text">
                <p className="hero-photo-name">Aswin Balaji R</p>
                <p className="hero-photo-role">
                  Biomedical Engineer · Aspiring Data Analyst
                </p>
                <p className="hero-photo-phone">📱 +91 93454 48470</p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section fade-in">
          <h2 className="section-title">About Me</h2>
          <p className="section-text">
            I am Aswin Balaji, a Biomedical Engineering student at SNS College
            of Technology. I enjoy working at the intersection of healthcare,
            technology and data. Through internships and projects, I have
            explored medical devices, IoT-based systems, machine learning
            mini-projects and full stack web development. I am now transitioning
            towards data analytics and aim to work on real-world datasets that
            create value for people and businesses.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="section fade-in">
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">
            Beginner in data analytics, with additional experience in web and
            IoT projects.
          </p>
          <div className="grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card hover-lift">
                <h3 className="card-heading">{category}</h3>
                <ul className="card-list">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section fade-in">
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Projects from academics and internships, aligned with healthcare,
            IoT and web technologies.
          </p>
          <div className="grid">
            {projects.map((project) => (
              <article key={project.title} className="card hover-lift">
                <h3 className="card-heading">{project.title}</h3>
                <p className="card-role">{project.role}</p>
                <p className="card-text">{project.description}</p>
                <ul className="card-list">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
                <div className="card-footer">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="card-link"
                  >
                    {project.linkLabel}
                  </a>
                  <span className="chip chip-small">From Resume</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="section fade-in">
          <h2 className="section-title">Experience & Roles</h2>
          <div className="grid">
            <div className="card hover-lift">
              <h3 className="card-heading">Machine Learning Intern</h3>
              <p className="card-role">
                Mindful AI Technologies Pvt. Ltd. · Jul 2024 · Online
              </p>
              <ul className="card-list">
                <li>Practiced ML mini-projects using Python and Google Colab.</li>
                <li>
                  Gained exposure to data preprocessing and simple model
                  building.
                </li>
              </ul>
            </div>

            <div className="card hover-lift">
              <h3 className="card-heading">Full Stack Development Intern</h3>
              <p className="card-role">AK Code Lab · Jun 2025 · Offline</p>
              <ul className="card-list">
                <li>
                  Built responsive healthcare and e-commerce UIs using the MERN
                  stack.
                </li>
                <li>
                  Enhanced understanding of data flow in modern web
                  applications.
                </li>
              </ul>
            </div>

            <div className="card hover-lift">
              <h3 className="card-heading">Biomedical Intern</h3>
              <p className="card-role">
                Prashan Medical Technologies Pvt. Ltd. · Dec 2023
              </p>
              <ul className="card-list">
                <li>
                  Observed medical equipment operation and servicing procedures.
                </li>
                <li>
                  Understood how device data and logs support maintenance
                  decisions.
                </li>
              </ul>
            </div>

            <div className="card hover-lift">
              <h3 className="card-heading">Positions of Responsibility</h3>
              <ul className="card-list">
                <li>
                  Student Coordinator – Placement, SNS College of Technology
                </li>
                <li>
                  Joint Treasurer – Biomedical Engineering Department (2024–2025)
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education & Certifications */}
        <section className="section fade-in">
          <h2 className="section-title">Education & Certifications</h2>
          <div className="grid">
            <div className="card hover-lift">
              <h3 className="card-heading">B.E. Biomedical Engineering</h3>
              <p className="card-role">
                SNS College of Technology, Coimbatore · 2022–2026
              </p>
              <p className="card-text">CGPA: 8.35 (till VI semester)</p>
            </div>
            <div className="card hover-lift">
              <h3 className="card-heading">Certifications</h3>
              <ul className="card-list">
                <li>PrepInsta – C, Python, Machine Learning</li>
                <li>Unstop – Data Science</li>
                <li>
                  Value Added: Advanced Medical Equipment, GenAI, Basics of Java
                </li>
                <li>
                  NPTEL – Biomechanics of joints and orthopaedic implants
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section section-last fade-in">
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Reach out for internships, entry-level roles, or collaborations.
          </p>
          <div className="contact-list">
            <p>
              📱 Mobile:{" "}
              <a href="tel:+919345448470">+91 93454 48470</a>
            </p>
            <p>
              📧 Email:{" "}
              <a href="mailto:aswinbalajir2004@gmail.com">
                aswinbalajir2004@gmail.com
              </a>
            </p>
            <p>
              🔗 LinkedIn:{" "}
              <a
                href="https://www.linkedin.com/in/r-aswin-balaji"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/r-aswin-balaji
              </a>
            </p>
            <p>
              💻 GitHub:{" "}
              <a
                href="https://github.com/aswinbalaji-r"
                target="_blank"
                rel="noreferrer"
              >
                github.com/aswinbalaji-r
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
