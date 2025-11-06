# Daily Routine Visualizer

A full-stack web application that helps users track their daily activities, visualize time allocation, and gain insights into their daily routines. Built with React, Node.js, Express, and MongoDB.

## 🚀 Features

### User Features
- **Authentication System**: Secure sign up/sign in with JWT-based authentication
- **Activity Management**: Add, edit, and delete daily activities with categories, duration, and timestamps
- **Interactive Charts**: Real-time pie charts and bar graphs showing time allocation
- **History View**: View past activity logs with filtering by date range and category
- **Data Export**: Export activity data as CSV or PDF
- **Settings**: Profile management, password change, and theme preferences (light/dark mode)
- **Responsive Design**: Works seamlessly on desktop and mobile devices

### Admin Features
- **User Management**: View all users, their activity counts, and delete users
- **Analytics Dashboard**: Aggregate statistics and charts showing:
  - Total users and new user registrations
  - Total activities and activity trends
  - Category distribution statistics
  - Daily/weekly/monthly engagement metrics

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Chart.js / react-chartjs-2** - Data visualization
- **React Router** - Navigation
- **Axios** - HTTP client
- **jsPDF** - PDF export
- **react-hot-toast** - Notifications
- **date-fns** - Date utilities

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Joi** - Validation
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd Daily-Routine-Visualizer
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/daily-routine-visualizer
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
```

Start MongoDB (if running locally):
```bash
# On Windows
mongod

# On macOS/Linux
sudo mongod
```

Seed the database with sample data:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

### 4. Access the Application

Open your browser and navigate to `http://localhost:3000`

## 🔑 Demo Credentials

After seeding the database, you can use these credentials:

**Regular User:**
- Email: `user1@example.com`
- Password: `password123`

**Admin User:**
- Email: `admin@example.com`
- Password: `password123`

## 📁 Project Structure

```
Daily-Routine-Visualizer/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Activity.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── activities.js
│   │   ├── user.js
│   │   └── admin.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validate.js
│   ├── scripts/
│   │   └── seed.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── utils/
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Activities
- `GET /api/activities` - Get all activities (with filters)
- `GET /api/activities/:id` - Get single activity
- `POST /api/activities` - Create activity
- `PUT /api/activities/:id` - Update activity
- `DELETE /api/activities/:id` - Delete activity
- `GET /api/activities/stats/summary` - Get activity statistics

### User
- `GET /api/user/profile/me` - Get current user profile
- `PUT /api/user/profile/me` - Update profile
- `PUT /api/user/password/change` - Change password
- `GET /api/user/:id` - Get user details

### Admin
- `GET /api/admin/users` - Get all users
- `GET /api/admin/users/:id` - Get user details
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/analytics` - Get analytics data

## 🎨 Features in Detail

### Dashboard
- View activities by day, week, or month
- Interactive pie charts showing time allocation
- Activity statistics summary
- Quick add/edit/delete activities

### History
- Filter activities by date range and category
- Export data as CSV or PDF
- View historical charts and trends

### Settings
- Update profile information
- Change password
- Toggle between light and dark themes

### Admin Dashboard
- View all registered users
- Monitor user activity statistics
- View category distribution charts
- Delete users (with confirmation)

## 🚢 Deployment

### Backend Deployment (Render/Railway)

1. Create a new Node.js service
2. Set environment variables
3. Connect to MongoDB Atlas
4. Deploy

### Frontend Deployment (Vercel/Netlify)

1. Connect your repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Set environment variable: `VITE_API_URL` to your backend URL
5. Deploy

### Database (MongoDB Atlas)

1. Create a free cluster on MongoDB Atlas
2. Get connection string
3. Update `MONGODB_URI` in backend `.env`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the MIT License.

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally
- Check `MONGODB_URI` in `.env` file
- Verify MongoDB connection string format

### CORS Errors
- Ensure backend CORS is configured correctly
- Check frontend API URL matches backend URL

### Authentication Issues
- Verify JWT_SECRET is set in backend `.env`
- Check token is being stored in localStorage
- Verify token expiration settings

## 📧 Support

For issues and questions, please open an issue on GitHub.

## 🎯 Future Enhancements

- [ ] AI-based routine insights and suggestions
- [ ] Drag-and-drop time planner
- [ ] Notifications and reminders
- [ ] Mobile app (React Native)
- [ ] Social features (share routines)
- [ ] Calendar integration
- [ ] Multi-device sync enhancements

