import { Button, ButtonGroup } from "react-bootstrap";

export default function PaginationControls({ pagination, onPageChange }) {
  if (!pagination) {
    return null;
  }

  return (
    <div className="d-flex justify-content-between align-items-center mt-3 flex-wrap gap-2">
      <small className="text-light-emphasis">
        Page {pagination.page} of {pagination.totalPages || 1} | {pagination.total} total records
      </small>
      <ButtonGroup>
        <Button
          variant="outline-light"
          disabled={pagination.page <= 1}
          onClick={() => onPageChange(pagination.page - 1)}
        >
          Previous
        </Button>
        <Button
          variant="outline-light"
          disabled={pagination.page >= pagination.totalPages}
          onClick={() => onPageChange(pagination.page + 1)}
        >
          Next
        </Button>
      </ButtonGroup>
    </div>
  );
}
