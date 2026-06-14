import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#111",
      color: "#fff",
      padding: "20px"
    }}>
      
      <h2>Menu</h2>

      <NavLink to="/" style={linkStyle}>🏠 Dashboard</NavLink>
      <NavLink to="/tasks" style={linkStyle}>📝 Tasks</NavLink>
      <NavLink to="/analytics" style={linkStyle}>📊 Analytics</NavLink>
      <NavLink to="/calendar" style={linkStyle}>📅 Calendar</NavLink>
      <NavLink to="/settings" style={linkStyle}>⚙ Settings</NavLink>

    </div>
  );
}

const linkStyle = ({ isActive }) => ({
  display: "block",
  padding: "10px",
  marginTop: "10px",
  color: isActive ? "yellow" : "white",
  textDecoration: "none",
  background: isActive ? "#333" : "transparent",
  borderRadius: "6px"
});