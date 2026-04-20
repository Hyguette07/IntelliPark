import { useState } from "react";
import { Alert, Button, Card, Col, Form, Row } from "react-bootstrap";
import api from "../api/client";
import PaginationControls from "../components/PaginationControls";

const initialFilters = {
  from: "",
  to: ""
};

export default function ReportsPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [enteredData, setEnteredData] = useState({ data: [], pagination: null });
  const [exitedData, setExitedData] = useState({ data: [], pagination: null });
  const [error, setError] = useState("");

  const buildParams = (page = 1) => ({
    from: filters.from || undefined,
    to: filters.to || undefined,
    page,
    limit: 10
  });

  const loadReport = async (type, page = 1) => {
    const response = await api.get(`/reports/${type}`, {
      params: buildParams(page)
    });
    return response.data;
  };

  const handleFilterChange = (event) => {
    setFilters((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const [enteredResponse, exitedResponse] = await Promise.all([
        loadReport("entered"),
        loadReport("exited")
      ]);
      setEnteredData({ data: enteredResponse.data, pagination: enteredResponse.pagination });
      setExitedData({ data: exitedResponse.data, pagination: exitedResponse.pagination });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to fetch reports.");
    }
  };

  const changePage = async (type, page) => {
    const response = await loadReport(type, page);
    const payload = { data: response.data, pagination: response.pagination };
    if (type === "entered") {
      setEnteredData(payload);
    } else {
      setExitedData(payload);
    }
  };

  return (
    <div className="page-stack">
      <Card className="glass-card">
        <Card.Body>
          <div className="section-heading">
            <div>
              <h1>Reports</h1>
              <p>Filter by date-time range and inspect entered and exited vehicles with pagination.</p>
            </div>
          </div>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Row className="g-3 align-items-end">
              <Col md={5}>
                <Form.Label>From</Form.Label>
                <Form.Control type="datetime-local" name="from" value={filters.from} onChange={handleFilterChange} />
              </Col>
              <Col md={5}>
                <Form.Label>To</Form.Label>
                <Form.Control type="datetime-local" name="to" value={filters.to} onChange={handleFilterChange} />
              </Col>
              <Col md={2}>
                <Button type="submit" className="auth-button w-100">
                  Run
                </Button>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      <Row className="g-4">
        <Col xl={6}>
          <ReportTable
            title="Entered Cars"
            description="Vehicles checked in during the selected period."
            rows={enteredData.data}
            pagination={enteredData.pagination}
            onPageChange={(page) => changePage("entered", page)}
            type="entered"
          />
        </Col>
        <Col xl={6}>
          <ReportTable
            title="Exited Cars"
            description="Vehicles checked out during the selected period."
            rows={exitedData.data}
            pagination={exitedData.pagination}
            onPageChange={(page) => changePage("exited", page)}
            type="exited"
          />
        </Col>
      </Row>
    </div>
  );
}

function ReportTable({ title, description, rows, pagination, onPageChange, type }) {
  return (
    <Card className="glass-card h-100">
      <Card.Body>
        <div className="section-heading">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </div>
        <div className="table-responsive">
          <table className="table table-dark table-borderless align-middle">
            <thead>
              <tr>
                <th>Plate</th>
                <th>{type === "entered" ? "Entry Time" : "Exit Time"}</th>
                <th>{type === "entered" ? "Status" : "Charged"}</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? (
                rows.map((row) => (
                  <tr key={row._id}>
                    <td>{row.license_plate}</td>
                    <td>
                      {new Date(type === "entered" ? row.entry_time : row.exit_time).toLocaleString()}
                    </td>
                    <td>{type === "entered" ? row.status : `$${row.total_charged ?? 0}`}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="text-center text-light-emphasis">
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <PaginationControls pagination={pagination} onPageChange={onPageChange} />
      </Card.Body>
    </Card>
  );
}
