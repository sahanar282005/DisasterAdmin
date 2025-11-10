import React, { useEffect, useState } from 'react';

function DeliveriesTable() {
  const [deliveries, setDeliveries] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/deliveries')
      .then(res => res.json())
      .then(data => setDeliveries(data));
  }, []);

  return (
    <div>
      <h2>Deliveries</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Request ID</th>
            <th>Status</th>
            <th>Volunteer</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {deliveries.map(d => (
            <tr key={d.id}>
              <td>{d.request_id}</td>
              <td>{d.status}</td>
              <td>{d.volunteer_id}</td>
              <td>{d.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DeliveriesTable;
