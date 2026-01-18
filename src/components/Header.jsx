import { useState, useEffect } from "react";
import { LuMoon, LuMapPin, LuMail, LuFileText } from "react-icons/lu";
import { BsPatchCheckFill } from "react-icons/bs";
import { FaSun } from "react-icons/fa"; // Sun icon
import "../css/Header.css";
import ProfileImg from "../assets/reynimg.png";

function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const [message, setMessage] = useState(""); // popup message

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  const handleViewResume = () => {
    setMessage("Resume is not available yet.");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <header className="header">
      {/* Popup Message */}
      {message && <div className="resume-popup">{message}</div>}

      <img src={ProfileImg} alt="Profile" className="avatar" />

      <div className="header-info">
        <h2 className="name">
          Jashley Rain Flores <BsPatchCheckFill className="verified-icon" />
        </h2>

        <p className="location">
          <LuMapPin /> Pampanga, Philippines
        </p>

        <p className="subtitle">BSIT Student / Aspiring Web Developer</p>

        <div className="actions">
          {/* View Resume */}
          <button
            className={`btn ${darkMode ? "dark-mode-btn" : ""}`}
            onClick={handleViewResume}
          >
            <LuFileText className="btn-icon" /> View Resume
          </button>

          {/* Send Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&to=fjashleyrain@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn ${darkMode ? "dark-mode-btn" : ""}`}
          >
            <LuMail className="btn-icon" /> Send Email
          </a>
        </div>
      </div>

     <button
  className="dark-toggle"
  onClick={() => setDarkMode(!darkMode)}
  title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
>
  {darkMode ? (
    <FaSun className="dark-toggle-icon rotate" />
  ) : (
    <LuMoon className="dark-toggle-icon rotate" />
  )}
</button>

    </header>
  );
}

export default Header;
