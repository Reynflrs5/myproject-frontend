import Header from "./components/Header";
import About from "./components/About";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import RecentProjects from "./components/RecentProjects";
import Certification from "./components/Certification";
import BottomSection from "./components/BottomSection";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot"; // <-- Import the chatbot
import "./App.css";

function App() {
  return (
    <div className="container">
      <Header />

      <div className="grid">
        <div className="left">
          <About />
          <TechStack />
        </div>
        <div className="right">
          <Experience />
        </div>
      </div>

      <div className="grid">
        <RecentProjects />
        <Certification />
      </div>

      <BottomSection />
      <Gallery />
      <Footer />

      <Chatbot /> {/* <-- Add chatbot here */}
    </div>
  );
}

export default App;
