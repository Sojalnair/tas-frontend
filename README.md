# Technician Appointment System - Frontend

React-based frontend application for managing technician service appointments with a modern, responsive UI.

## Features

- Full CRUD operations for appointments
- Dynamic "Days Until Appointment" calculation
- Modal-based forms for add/edit operations
- Confirmation dialogs for delete operations
- Toast notifications for user feedback
- Responsive design for mobile and desktop
- Form validation with error messages
- Status badges with color coding
- Sortable appointment list

## Technology Stack

- React.js 18
- CSS3 (No external UI libraries)
- Fetch API for HTTP requests

## Key Components

1. **App.jsx** - Main application component with state management
2. **AppointmentList.jsx** - Table display with days calculation
3. **AppointmentModal.jsx** - Form for creating/editing appointments
4. **ConfirmModal.jsx** - Confirmation dialog for deletions
5. **Toast.jsx** - Success/error notifications

## Installation

1. Clone the repository:
```bash
git clone <your-frontend-repo-url>
cd tas-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The app will open at `http://localhost:3000`

## Configuration

The API URL is configured in `App.jsx`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

Make sure the backend server is running before starting the frontend.

## Features in Detail

### Days Until Appointment
- Automatically calculated on the frontend
- Shows "Today", "Tomorrow", or "In X days"
- Shows "X days ago" for past appointments

### Form Validation
- Required field validation
- Date validation (no past dates)
- Service charge validation (non-negative)
- Real-time error messages

### Status Color Coding
- **Scheduled** - Blue
- **In Progress** - Orange
- **Completed** - Green
- **Cancelled** - Red

### Responsive Design
- Mobile-friendly table with horizontal scroll
- Responsive modals
- Touch-friendly buttons
- Adaptive layouts for different screen sizes

## Project Structure

```
tas-frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── AppointmentList.jsx
│   │   ├── AppointmentList.css
│   │   ├── AppointmentModal.jsx
│   │   ├── AppointmentModal.css
│   │   ├── ConfirmModal.jsx
│   │   ├── ConfirmModal.css
│   │   ├── Toast.jsx
│   │   └── Toast.css
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── .gitignore
└── README.md
```

## Available Scripts

### `npm start`
Runs the app in development mode at http://localhost:3000

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Screenshots

The application includes:
- Clean, modern UI with card-based layout
- Color-coded status badges
- Smooth animations and transitions
- Professional form inputs with validation
- Responsive table layout

## Notes

- Ensure backend is running on port 5000
- No external CSS frameworks used
- All styling is custom CSS
- Toast notifications auto-dismiss after 3 seconds