import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';

function RequestsChart() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/requests')
      .then(res => res.json())
      .then(data => setRequests(data));
  }, []);

  // Calculate totals for each resource
  const resourceCounts = requests.reduce((acc, { resource }) => {
    acc[resource] = (acc[resource] || 0) + 1;
    return acc;
  }, {});

  const chartData = {
    labels: Object.keys(resourceCounts),
    datasets: [{
      label: 'Requests per Resource',
      data: Object.values(resourceCounts),
      backgroundColor: 'rgba(75,192,192,0.6)',
    }],
  };

  return (
    <div>
      <h3>Requests by Resource</h3>
      <Bar data={chartData} />
    </div>
  );
}

export default RequestsChart;
