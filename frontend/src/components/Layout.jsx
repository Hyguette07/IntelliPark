import { Container } from "react-bootstrap";
import NavbarBar from "./NavbarBar";

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <NavbarBar />
      <Container className="py-4 py-lg-5">{children}</Container>
    </div>
  );
}
