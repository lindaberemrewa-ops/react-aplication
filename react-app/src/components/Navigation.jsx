import React from "react";
import "./header.css";

function Navigation() {
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo" onClick={() => scrollToSection("home")}>
          🎬 <span>Bootlink</span> Filmings
        </div>

        <ul className="nav-links">
          <li onClick={() => scrollToSection("videography")}>Videography</li>
          <li onClick={() => scrollToSection("photography")}>Photography</li>
          <li onClick={() => scrollToSection("editing")}>Editing</li>
          <li onClick={() => scrollToSection("storytelling")}>Storytelling</li>
          <li onClick={() => scrollToSection("contact")} className="contact-btn">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;
