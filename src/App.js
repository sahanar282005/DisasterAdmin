import RequestsTable from './RequestsTable';
import ResourcesTable from './ResourcesTable';
import DeliveriesTable from './DeliveriesTable';
import RequestsChart from './RequestsChart';
// Inside your App return:
<RequestsChart />

function App() {
  return (
    <div>
      <h1>Admin Dashboard</h1>
      <RequestsTable />
      <ResourcesTable />
      <DeliveriesTable />
    </div>
  );
}

export default App;
