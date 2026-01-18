import { LuLayers } from "react-icons/lu";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiReactos,
  SiIonic,
  SiNodedotjs,
  SiPhp,
  SiFigma,
  SiGithub,
  SiTypescript,
  SiSass,
  SiMongodb,
  SiExpress,
  SiMysql,
  SiJetbrains,
  SiPycharm,
  SiDiscord,
} from "react-icons/si";
import { useEffect, useState } from "react";
import "../css/TechStack.css";

function TechStack() {
  const frontend = [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "React Native",
    "Ionic",
    "SCSS",
  ];
  const backend = ["Node.js", "PHP", "MongoDB", "Express.js", "MySQL", "REST"];
  const tools = ["Figma", "VS Code", "GitHub", "JetBrains IntelliJ", "PyCharm", "Discord"];

  const icons = {
    HTML: { icon: <SiHtml5 />, color: "#E34F26" },
    CSS: { icon: <SiCss3 />, color: "#1572B6" },
    JavaScript: { icon: <SiJavascript />, color: "#F7DF1E" },
    TypeScript: { icon: <SiTypescript />, color: "#3178C6" },
    React: { icon: <SiReact />, color: "#61DAFB" },
    "React Native": { icon: <SiReactos />, color: "#61DAFB" },
    Ionic: { icon: <SiIonic />, color: "#3880FF" },
    SCSS: { icon: <SiSass />, color: "#CC6699" },

    "Node.js": { icon: <SiNodedotjs />, color: "#339933" },
    PHP: { icon: <SiPhp />, color: "#777BB4" },
    MongoDB: { icon: <SiMongodb />, color: "#47A248" },
    "Express.js": { icon: <SiExpress />, color: "#ffffff" },
    MySQL: { icon: <SiMysql />, color: "#ffffff" },
    REST: { icon: null, color: "" }, // no icon

    Figma: { icon: <SiFigma />, color: "#F24E1E" },
    "VS Code": { icon: null, color: "" }, // no icon
    GitHub: { icon: <SiGithub />, color: "#ffffff" },
    "JetBrains IntelliJ": { icon: <SiJetbrains />, color: "#ae3bce" },
    PyCharm: { icon: <SiPycharm />, color: "#3776AB" },
    Discord: { icon: <SiDiscord />, color: "#5865F2" },
  };

  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const checkDark = () =>
      setIsDarkMode(document.body.classList.contains("dark-mode"));
    checkDark();
    window.addEventListener("click", checkDark);
    return () => window.removeEventListener("click", checkDark);
  }, []);

  const renderTag = (tech) => {
    const iconData = icons[tech];
    return (
      <span key={tech} className={`tag ${isDarkMode ? "dark" : ""}`}>
        {iconData.icon && (
          <span className="tag-icon" style={{ color: iconData.color }}>
            {iconData.icon}
          </span>
        )}
        {tech}
      </span>
    );
  };

  return (
    <div className={`card techstack-card ${isDarkMode ? "dark" : ""}`}>
      <h3 className="section-title">
        <LuLayers /> Tech Stack
      </h3>

      <h4>Frontend</h4>
      <div className="tags">{frontend.map(renderTag)}</div>

      <h4>Backend</h4>
      <div className="tags">{backend.map(renderTag)}</div>

      <h4>Tools & Framework</h4>
      <div className="tags">{tools.map(renderTag)}</div>
    </div>
  );
}

export default TechStack;
