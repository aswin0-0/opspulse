import { useState } from 'react';

const INITIAL = {
  serviceName: '',
  severity: 'Medium',
  status: 'Open',
  description: '',
};

export default function IncidentForm({ onCreate, busy }) {
  const [form, setForm] = useState(INITIAL);
  const [formError, setFormError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.serviceName.trim() || !form.description.trim()) {
      setFormError('Service name and description are required.');
      return;
    }
    setFormError('');
    try {
      await onCreate({
        serviceName: form.serviceName.trim(),
        severity: form.severity,
        status: form.status,
        description: form.description.trim(),
      });
      setForm(INITIAL);
    } catch (err) {
      setFormError(err.response?.data?.error || 'Failed to log incident.');
    }
  }

  return (
    <form className="panel form" onSubmit={handleSubmit}>
      <div className="panel-heading">
        <h2>Log an incident</h2>
        <p>Capture an issue so your team can take action.</p>
      </div>
      {formError && <p className="error" role="alert">{formError}</p>}
      <div className="field">
        <label htmlFor="service-name">Service name</label>
        <input
          id="service-name"
          placeholder="e.g. auth-api"
          value={form.serviceName}
          onChange={(e) => setForm({ ...form, serviceName: e.target.value })}
        />
      </div>
      <div className="row">
        <div className="field">
          <label htmlFor="incident-severity">Severity</label>
          <select
            id="incident-severity"
            value={form.severity}
            onChange={(e) => setForm({ ...form, severity: e.target.value })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="incident-status">Status</label>
          <select
            id="incident-status"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option>Open</option>
            <option>Investigating</option>
            <option>Resolved</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="incident-description">What happened?</label>
        <textarea
          id="incident-description"
          rows={3}
          placeholder="Describe the issue and its impact..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
      <button className="primary-button" type="submit" disabled={busy}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        {busy ? 'Saving incident...' : 'Create incident'}
      </button>
    </form>
  );
}