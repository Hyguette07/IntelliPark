import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Form, Row } from "react-bootstrap";
import api from "../api/client";

export default function ExitPage() {
  const [entries, setEntries] = useState([]);
  const [selectedEntryId, setSelectedEntryId] = useState("");
  const [bill, setBill] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loadActiveEntries = async () => {
    try {
      const response = await api.get("/parking/active");
      setEntries(response.data.data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to fetch active cars.");
    }
  };

  useEffect(() => {
    loadActiveEntries();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setBill(null);

    try {
      setLoading(true);
      const response = await api.put(`/parking/exit/${selectedEntryId}`);
      setBill(response.data.data);
      setSelectedEntryId("");
      await loadActiveEntries();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to process vehicle exit.");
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
                <h1>Car Exit</h1>
                <p>Select a parked vehicle to compute duration and issue the bill.</p>
              </div>
            </div>
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-4">
                <Form.Label>Active Vehicles</Form.Label>
                <Form.Select
                  value={selectedEntryId}
                  onChange={(event) => setSelectedEntryId(event.target.value)}
                  required
                >
                  <option value="">Select a vehicle</option>
                  {entries.map((entry) => (
                    <option key={entry._id} value={entry._id}>
                      {entry.license_plate} | Space {entry.parking_space?.space_number || "Auto"} |{" "}
                      {new Date(entry.entry_time).toLocaleString()}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
              <Button type="submit" className="auth-button" disabled={loading || !selectedEntryId}>
                {loading ? "Processing..." : "Confirm Exit"}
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
                <h2>Generated Bill</h2>
                <p>Checkout summary appears here after a successful exit.</p>
              </div>
            </div>
            {bill ? (
              <div className="ticket-panel">
                <p>
                  <strong>Plate:</strong> {bill.bill.license_plate}
                </p>
                <p>
                  <strong>Entry:</strong> {new Date(bill.bill.entry_time).toLocaleString()}
                </p>
                <p>
                  <strong>Exit:</strong> {new Date(bill.bill.exit_time).toLocaleString()}
                </p>
                <p>
                  <strong>Duration:</strong> {bill.bill.duration}
                </p>
                <p>
                  <strong>Total Charged:</strong> ${bill.bill.total_charged}
                </p>
                <p>
                  <strong>Vacant Spaces Now:</strong> {bill.vacantSpaces}
                </p>
              </div>
            ) : (
              <p className="text-light-emphasis mb-0">No bill generated yet.</p>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
}
