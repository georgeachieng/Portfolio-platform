import React, { useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import ProjectForm from "./components/ProjectForm";
import Footer from "./components/Footer";
import styles from "./styles/App.module.css";
import ronaldoImg from "./assets/Brandidentity/ronaldo.jpg";
import redesignImg from "./assets/Websiteredesign/dumbledore.webp";

function App() {
  const [projects, setProjects] = useState([
    { title: "Brand Identity", description: "Logo + style guide", image: ronaldoImg },
    { title: "Website Redesign", description: "Responsive redesign for client", image: redesignImg }
  ]);
  const [searchQuery, setSearchQuery] = useState("");

  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  const filteredProjects = projects.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles.app}>
      <Header />
      <HeroSection />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <ProjectList projects={filteredProjects} />
      <ProjectForm addProject={addProject} />
      <Footer />
    </div>
  );
}

export default App;