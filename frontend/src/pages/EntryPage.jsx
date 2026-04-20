import { useState } from "react";
import { Alert, Button, Card, Col, Form, Row } from "react-bootstrap";
import api from "../api/client";

export default function EntryPage() {
  const [licensePlate, setLicensePlate] = useState("");
  const [ticket, setTicket] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setTicket(null);

    try {
      setLoading(true);
      const response = await api.post("/parking/entry", { license_plate: licensePlate });
      setTicket(response.data.data);
      setLicensePlate("");
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to create parking ticket.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Row className="g-4">
      <Col lg={6}>
        <Card className="glass-card">
          <Card.Body>
            <div className="section-heading">
              <div>
                <h1>Car Entry</h1>
                <p>Generate a fresh parking ticket and assign the next available space.</p>
              </div>
            </div>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-4">
                <Form.Label>License Plate</Form.Label>
                <Form.Control
                  value={licensePlate}
                  onChange={(event) => setLicensePlate(event.target.value.toUpperCase())}
                  placeholder="ABC-123"
                  required
                />
              </Form.Group>
              <Button type="submit" className="auth-button" disabled={loading}>
                {loading ? "Generating..." : "Generate Ticket"}
              </Button>
            </Form>
          </Card.Body>
        </Card>
      </Col>
      <Col lg={6}>
        <Card className="glass-card h-100">
          <Card.Body>
            <div className="section-heading">
              <div>
                <h2>Latest Ticket</h2>
                <p>Your generated ticket appears here immediately after check-in.</p>
              </div>
            </div>
            {ticket ? (
              <div className="ticket-panel">
                <p>
                  <strong>Plate:</strong> {ticket.ticket.license_plate}
                </p>
                <p>
                  <strong>Entry Time:</strong> {new Date(ticket.ticket.entry_time).toLocaleString()}
                </p>
                <p>
                  <strong>Space:</strong> {ticket.ticket.parking_space?.space_number || "Auto assigned"}
                </p>
                <p>
                  <strong>Vacant Spaces Left:</strong> {ticket.vacantSpaces}
                </p>
              </div>
            ) : (
              <p className="text-light-emphasis mb-0">No ticket generated yet.</p>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}
