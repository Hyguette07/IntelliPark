import { useEffect, useState } from "react";
import { Alert, Card, Col, Form, Row } from "react-bootstrap";
import api from "../api/client";
import PaginationControls from "../components/PaginationControls";

export default function RecordsPage() {
  const [status, setStatus] = useState("");
  const [records, setRecords] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [error, setError] = useState("");

  const loadRecords = async (page = 1, nextStatus = status) => {
    try {
      const response = await api.get("/entries", {
        params: {
          page,
          limit: 10,
          status: nextStatus || undefined
        }
      });
      setRecords(response.data.data);
      setPagination(response.data.pagination);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to fetch records.");
    }
  };

  useEffect(() => {
    loadRecords();
  }, []);

  const handleStatusChange = async (event) => {
    const nextStatus = event.target.value;
    setStatus(nextStatus);
    await loadRecords(1, nextStatus);
  };

  return (
    <div className="page-stack">
      <Card className="glass-card">
        <Card.Body>
          <div className="section-heading">
            <div>
              <h1>Records</h1>
              <p>Browse all parking entries with status filtering and paginated results.</p>
            </div>
            <Form.Select value={status} onChange={handleStatusChange} className="records-filter">
              <option value="">All statuses</option>
              <option value="parked">Parked</option>
              <option value="exited">Exited</option>
            </Form.Select>
          </div>
          {error && <Alert variant="danger">{error}</Alert>}
          <div className="table-responsive">
            <table className="table table-dark table-borderless align-middle">
              <thead>
                <tr>
                  <th>Plate</th>
                  <th>User</th>
                  <th>Entry</th>
                  <th>Exit</th>
                  <th>Status</th>
                  <th>Charged</th>
                </tr>
              </thead>
              <tbody>
                {records.length > 0 ? (
                  records.map((record) => (
                    <tr key={record._id}>
                      <td>{record.license_plate}</td>
                      <td>{record.user_id?.name || "Unknown"}</td>
                      <td>{new Date(record.entry_time).toLocaleString()}</td>
                      <td>{record.exit_time ? new Date(record.exit_time).toLocaleString() : "-"}</td>
                      <td>
                        <span className={`status-badge status-${record.status}`}>{record.status}</span>
                      </td>
                      <td>{record.total_charged ? `$${record.total_charged}` : "-"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center text-light-emphasis">
                      No records available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <PaginationControls pagination={pagination} onPageChange={loadRecords} />
        </Card.Body>
      </Card>
    </div>
  );
}
