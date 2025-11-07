# Component Usage Examples

This file contains practical examples of how to use each component in the boilerplate.

## Complete Form Example

```jsx
import React, { useState } from 'react';
import { Input, Button, Checkbox, Radio, FormGrid } from './components';

function MyForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    subscribe: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormGrid columns={2}>
        <Input
          label="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </FormGrid>

      <Input
        label="Age"
        type="number"
        name="age"
        value={formData.age}
        onChange={handleChange}
      />

      <div>
        <label>Gender:</label>
        <Radio
          label="Male"
          name="gender"
          value="male"
          checked={formData.gender === 'male'}
          onChange={handleChange}
        />
        <Radio
          label="Female"
          name="gender"
          value="female"
          checked={formData.gender === 'female'}
          onChange={handleChange}
        />
      </div>

      <Checkbox
        label="Subscribe to newsletter"
        name="subscribe"
        checked={formData.subscribe}
        onChange={handleChange}
      />

      <Button type="submit" variant="primary" fullWidth>
        Submit
      </Button>
    </form>
  );
}
```

## Table with Actions Example

```jsx
import React, { useState } from 'react';
import { Table, Button, Modal, Input } from './components';

function UserTable() {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div>
          <Button 
            size="small" 
            variant="primary" 
            onClick={() => handleEdit(row)}
          >
            Edit
          </Button>
          <Button 
            size="small" 
            variant="danger" 
            onClick={() => handleDelete(row.id)}
          >
            Delete
          </Button>
        </div>
      )
    }
  ];

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setUsers(users.filter(u => u.id !== id));
  };

  return (
    <div>
      <Table columns={columns} data={users} striped hoverable />
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Edit User"
      >
        {/* Edit form here */}
      </Modal>
    </div>
  );
}
```

## Settings Panel with Switches Example

```jsx
import React, { useState } from 'react';
import { Switch, Message } from './components';

function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    autoSave: true,
    emailAlerts: false
  });
  const [showMessage, setShowMessage] = useState(false);

  const handleToggle = (name) => (e) => {
    setSettings(prev => ({
      ...prev,
      [name]: e.target.checked
    }));
    setShowMessage(true);
  };

  return (
    <div className="settings-panel">
      {showMessage && (
        <Message
          message="Settings updated!"
          type="success"
          duration={2000}
          onClose={() => setShowMessage(false)}
        />
      )}

      <div className="setting-item">
        <span>Enable Notifications</span>
        <Switch
          checked={settings.notifications}
          onChange={handleToggle('notifications')}
        />
      </div>

      <div className="setting-item">
        <span>Dark Mode</span>
        <Switch
          checked={settings.darkMode}
          onChange={handleToggle('darkMode')}
        />
      </div>

      <div className="setting-item">
        <span>Auto Save</span>
        <Switch
          checked={settings.autoSave}
          onChange={handleToggle('autoSave')}
        />
      </div>

      <div className="setting-item">
        <span>Email Alerts</span>
        <Switch
          checked={settings.emailAlerts}
          onChange={handleToggle('emailAlerts')}
        />
      </div>
    </div>
  );
}
```

## Modal with Form Example

```jsx
import React, { useState } from 'react';
import { Modal, Button, Input, FormGrid } from './components';

function AddItemModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: ''
  });

  const handleSubmit = () => {
    console.log('Submitting:', formData);
    setIsOpen(false);
    // Reset form
    setFormData({ title: '', description: '', price: '' });
  };

  return (
    <>
      <Button variant="success" onClick={() => setIsOpen(true)}>
        Add New Item
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Add New Item"
        size="medium"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              Save
            </Button>
          </>
        }
      >
        <FormGrid columns={1}>
          <Input
            label="Title"
            placeholder="Enter title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
          <Input
            label="Description"
            placeholder="Enter description"
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
          <Input
            label="Price"
            type="number"
            placeholder="0.00"
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
          />
        </FormGrid>
      </Modal>
    </>
  );
}
```

## Toast Notifications Example

```jsx
import React, { useState } from 'react';
import { Button, Message } from './components';

function ToastDemo() {
  const [messages, setMessages] = useState([]);

  const showToast = (message, type) => {
    const newMessage = {
      message,
      type,
      duration: 3000,
      onClose: () => removeToast(newMessage)
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const removeToast = (toast) => {
    setMessages(prev => prev.filter(m => m !== toast));
  };

  return (
    <div>
      <Button 
        variant="success" 
        onClick={() => showToast('Success!', 'success')}
      >
        Show Success
      </Button>
      <Button 
        variant="danger" 
        onClick={() => showToast('Error occurred!', 'error')}
      >
        Show Error
      </Button>
      <Button 
        variant="warning" 
        onClick={() => showToast('Warning!', 'warning')}
      >
        Show Warning
      </Button>
      <Button 
        variant="info" 
        onClick={() => showToast('Info message', 'info')}
      >
        Show Info
      </Button>

      <div className="message-container">
        {messages.map((msg, index) => (
          <Message key={index} {...msg} />
        ))}
      </div>
    </div>
  );
}
```

## Button Variants Showcase

```jsx
import React from 'react';
import { Button } from './components';

function ButtonShowcase() {
  return (
    <div>
      <h3>Button Variants</h3>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="success">Success</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="warning">Warning</Button>
        <Button variant="outline">Outline</Button>
      </div>

      <h3>Button Sizes</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>
      </div>

      <h3>Full Width Button</h3>
      <Button variant="primary" fullWidth>
        Full Width Button
      </Button>

      <h3>Disabled Button</h3>
      <Button variant="primary" disabled>
        Disabled Button
      </Button>
    </div>
  );
}
```

## Responsive FormGrid Example

```jsx
import React, { useState } from 'react';
import { Input, FormGrid, Button } from './components';

function ResponsiveForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  return (
    <form>
      <FormGrid columns={2} gap="large">
        <Input
          label="First Name"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />
        <Input
          label="Last Name"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
      </FormGrid>

      <FormGrid columns={2} gap="large">
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <Input
          label="Phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />
      </FormGrid>

      <FormGrid columns={1}>
        <Input
          label="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
        />
      </FormGrid>

      <FormGrid columns={3} gap="medium">
        <Input
          label="City"
          name="city"
          value={formData.city}
          onChange={handleChange}
        />
        <Input
          label="State"
          name="state"
          value={formData.state}
          onChange={handleChange}
        />
        <Input
          label="ZIP Code"
          name="zip"
          value={formData.zip}
          onChange={handleChange}
        />
      </FormGrid>

      <Button type="submit" variant="primary" fullWidth>
        Submit Form
      </Button>
    </form>
  );
}
```

## Tips

1. **Always use controlled components** - Keep your form state in React state
2. **Validate on submit** - Implement validation logic before submitting forms
3. **Show user feedback** - Use Message components for success/error states
4. **Use FormGrid for layouts** - Makes responsive forms easier
5. **Customize table rendering** - Use the `render` function in columns for custom cells
6. **Modal management** - Use state to control modal visibility
7. **Component composition** - Combine components to create complex UIs

## Styling Tips

All components support custom className props, so you can add your own styles:

```jsx
<Button className="my-custom-button" variant="primary">
  Custom Styled
</Button>
```

You can also override CSS variables in your global CSS:

```css
:root {
  --primary-color: #3498db;
  --success-color: #2ecc71;
  --danger-color: #e74c3c;
  /* etc */
}
```


