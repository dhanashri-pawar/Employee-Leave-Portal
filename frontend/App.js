import React, { useState, useEffect } from 'react';

const API_URL = 'http://localhost:8081/api/leaves';

function App() {
  const [requests, setRequests] = useState([]);
  const [roleView, setRoleView] = useState('EMPLOYEE');
  const [form, setForm] = useState({ employeeName: '', leaveType: 'Casual Leave', startDate: '', endDate: '', reason: '' });
  const [error, setError] = useState('');

  const loadRequests = async () => {
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        setRequests(await res.json());
      }
    } catch (err) {
      console.error('Failed to fetch leave requests:', err);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleApply = async (e) => {
    e.preventDefault();
    setError('');
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (!res.ok) {
      setError(await res.text());
      return;
    }

    setForm({ employeeName: '', leaveType: 'Casual Leave', startDate: '', endDate: '', reason: '' });
    loadRequests();
  };

  const handleDecision = async (id, decision) => {
    await fetch(`${API_URL}/${id}/decision?action=${decision}`, { method: 'PUT' });
    loadRequests();
  };

  return (
    <div style={{ maxWidth: '860px', margin: '30px auto', fontFamily: 'sans-serif', padding: '0 15px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Employee Leave & Approval Portal</h2>
        <div>
          <label>View Mode: </label>
          <select value={roleView} onChange={(e) => setRoleView(e.target.value)}>
            <option value="EMPLOYEE">Employee View</option>
            <option value="MANAGER">Manager View</option>
          </select>
        </div>
      </div>

      {error && <p style={{ color: '#b91c1c', background: '#fee2e2', padding: '8px' }}>{error}</p>}

      {roleView === 'EMPLOYEE' && (
        <form onSubmit={handleApply} style={{ display: 'flex', gap: '8px', margin: '18px 0', flexWrap: 'wrap' }}>
          <input
            placeholder="Your Full Name"
            value={form.employeeName}
            onChange={(e) => setForm({ ...form, employeeName: e.target.value })}
            required
          />
          <select value={form.leaveType} onChange={(e) => setForm({ ...form, leaveType: e.target.value })}>
            <option value="Casual Leave">Casual Leave</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Earned Leave">Earned Leave</option>
          </select>
          <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} required />
          <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} required />
          <input
            placeholder="Reason"
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            required
          />
          <button type="submit">Submit Request</button>
        </form>
      )}

      <table width="100%" border="1" cellPadding="8" style={{ borderCollapse: 'collapse', marginTop: '12px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f3f4f6', textAlign: 'left' }}>
            <th>Employee</th>
            <th>Type</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
            {roleView === 'MANAGER' && <th>Manager Action</th>}
          </tr>
        </thead>
        <tbody>
          {requests.length === 0 ? (
            <tr><td colSpan={roleView === 'MANAGER' ? 7 : 6} style={{ textAlign: 'center' }}>No leave requests found.</td></tr>
          ) : (
            requests.map((item) => (
              <tr key={item.requestId}>
                <td>{item.employeeName}</td>
                <td>{item.leaveType}</td>
                <td>{item.startDate}</td>
                <td>{item.endDate}</td>
                <td>{item.reason}</td>
                <td>{item.status}</td>
                {roleView === 'MANAGER' && (
                  <td>
                    {item.status === 'Pending' ? (
                      <>
                        <button onClick={() => handleDecision(item.requestId, 'Approved')} style={{ marginRight: '6px' }}>
                          Approve
                        </button>
                        <button onClick={() => handleDecision(item.requestId, 'Rejected')}>Reject</button>
                      </>
                    ) : (
                      <span>Decided</span>
                    )}
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
