import { LuAward } from "react-icons/lu";
import { useState, useEffect } from "react";
import "../css/Certification.css";

// Import your single documentary/certificate image
import cert1 from "../assets/doc1.png";

const certifications = [
  {
    title: "OS Installation and Troubleshooting",
    subtitle: "Best Group in Computer System Servicing",
    image: cert1,
  },
];

function Certification() {
  const [modalImg, setModalImg] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const openModal = (img) => setModalImg(img);
  const closeModal = () => setModalImg(null);

  // Detect dark mode dynamically
  useEffect(() => {
    const checkDark = () => setIsDarkMode(document.body.classList.contains("dark-mode"));
    checkDark();
    window.addEventListener("click", checkDark);
    return () => window.removeEventListener("click", checkDark);
  }, []);

  return (
    <div className={`card recent-cert-card ${isDarkMode ? "dark" : ""}`}>
      <h3 className="section-title">
        <LuAward /> Recent Certification
      </h3>

      <div className="cert-grid">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="cert-card"
            onClick={() => openModal(cert.image)}
          >
            <div className="cert-image">
              <img src={cert.image} alt={cert.title} />
              <div className="overlay">
                <span className="view-button">View Document</span>
              </div>
            </div>
            <h4>{cert.title}</h4>
            <p>{cert.subtitle}</p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalImg && (
        <div className="modal" onClick={closeModal}>
          <span className="close">&times;</span>
          <img className="modal-content" src={modalImg} alt="Certification" />
        </div>
      )}
    </div>
  );
}

export default Certification;
