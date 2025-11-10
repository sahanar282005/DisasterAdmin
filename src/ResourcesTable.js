import React, { useEffect, useState } from 'react';

function ResourcesTable() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/resources')
      .then(res => res.json())
      .then(data => setResources(data));
  }, []);

  return (
    <div>
      <h2>Resources</h2>
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Name</th>
            <th>Quantity</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {resources.map(r => (
            <tr key={r.id}>
              <td>{r.resource_name}</td>
              <td>{r.quantity}</td>
              <td>{r.last_updated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ResourcesTable;
