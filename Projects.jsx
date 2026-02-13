import React from "react";

function Projects() {
  return (
    <div className="pro" style={{ textAlign: "center", padding: "40px" }}>
      <h1>Projects</h1>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {/* Project 1 */}
        <li style={{ marginBottom: "30px" }}>
          <h3>Portfolio Website</h3>
          <p>
            A personal portfolio website built using React to showcase my
            skills, projects, and contact details. It features a clean layout,
            smooth navigation, and a responsive design.
          </p>
        </li>

        {/* Project 2 */}
        <li>
          <h3>To-Do List App</h3>
          <p>
            A To-Do List application developed with React that allows users to
            add, edit, and delete daily tasks. The app focuses on simplicity,
            efficient state management, and a user-friendly interface.
          </p>
        </li>
      </ul>
    </div>
  );
}

export default Projects;