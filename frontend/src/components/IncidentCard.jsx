export default function IncidentCard({ incident, onStatusChange, onDelete }) {
  const statusId = `status-${incident._id}`;

  return (
    <article className="panel item">
      <div className="item-top">
        <div className="incident-title">
          <strong>{incident.serviceName}</strong>
          <span className={`badge sev-${incident.severity.toLowerCase()}`}>
            {incident.severity}
          </span>
        </div>
        <button
          className="delete-button"
          type="button"
          aria-label={`Delete ${incident.serviceName} incident`}
          onClick={() => onDelete(incident._id)}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4.75 7h14.5m-9.5 0V4.75h4.5V7m3.75 0-.8 12.1a1.5 1.5 0 0 1-1.5 1.4H8.3a1.5 1.5 0 0 1-1.5-1.4L6 7m4 3.5v6m4-6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Delete
        </button>
      </div>
      <p className="item-description">{incident.description}</p>
      <div className="item-bottom">
        <div className="status-control">
          <label htmlFor={statusId}>Status</label>
          <select
            id={statusId}
            value={incident.status}
            onChange={(e) => onStatusChange(incident._id, e.target.value)}
          >
            <option>Open</option>
            <option>Investigating</option>
            <option>Resolved</option>
          </select>
        </div>
        <time dateTime={incident.createdAt}>
          {new Date(incident.createdAt).toLocaleString()}
        </time>
      </div>
    </article>
  );
}