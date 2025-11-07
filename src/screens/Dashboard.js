import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Table from '../components/Table';
import Modal from '../components/Modal';
import Switch from '../components/Switch';
import Input from '../components/Input';
import FormGrid from '../components/FormGrid';
import Message from '../components/Message';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [messageConfig, setMessageConfig] = useState({});

  // Sample data for the table
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
    { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager', status: 'Active' },
    { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'Active' },
  ]);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'User',
  });

  const tableColumns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { 
      key: 'status', 
      label: 'Status',
      render: (value) => (
        <span className={`status-badge ${value.toLowerCase()}`}>
          {value}
        </span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="action-buttons">
          <Button size="small" variant="primary" onClick={() => handleEdit(row)}>
            Edit
          </Button>
          <Button size="small" variant="danger" onClick={() => handleDelete(row.id)}>
            Delete
          </Button>
        </div>
      )
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userEmail');
    showToast('Logged out successfully', 'info');
    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

  const handleAddUser = () => {
    if (newUser.name && newUser.email) {
      const user = {
        id: users.length + 1,
        ...newUser,
        status: 'Active'
      };
      setUsers([...users, user]);
      setNewUser({ name: '', email: '', role: 'User' });
      setIsModalOpen(false);
      showToast('User added successfully!', 'success');
    }
  };

  const handleEdit = (user) => {
    showToast(`Editing user: ${user.name}`, 'info');
  };

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
    showToast('User deleted successfully', 'warning');
  };

  const showToast = (text, type) => {
    setMessageConfig({ message: text, type, duration: 3000 });
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  const userEmail = localStorage.getItem('userEmail') || 'user@example.com';

  return (
    <div className={`dashboard-container ${darkMode ? 'dark-mode' : ''}`}>
      {showMessage && <Message {...messageConfig} />}
      
      <div className="dashboard-header">
        <div className="header-left">
          <h1>Dashboard</h1>
          <p>Welcome back, {userEmail}</p>
        </div>
        <div className="header-right">
          <Button variant="danger" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#3498db' }}>
              👥
            </div>
            <div className="stat-info">
              <h3>{users.length}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#2ecc71' }}>
              ✓
            </div>
            <div className="stat-info">
              <h3>{users.filter(u => u.status === 'Active').length}</h3>
              <p>Active Users</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#f39c12' }}>
              ⚙️
            </div>
            <div className="stat-info">
              <h3>{users.filter(u => u.role === 'Admin').length}</h3>
              <p>Admins</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon" style={{ background: '#e74c3c' }}>
              ✗
            </div>
            <div className="stat-info">
              <h3>{users.filter(u => u.status === 'Inactive').length}</h3>
              <p>Inactive Users</p>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="settings-panel">
          <h2>Settings</h2>
          <div className="settings-items">
            <div className="setting-item">
              <span>Enable Notifications</span>
              <Switch
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />
            </div>
            <div className="setting-item">
              <span>Dark Mode</span>
              <Switch
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
              />
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="table-section">
          <div className="table-section-header">
            <h2>User Management</h2>
            <Button variant="success" onClick={() => setIsModalOpen(true)}>
              + Add User
            </Button>
          </div>
          <Table columns={tableColumns} data={users} />
        </div>
      </div>

      {/* Add User Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New User"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddUser}>
              Add User
            </Button>
          </>
        }
      >
        <FormGrid columns={1}>
          <Input
            label="Name"
            placeholder="Enter user name"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            required
          />
          <Input
            label="Email"
            type="email"
            placeholder="Enter email address"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            required
          />
          <Input
            label="Role"
            placeholder="Enter role"
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
            required
          />
        </FormGrid>
      </Modal>
    </div>
  );
};

export default Dashboard;

