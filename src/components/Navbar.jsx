import React from "react";
import { Navbar, Container, Nav } from "react-bootstrap";

const TopNavbar = () => {
  return (
    <Navbar bg="light" expand="lg" className="mb-4">
      <Container fluid>
        <Navbar.Brand href="/dashboard">Secretery AI</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link href="#">Notifications</Nav.Link>
          <Nav.Link href="#">Profile</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default TopNavbar;
