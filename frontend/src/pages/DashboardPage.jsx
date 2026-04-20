import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Row, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../hooks/useAuth";
import StatusCard from "../components/StatusCard";

export default function DashboardPage() {
  const { user } = useAuth();
  const [vacancy, setVacancy] = useState(null);
  const [activeCars, setActiveCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [vacantResponse, activeResponse] = await Promise.all([
          api.get("/parking/vacant-spaces"),
          api.get("/parking/active")
        ]);
        setVacancy(vacantResponse.data.data);
        setActiveCars(activeResponse.data.data);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load dashboard data.");
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="app-loader">
        <Spinner animation="border" variant="light" />
      </div>
    );
  }

  return (
    <div className="page-stack">
      <section className="hero-panel">
        <div>
          <span className="eyebrow">Operations Console</span>
          <h1>Welcome, {user?.name}</h1>
          <p>Track live parking activity, open tickets, and billing flow from one responsive dashboard.</p>
        </div>
        <div className="hero-actions">
          <Button as={Link} to="/entry" variant="light" className="rounded-pill px-4">
            Register Entry
          </Button>
          <Button as={Link} to="/exit" variant="outline-light" className="rounded-pill px-4">
            Process Exit
          </Button>
        </div>
      </section>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row className="g-4">
        <Col md={4}>
          <StatusCard label="Vacant Spaces" value={vacancy?.vacantSpaces ?? "-"} accent="sun" />
        </Col>
        <Col md={4}>
          <StatusCard label="Occupied Spaces" value={vacancy?.occupiedSpaces ?? "-"} accent="sea" />
        </Col>
        <Col md={4}>
          <StatusCard label="Capacity" value={vacancy?.totalCapacity ?? "-"} accent="mint" />
        </Col>
      </Row>

      <Row className="g-4 mt-1">
        <Col lg={7}>
          <Card className="glass-card">
            <Card.Body>
              <div className="section-heading">
                <div>
                  <h2>Active Parked Cars</h2>
                  <p>Currently checked in and occupying spaces.</p>
                </div>
              </div>
              <div className="table-responsive">
                <table className="table table-dark table-borderless align-middle">
                  <thead>
                    <tr>
                      <th>Plate</th>
                      <th>User</th>
                      <th>Entry Time</th>
                      <th>Space</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeCars.length > 0 ? (
                      activeCars.map((entry) => (
                        <tr key={entry._id}>
                          <td>{entry.license_plate}</td>
                          <td>{entry.user_id?.name || "Unknown"}</td>
                          <td>{new Date(entry.entry_time).toLocaleString()}</td>
                          <td>{entry.parking_space?.space_number || "Auto"}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center text-light-emphasis">
                          No active vehicles right now.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={5}>
          <Card className="glass-card h-100">
            <Card.Body>
              <div className="section-heading">
                <div>
                  <h2>Quick Links</h2>
                  <p>Jump straight into the main tasks.</p>
                </div>
              </div>
              <div className="quick-links">
                <Link to="/reports" className="quick-link-tile">
                  <strong>Reports</strong>
                  <span>Entered and exited car analytics</span>
                </Link>
                <Link to="/records" className="quick-link-tile">
                  <strong>Records</strong>
                  <span>Paginated tickets with status filters</span>
                </Link>
                <a href="http://localhost:5000/api-docs" target="_blank" rel="noreferrer" className="quick-link-tile">
                  <strong>Swagger Docs</strong>
                  <span>Review and test the API contract</span>
                </a>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
