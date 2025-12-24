import React from "react";
import { Nav } from "react-bootstrap";

const Sidebar = () => {
  return (
    <div className="bg-dark text-white vh-100 p-3" style={{ width: "250px" }}>
      <h3>Secretery AI</h3>
      <Nav className="flex-column mt-4">
        <Nav.Link href="/dashboard" className="text-white">Dashboard</Nav.Link>
        <Nav.Link href="/clients" className="text-white">Clients</Nav.Link>
        <Nav.Link href="/chat" className="text-white">Chat</Nav.Link>
        <Nav.Link href="/admin" className="text-white">Admin</Nav.Link>
        <Nav.Link href="/login" className="text-white">Login</Nav.Link>
      </Nav>
    </div>
  );
};

export default Sidebar;
