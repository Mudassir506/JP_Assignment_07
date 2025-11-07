# React Boilerplate App

A comprehensive React boilerplate with authentication, navigation, and reusable UI components.

## 🚀 Features

### Navigation
- React Router DOM integration
- Responsive navigation bar
- Protected routes for authenticated users
- Automatic redirects based on authentication state

### Screens
- **Home**: Landing page with feature showcase
- **Login**: User authentication page
- **Signup**: User registration with form validation
- **Dashboard**: Protected admin dashboard with user management

### Components

#### Form Components
- **Input**: Customizable input fields with validation and error messages
- **Button**: Multiple variants (primary, secondary, success, danger, warning, outline) and sizes
- **Checkbox**: Styled checkbox with custom design
- **Radio**: Radio button groups with custom styling
- **Switch**: Toggle switch component

#### Layout Components
- **FormGrid**: Responsive grid layout for forms (1-4 columns)
- **Table**: Feature-rich table with custom renderers and actions
- **Modal**: Popup modal with customizable size and footer
- **Message**: Toast notification system with multiple types

#### Navigation
- **Navigation Bar**: Sticky navigation with responsive mobile menu
- **ProtectedRoute**: Route wrapper for authenticated pages

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## 🎨 Component Usage

### Input Component
```jsx
import Input from './components/Input';

<Input
  label="Email"
  type="email"
  name="email"
  placeholder="Enter your email"
  value={email}
  onChange={handleChange}
  error={errors.email}
  required
/>
```

### Button Component
```jsx
import Button from './components/Button';

<Button 
  variant="primary" 
  size="large" 
  fullWidth 
  onClick={handleClick}
>
  Click Me
</Button>
```

Variants: `primary`, `secondary`, `success`, `danger`, `warning`, `outline`
Sizes: `small`, `medium`, `large`

### Table Component
```jsx
import Table from './components/Table';

const columns = [
  { key: 'id', label: 'ID' },
  { key: 'name', label: 'Name' },
  { 
    key: 'status', 
    label: 'Status',
    render: (value) => <span className={value}>{value}</span>
  }
];

<Table 
  columns={columns} 
  data={data}
  striped
  hoverable
/>
```

### Modal Component
```jsx
import Modal from './components/Modal';

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Modal Title"
  size="medium"
  footer={
    <>
      <Button variant="secondary" onClick={onClose}>Cancel</Button>
      <Button variant="primary" onClick={onConfirm}>Confirm</Button>
    </>
  }
>
  <p>Modal content goes here</p>
</Modal>
```

### Switch Component
```jsx
import Switch from './components/Switch';

<Switch
  label="Enable Notifications"
  checked={enabled}
  onChange={(e) => setEnabled(e.target.checked)}
/>
```

### Checkbox Component
```jsx
import Checkbox from './components/Checkbox';

<Checkbox
  label="I agree to terms"
  checked={agreed}
  onChange={(e) => setAgreed(e.target.checked)}
/>
```

### Radio Component
```jsx
import Radio from './components/Radio';

<Radio
  label="Option 1"
  name="option"
  value="1"
  checked={selected === '1'}
  onChange={(e) => setSelected(e.target.value)}
/>
```

### FormGrid Component
```jsx
import FormGrid from './components/FormGrid';

<FormGrid columns={2} gap="medium">
  <Input label="First Name" />
  <Input label="Last Name" />
</FormGrid>
```

### Message Component
```jsx
import Message from './components/Message';

<Message
  message="Success!"
  type="success"
  duration={3000}
  onClose={() => {}}
/>
```

Types: `success`, `error`, `warning`, `info`

## 🔒 Authentication

The app uses localStorage for simple authentication. In production, replace this with a proper authentication solution (JWT, OAuth, etc.).

### Login
- Navigate to `/login`
- Enter any email and password (min 6 characters)
- Successful login redirects to `/dashboard`

### Signup
- Navigate to `/signup`
- Fill in all required fields
- Account creation redirects to `/login`

### Protected Routes
- Dashboard is protected and requires authentication
- Unauthenticated users are redirected to `/login`

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Button.js
│   ├── Button.css
│   ├── Input.js
│   ├── Input.css
│   ├── Checkbox.js
│   ├── Checkbox.css
│   ├── Radio.js
│   ├── Radio.css
│   ├── Switch.js
│   ├── Switch.css
│   ├── Table.js
│   ├── Table.css
│   ├── FormGrid.js
│   ├── FormGrid.css
│   ├── Modal.js
│   ├── Modal.css
│   ├── Message.js
│   ├── Message.css
│   ├── Navigation.js
│   ├── Navigation.css
│   └── ProtectedRoute.js
├── screens/             # Page components
│   ├── Home.js
│   ├── Home.css
│   ├── Login.js
│   ├── Login.css
│   ├── Signup.js
│   ├── Signup.css
│   ├── Dashboard.js
│   └── Dashboard.css
├── App.js              # Main app component with routing
├── App.css             # Global app styles
├── index.js            # Entry point
└── index.css           # Global styles
```

## 🎯 Features in Dashboard

- User statistics cards
- User management table
- Add/Edit/Delete users
- Settings panel with switches
- Modal for adding new users
- Toast notifications for actions
- Dark mode toggle
- Responsive design

## 🌈 Styling

All components are styled with modern CSS including:
- Smooth animations and transitions
- Hover effects
- Responsive design
- Custom scrollbars
- Gradient backgrounds
- Box shadows and depth
- Mobile-friendly layouts

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1200px+)
- Tablet (768px - 1200px)
- Mobile (< 768px)

## 🛠️ Technologies Used

- React 18
- React Router DOM v6
- CSS3 (no external CSS frameworks)
- LocalStorage for state persistence

## 📝 Notes

- This is a boilerplate/starter template
- Replace localStorage auth with proper backend authentication
- Add proper form validation on the backend
- Implement actual API calls for data operations
- Add error boundaries for production
- Consider adding PropTypes or TypeScript for type safety

## 🤝 Contributing

Feel free to use this boilerplate as a starting point for your React applications!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.
