import { Button, Container, Nav, Navbar } from "react-bootstrap";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function NavbarBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Navbar expand="lg" className="nav-glass sticky-top">
      <Container>
        <Navbar.Brand as={NavLink} to="/dashboard" className="brand-mark">
          ParkWise
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={NavLink} to="/dashboard">
              Dashboard
            </Nav.Link>
            <Nav.Link as={NavLink} to="/entry">
              Car Entry
            </Nav.Link>
            <Nav.Link as={NavLink} to="/exit">
              Car Exit
            </Nav.Link>
            <Nav.Link as={NavLink} to="/reports">
              Reports
            </Nav.Link>
            <Nav.Link as={NavLink} to="/records">
              Records
            </Nav.Link>
            <span className="user-pill">{user?.name}</span>
            <Button variant="light" className="rounded-pill px-3" onClick={handleLogout}>
              Logout
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
