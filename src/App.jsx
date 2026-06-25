import "./App.css";
import { motion } from "framer-motion";
import {TypeAnimation} from "react-type-animation";


function App() {
  const skills = [
    "Python",
    "HTML",
    "Power BI",
    "Problem Solving",
    "Communication Skills",
    "Team Collaboration",
  ];

  const interests = [
    "Artificial Intelligence",
    "Machine Learning",
    "Web Development",
    "Data Analytics",
    "Electronics & Communication",
    "Emerging Technologies",
  ];

  return (
    <div className="app">
      <div className="container">

        <motion.section
          className="hero"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1>Shodhan S Shetty</h1>
          <div className="hero-role">
            <TypeAnimation
            sequence={[
              "ECE Student",
              2000,
              "AI/ML Enthusiast",
              2000,
              "Web Development Learner",
              2000,
              "Future Software Engineer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            />
            </div>
          
          

          <p>
            As an ECE student, I am fascinated by how technology can
            transform the world. My interests lie in Artificial
            Intelligence, Machine Learning, and Software Development,
            and I am constantly exploring new ways to combine
            innovation with practical problem-solving.
          </p>
        </motion.section>

        <motion.section
          className="section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2>About Me</h2>

          <div className="card">
            <p>
              I am an Electronics and Communication Engineering student
              passionate about technology and continuous learning.
              My goal is to build expertise in AI, Machine Learning,
              and Modern Web Development while creating impactful
              solutions for real-world challenges.
            </p>
          </div>
        </motion.section>

        <motion.section
          className="section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2>Skills</h2>

          <div className="card-grid">
            {skills.map((skill) => (
              <motion.div
                className="card"
                whileHover={{ scale: 1.08 }}
                key={skill}
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2>Areas of Interest</h2>

          <div className="card-grid">
            {interests.map((interest) => (
              <motion.div
                className="card"
                whileHover={{ scale: 1.08 }}
                key={interest}
              >
                {interest}
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2>Projects</h2>

          <div className="card-grid">

            <div className="card">
              <h3>Portfolio Website</h3>
              <p>
                Built using React and Vite to showcase my skills,
                interests, and learning journey.
              </p>
            </div>

            <div className="card">
              <h3>AI/ML Projects</h3>
              <p>
                Currently exploring Machine Learning and Artificial
                Intelligence projects.
              </p>
            </div>

          </div>
        </motion.section>

        <motion.section
          className="section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <h2>Currently Learning</h2>

          <div className="card-grid">
            <div className="card">Electronics & Communication Engineering</div>
            <div className="card">Artificial Intelligence</div>
            <div className="card">Machine Learning</div>
            <div className="card">Data Analysis</div>
            <div className="card">CSS</div>
            <div className="card">JavaScript</div>
            <div className="card">React</div>
            <div className="card">Git & GitHub</div>
          </div>
        </motion.section>

        <motion.section
          className="contact"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <section className="contact">
            <h2>Contact</h2>
            <p>📧 shodhan.s77@gmail.com</p>
            <br />
            <a
            href="https://github.com/Shodhans77"
            target="_blank"
            rel="noreferrer"
            >
              GitHub Profile
              </a>
              </section>
        </motion.section>

      </div>
    </div>
  );
}

export default App;