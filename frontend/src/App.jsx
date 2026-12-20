import { useCallback, useEffect, useState } from 'react';
import './App.css';
import StatsBar from './components/StatsBar';
import IncidentForm from './components/IncidentForm';
import IncidentCard from './components/IncidentCard';
import {
  createIncident,
  deleteIncident,
  fetchIncidents,
  updateIncidentStatus,
} from './services/api';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchIncidents({
        status: statusFilter,
        severity: severityFilter,
      });
      setIncidents(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not load incidents.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter, severityFilter]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleCreate(payload) {
  setBusy(true);
  setError('');
  try {
    await createIncident(payload);
    await load();
  } catch (err) {
    setError(err.response?.data?.error || 'Could not create incident.');
  } finally {
    setBusy(false);
  }
}

  async function handleStatusChange(id, status) {
    try {
      await updateIncidentStatus(id, status);
      await load();
    } catch (err) {
      setError(err.response?.data?.error || 'Status update failed.');
    }
  }

  async function handleDelete(id) {
    try {
      await deleteIncident(id);
      await load();
    } catch (err) {
      setError(err.response?.data?.error || 'Delete failed.');
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 13h4l2.2-6 3.6 11 2.2-5H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          OpsPulse
        </div>
        <div className="topbar-note">Your operations, in focus</div>
        <div className="live-indicator">
          <span className="live-dot" />
          Incident tracking active
        </div>
      </header>

      <section className="page-heading" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Operations dashboard</p>
          <h1 id="page-title">Incident overview</h1>
          <p>Stay on top of service health and keep your team in sync.</p>
        </div>
      </section>

      <StatsBar incidents={incidents} />

      <div className="dashboard-grid">
        <IncidentForm onCreate={handleCreate} busy={busy} />

        <section className="list-section" aria-labelledby="incidents-title">
          <div className="list-toolbar">
            <div className="list-heading">
              <h2 id="incidents-title">Recent incidents</h2>
              <p>Review and manage your service events</p>
            </div>
            <div className="filters" aria-label="Filter incidents">
              <select
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All statuses</option>
                <option value="Open">Open</option>
                <option value="Investigating">Investigating</option>
                <option value="Resolved">Resolved</option>
              </select>
              <select
                aria-label="Filter by severity"
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
              >
                <option value="All">All severities</option>
                <option value="Low">Low severity</option>
                <option value="Medium">Medium severity</option>
                <option value="High">High severity</option>
                <option value="Critical">Critical severity</option>
              </select>
            </div>
          </div>

          {error && <p className="error" role="alert">{error}</p>}
          {loading ? (
            <div className="panel loading-state" role="status">Loading incidents...</div>
          ) : incidents.length === 0 ? (
            <div className="panel empty-state">
              <span className="empty-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M12 8v4m0 4h.01M10.3 3.86 2.82 17a2 2 0 0 0 1.74 3h14.88a2 2 0 0 0 1.74-3L13.7 3.86a2 2 0 0 0-3.48 0Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <strong>No incidents to show</strong>
              <p>Nothing matches these filters. Try another view or log a new incident.</p>
            </div>
          ) : (
            <div className="incident-list">
              {incidents.map((inc) => (
                <IncidentCard
                  key={inc._id}
                  incident={inc}
                  onStatusChange={handleStatusChange}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
