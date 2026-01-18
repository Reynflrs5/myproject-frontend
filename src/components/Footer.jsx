import { useState, useEffect } from "react";
import "../css/Footer.css";

function Footer() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const checkDark = () => setIsDarkMode(document.body.classList.contains("dark-mode"));
    checkDark();
    window.addEventListener("click", checkDark);
    return () => window.removeEventListener("click", checkDark);
  }, []);

  return (
    <footer className={isDarkMode ? "footer dark" : "footer"}>
      © 2026 Jashley Rain Flores · All rights reserved.
    </footer>
  );
}

export default Footer;
