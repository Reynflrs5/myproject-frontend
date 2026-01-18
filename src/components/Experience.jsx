import { LuBriefcase } from "react-icons/lu";
import "../css/Experience.css";

function Experience() {
  return (
    <div className="card">
      <h3 className="section-title">
        <LuBriefcase /> Experience
      </h3>

      <div className="timeline">
        {/* 2026 - Current Year (milestone) */}
        <div className="item milestone">
          <span className="dot milestone-dot" />
          <div>
            <h4>BS Information Technology – 3rd Year</h4>
            <p>Pampanga State University</p>
          </div>
          <small>2026</small>
        </div>

        {/* 2025 - Backend Projects */}
        <div className="item">
          <span className="dot" />
          <div>
            <h4>Backend Projects</h4>
            <p>Mini Node.js & database projects</p>
          </div>
          <small>2025</small>
        </div>

        {/* 2024 - Front-End Projects */}
        <div className="item">
          <span className="dot" />
          <div>
            <h4>Front-End Projects</h4>
            <p>School and personal projects using HTML, CSS, JS</p>
          </div>
          <small>2024</small>
        </div>


        {/* 2013 - Started learning programming (milestone) */}
        <div className="item milestone">
          <span className="dot milestone-dot" />
          <div>
            <h4>Started Learning Programming</h4>
            <p>Hello World! – First lines of code</p>
          </div>
          <small>2023</small>
        </div>
      </div>
    </div>
  );
}

export default Experience;
