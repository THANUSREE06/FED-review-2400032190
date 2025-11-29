// src/components/UserRoles.jsx
import React from "react";
import "./userRoles.css";

const roles = [
  {
    icon: "⚙️",
    title: "Admin",
    description:
      "Responsible for overall platform management, user role assignments, content approvals, and system maintenance.",
  },
  {
    icon: "🎨",
    title: "Artist",
    description:
      "Empowered to upload, manage, and showcase their artworks, track sales, and engage with their audience.",
  },
  {
    icon: "👤",
    title: "Visitor",
    description:
      "Can browse art, explore virtual tours, create wishlists, provide ratings, and simulate artwork purchases.",
  },
  {
    icon: "📅",
    title: "Curator",
    description:
      "Can organize and create compelling exhibitions, provide cultural insights, and highlight specific art pieces.",
  },
];

const UserRoles = () => {
  return (
    <section className="roles-section">
      <div className="roles-container">
        <h2 className="roles-heading">User Roles: Defining Interactions</h2>
        <p className="roles-subtitle">
          Our system is built around a distinct role-based architecture, ensuring
          that each user interacts with the platform according to their specific
          needs and permissions.
        </p>

        <div className="roles-grid">
          {roles.map((role) => (
            <div key={role.title} className="role-card">
              <div className="role-icon">
                <span>{role.icon}</span>
              </div>
              <h3 className="role-title">{role.title}</h3>
              <p className="role-description">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UserRoles;
