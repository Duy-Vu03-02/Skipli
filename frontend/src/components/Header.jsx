import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { LogOut, Activity } from 'lucide-react';

export default function Header({ user, onLogout }) {
  return (
    <Navbar bg="primary" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand href="#" className="d-flex align-items-center">
          <Activity className="me-2" size={24} />
          <span>ClassroomFlow</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {user && (
              <>
                <span className="me-3 text-white">
                  {user.name} ({user.role})
                </span>
                <Button variant="outline-light" onClick={onLogout} title="Log Out">
                  <LogOut size={18} className="me-1" />
                  Log Out
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
