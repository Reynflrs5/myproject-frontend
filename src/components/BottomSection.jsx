import { LuTarget, LuMail, LuPhone, LuLink, LuMessageCircle } from "react-icons/lu";
import { FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";
import "../css/BottomSection.css";

function BottomSection() {
  return (
    <div className="bottom-grid-container">
      {/* Goals */}
      <div className="bottom-card goal-card">
        <h3><LuTarget className="icon" /> Goals</h3>
        <div className="mini-card">
          To become a skilled web developer through continuous learning.
        </div>
        <div className="mini-card">
          To build modern, functional, and user-friendly web applications.
        </div>
      </div>

      {/* Social Links */}
      <div className="bottom-card social-card">
        <h3><LuLink className="icon" /> Social Links</h3>

        <a
          href="https://www.instagram.com/reynflrs"
          target="_blank"
          rel="noopener noreferrer"
          className="mini-card social-item"
        >
          <FaInstagram className="social-icon" /> Instagram
        </a>

        <a
          href="https://github.com/Reynflrs5"
          target="_blank"
          rel="noopener noreferrer"
          className="mini-card social-item"
        >
          <FaGithub className="social-icon" /> GitHub
        </a>

        <a
          href="https://www.facebook.com/Reyn12345"
          target="_blank"
          rel="noopener noreferrer"
          className="mini-card social-item"
        >
          <FaFacebook className="social-icon" /> Facebook
        </a>
      </div>

      {/* Contact */}
      <div className="bottom-card contact-card-container">
        <h3><LuMessageCircle className="icon" /> Contact</h3>

        {/* Email is now just a div, not clickable */}
        <div className="contact-card highlight email-card">
          <LuMail className="contact-icon email-icon" /> fjashleyrain@gmail.com
        </div>

        <a href="tel:+639368269722" className="contact-card">
          <LuPhone className="contact-icon" /> +63 936 8269 722
        </a>
      </div>
    </div>
  );
}

export default BottomSection;
