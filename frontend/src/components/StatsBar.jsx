export default function StatsBar({ incidents }) {
  const total = incidents.length;
  const open = incidents.filter((i) => i.status === 'Open').length;
  const critical = incidents.filter((i) => i.severity === 'Critical').length;

  return (
    <section className="stats-bar" aria-label="Incident summary">
      <div className="stat" style={{ '--stat-color': '#635bdb', '--stat-tint': '#f0efff' }}>
        <span className="stat-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M7 3.75h7l4.25 4.5v11A1.75 1.75 0 0 1 16.5 21h-9A1.75 1.75 0 0 1 5.75 19.25V5.5A1.75 1.75 0 0 1 7.5 3.75ZM14 4v5h4.5M9 13h6m-6 3.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="stat-copy"><strong>{total}</strong><span>Total incidents</span></span>
      </div>
      <div className="stat" style={{ '--stat-color': '#c17a16', '--stat-tint': '#fff5e5' }}>
        <span className="stat-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.7" />
            <path d="M12 7.5v5l3 1.75" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="stat-copy"><strong>{open}</strong><span>Open incidents</span></span>
      </div>
      <div className="stat" style={{ '--stat-color': '#c44352', '--stat-tint': '#fff0f1' }}>
        <span className="stat-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M12 3.75 20 18H4l8-14.25Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M12 9v4m0 2.5h.01" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </span>
        <span className="stat-copy"><strong>{critical}</strong><span>Critical incidents</span></span>
      </div>
    </section>
  );
}