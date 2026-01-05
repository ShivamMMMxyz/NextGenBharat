# NextGen Bharat - AI-Powered Task, Team & Performance Management Platform

A modern, production-grade React frontend for managing tasks, teams, and performance with AI-powered insights.

## 🚀 Features

### Authentication
- Email + OTP login system
- Role-based access control (Admin/User)
- Secure session management

### Admin Dashboard
- Overview cards (Total Tasks, Completion Rate, Overdue Tasks, Active Groups)
- Interactive charts (Task completion trend, Group performance, Status distribution)
- Recent activity feed
- AI-powered insights

### User Dashboard
- Personal task list with AI recommendations
- Productivity streak tracker
- Performance ratings
- Achievement badges
- "Do This First" AI-highlighted tasks

### Task Management
- Create and assign tasks
- Priority levels (High, Medium, Low)
- Status tracking (Pending, In Progress, Completed, Overdue, Submitted)
- Task filtering and search
- Deadline management
- Task submission and review system

### Group Management (WhatsApp-Style)
- Create and manage groups
- Group types: Core, Support, Temporary
- Public/Private visibility
- Member management
- Group task lists
- Non-deletable "General Group"

### Analytics & Performance
- Performance trend charts
- On-time delivery metrics
- Quality score tracking
- Team member performance comparison
- Strengths and improvement areas
- Burnout detection

### Profile Management
- User information
- Skills display
- Availability status
- Performance statistics

## 🛠️ Tech Stack

- **React 19** - UI framework
- **Vite** - Build tool
- **React Router DOM** - Routing
- **Context API** - State management
- **Chart.js & React-Chartjs-2** - Data visualization
- **Framer Motion** - Animations
- **Axios** - HTTP client (ready for backend integration)
- **Plain CSS** - Styling (CSS Modules)

## 📁 Project Structure

```
src/
├── assets/                 # Static assets
├── components/
│   ├── common/            # Reusable components (Button, Input, Modal, Avatar)
│   ├── layout/            # Layout components (Header, Sidebar, Layout)
│   ├── cards/             # Card components (StatCard)
│   ├── charts/            # Chart components (LineChart, BarChart, DoughnutChart)
│   └── modals/            # Modal components
├── pages/
│   ├── auth/              # Authentication pages (Login)
│   ├── dashboard/         # Dashboard pages (Admin & User)
│   ├── tasks/             # Task management pages
│   ├── groups/            # Group management pages
│   ├── analytics/         # Analytics pages
│   └── profile/           # Profile pages
├── context/               # Context providers (Auth, Task, User, Group)
├── services/              # API services (ready for backend)
├── hooks/                 # Custom hooks
├── styles/                # Global styles and variables
├── App.jsx                # Main app component with routing
└── main.jsx               # Entry point
```

## 🎨 Design System

### Color Palette
- **Primary**: Deep Indigo (#4F46E5)
- **Accent**: Cyan (#06B6D4)
- **Background**: Soft off-white (#F9FAFB)
- **Text**: Dark charcoal (#1F2937)
- **Success**: Green (#10B981)
- **Warning**: Orange (#F59E0B)
- **Danger**: Red (#EF4444)
- **Info**: Blue (#3B82F6)

### Typography
- Font Family: System fonts (-apple-system, Segoe UI, Roboto, etc.)
- Font Sizes: 12px to 36px (responsive)
- Font Weights: 400, 500, 600, 700

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd nextgen
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔐 Demo Credentials

The application uses mock authentication for demo purposes:

- **Admin Access**: Use any email containing "admin" (e.g., admin@nextgen.com)
- **User Access**: Use any other email (e.g., user@nextgen.com)
- **OTP**: Enter any 6-digit code (e.g., 123456)

## 🎯 Key Features Implemented

### Authentication Flow
- Clean, minimal login UI
- OTP verification with countdown timer
- Role-based routing after login

### Dashboard Experience
- Different dashboards for Admin and User roles
- Real-time statistics with animated counters
- Interactive charts with hover effects
- AI-powered insights and recommendations

### Task Management
- Intuitive task creation with form validation
- Visual priority indicators
- Status-based filtering
- Smooth animations and transitions

### Group Management
- WhatsApp-inspired interface
- Sidebar with group list
- Detailed group view with members and tasks
- Group type indicators

### Analytics
- Comprehensive performance metrics
- Multiple chart types (Line, Bar, Doughnut)
- Strengths and improvement areas
- Burnout detection

## 🎨 UI/UX Highlights

- **Professional Design**: Clean, modern, and investor-ready
- **Smooth Animations**: Framer Motion for fluid transitions
- **Responsive Layout**: Works on all screen sizes
- **Intuitive Navigation**: Clear hierarchy and user flows
- **Visual Feedback**: Hover states, loading states, and micro-interactions
- **Accessibility**: Semantic HTML and keyboard navigation

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1280px - 1920px)
- Tablet (768px - 1280px)
- Mobile (320px - 768px)

## 🔌 Backend Integration Ready

The application is structured to easily integrate with a backend API:
- Axios service layer prepared
- Mock data can be replaced with API calls
- Context providers ready for real-time updates
- Error handling structure in place

## 📄 License

This project is proprietary and confidential.

## 👥 Team

Built for NextGen Bharat - AI-Powered Task Management Platform

---

**Note**: This is a frontend demonstration using mock data. For production use, integrate with your backend API.
