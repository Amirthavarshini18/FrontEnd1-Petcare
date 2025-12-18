import React from 'react';
import '../Styles/Admin.css';

const stats = [
  { label: 'Total Users', value: '1,234', icon: '👥' },
  { label: 'Total Orders', value: '567', icon: '📦' },
  { label: 'Revenue', value: '$12,450', icon: '💰' },
  { label: 'Active Sessions', value: '89', icon: '👤' }
];

const users = [
  { id: 1, name: 'John Doe', email: 'john@email.com', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@email.com', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@email.com', status: 'Inactive' }
];

const orders = [
  { id: 101, product: 'Dog Food', amount: '$45.99', status: 'Delivered', date: '2025-12-15' },
  { id: 102, product: 'Cat Treats', amount: '$12.99', status: 'Processing', date: '2025-12-18' },
  { id: 103, product: 'Pet Collar', amount: '$19.99', status: 'Shipped', date: '2025-12-17' }
];

// Reusable Table component
const DataTable = ({ columns, data }) => (
  <table className="dataTable">
    <thead>
      <tr>{columns.map((col, i) => <th key={i}>{col}</th>)}</tr>
    </thead>
    <tbody>
      {data.map(row => (
        <tr key={row.id}>
          {columns.map(col => (
            <td key={col}>
              {col === 'Status' ? <span className={`status ${row.status.toLowerCase()}`}>{row.status}</span> : row[col.toLowerCase().replace(' ', '')] || `#${row.id}`}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

const AdminDashboard = () => {
  return (
    <div className="adminDashboard">
      <header className="dashboardHeader">
        <h1>Admin Dashboard</h1>
        <p>Manage your pet care business</p>
      </header>

      <section className="statsGrid">
        {stats.map((s, i) => (
          <div key={i} className="statCard">
            <div className="statIcon">{s.icon}</div>
            <div>
              <p className="statLabel">{s.label}</p>
              <p className="statValue">{s.value}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="dashboardContent">
        <div className="section">
          <h2>Recent Orders</h2>
          <DataTable columns={['Order ID', 'Product', 'Amount', 'Status', 'Date']} data={orders} />
        </div>

        <div className="section">
          <h2>Recent Users</h2>
          <DataTable columns={['User ID', 'Name', 'Email', 'Status']} data={users} />
        </div>
      </section>
    </div>
  );
};

export default AdminDashboard;