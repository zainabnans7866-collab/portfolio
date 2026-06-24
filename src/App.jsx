import "./App.css";
import za from "./assets/za.jpg";

function App() {
  return (
    <div>

      {/* HEART BACKGROUND */}
      <div className="hearts-bg">
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
        <span>♥</span>
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#journey">Journey</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#goals">Goals</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">

        <img src={za} alt="profile" className="profile-img" />

        <h1 className="name">Zainab Ansari</h1>

        <p className="subtitle">Student • Developer • Designer</p>
        <p className="quote">“Learning and building step by step.”</p>

        {/* BUTTONS */}
        <div className="hero-buttons">

          <a href="#projects" className="btn primary">
            View Projects
          </a>

          <a
            href="https://www.eliteclass.in/"
            target="_blank"
            className="btn secondary"
          >
            My LMS Portal
          </a>

          {/* RESUME FIXED */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn secondary"
          >
            My Resume
          </a>

          <a
            href="https://www.linkedin.com"
            target="_blank"
            className="btn secondary"
          >
            LinkedIn
          </a>

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="card about">
        <h2>About Me</h2>
        <p>
          I am a diploma student passionate about web development, UI design,
          and building real-world projects.
        </p>
      </section>

      {/* JOURNEY */}
      <section id="journey" className="card journey">
        <h2>Journey</h2>
        <p>HTML → CSS → JavaScript → React → Projects → Deployment</p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="card skills">
        <h2>Skills</h2>
        <p>HTML • CSS • JavaScript • React • GitHub • Figma • Supabase</p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="card projects">
        <h2>Projects</h2>

        <div className="project-box">
          <h3>Electronic Collection Website</h3>
          <p>React + Supabase Project</p>

          <a
            href="https://electroniccollection.vercel.app/"
            target="_blank"
            className="btn primary"
          >
            Open Project
          </a>
        </div>
      </section>

      {/* GOALS */}
      <section id="goals" className="card goals">
        <h2>Goals</h2>
        <p>
          Become a Software Developer, learn Cybersecurity and AI, and build
          industry-level projects.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="card contact">
        <h2>Contact</h2>
        <p>Email: zainabnans7866@gmail.com</p>
      </section>

    </div>
  );
}

export default App;