export default function StatusCard({ label, value, accent = "sun" }) {
  return (
    <div className={`status-card accent-${accent}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
