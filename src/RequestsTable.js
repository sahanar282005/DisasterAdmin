import React, { useEffect, useState } from 'react';

function RequestsTable() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/requests')
      .then(res => res.json())
      .then(data => setRequests(data));
  }, []);

  function handleDelete(id) {
    fetch(`http://localhost:5000/api/requests/${id}`, { method: 'DELETE' })
      .then(() => setRequests(requests.filter(req => req.id !== id)));
  }

  return (
    <div>
      <h2>Victim Requests</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Name</th>
            <th>Resource</th>
            <th>Location</th>
            <th>Actions</th> {/* Add this */}
          </tr>
        </thead>
        <tbody>
          {requests.map(r => (
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{r.resource}</td>
              <td>{r.location}</td>
              <td>
                <button onClick={() => handleDelete(r.id)}>Delete</button>
                {/* You can add Edit here later */}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RequestsTable;
