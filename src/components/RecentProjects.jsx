import { LuLayoutGrid } from "react-icons/lu";
import { useEffect, useState } from "react";
import "../css/RecentProjects.css";

// Import images
import rentgoImg from "../assets/rentgo.png";
import lifelineImg from "../assets/lifeline.png";
import lifelineWebImg from "../assets/lifeline-web.png";

const projects = [
  {
    name: "RentGo",
    description: "Car Rental Booking System",
    status: "Not Deployed",
    image: rentgoImg,
  },
  {
    name: "Lifeline",
    description: "Medical Supply Management App",
    status: "Not Available",
    image: lifelineImg,
  },
  {
    name: "Lifeline Promotion Web",
    description: "Medical Supply Management",
    status: "Not Deployed",
    image: lifelineWebImg,
  },
];

function RecentProjects() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [message, setMessage] = useState(""); // popup message

  // Detect dark mode
  useEffect(() => {
    const checkDark = () =>
      setIsDarkMode(document.body.classList.contains("dark-mode"));

    checkDark();
    window.addEventListener("click", checkDark);
    return () => window.removeEventListener("click", checkDark);
  }, []);

  // Scroll animation for cards
  useEffect(() => {
    const cards = document.querySelectorAll(".project-card");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Array.from(cards).indexOf(entry.target);
            entry.target.style.transitionDelay = `${index * 0.15}s`;
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  const handleViewClick = (status) => {
    setMessage(status);

    // Auto hide after 2 seconds
    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  return (
    <div className={`card recent-projects-card ${isDarkMode ? "dark" : ""}`}>
      <h3 className="section-title">
        <LuLayoutGrid /> Recent Projects
      </h3>

      {/* Popup Message */}
      {message && <div className="project-status-popup">{message}</div>}

      <div className="project-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.name} />
              <div className="overlay">
                <button
                  className="view-button"
                  onClick={() => handleViewClick(project.status)}
                >
                  View Project
                </button>
              </div>
            </div>
            <h4>{project.name}</h4>
            <p>{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentProjects;
