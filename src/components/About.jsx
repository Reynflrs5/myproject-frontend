import { LuUser } from "react-icons/lu";
import "../css/About.css"; // Import the separated CSS

function About() {
  return (
    <div className="card">
      <h3 className="section-title">
        <LuUser /> About
      </h3>

      <p>
        Hello! I’m an aspiring Web Developer and a 3rd-year college student at Pampanga State University. I’m 20 years old and currently living in Mexico, Pampanga, Philippines.
      </p>

      <p>
        I have a strong interest in web development, especially in building clean, functional, and user-friendly websites. As a student, I continuously improve my skills through school projects, personal practice, and hands-on development. I enjoy turning ideas into real, working applications and learning new technologies along the way.
      </p>

      <p>I am passionate about:</p>
      <ul>
        <li>Frontend and backend web development</li>
        <li>Creating modern and responsive UI designs</li>
        <li>Learning new frameworks, tools, and best practices</li>
        <li>Improving my skills through real-world projects</li>
      </ul>

      <p>
        My goal is to grow as a professional web developer, gain industry experience, and contribute to meaningful projects that solve real problems.
      </p>
    </div>
  );
}

export default About;
