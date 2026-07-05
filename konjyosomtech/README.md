# KonjyosomTech - Full Stack Application

A complete technology services platform with customer booking, admin management, and technician workflows.

## Project Structure

```
konjyosomtech/
├── frontend/          # React + Vite + Tailwind CSS (Deploy to Vercel/Netlify)
└── backend/           # Node.js + Express + MongoDB (Deploy to Render)
```

## Tech Stack

### Frontend
- React 18 + Vite
- React Router DOM
- Tailwind CSS
- Zustand (State Management)
- React Query (Data Fetching)
- React Hook Form
- Recharts (Charts)
- Lucide React (Icons)

### Backend
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs (Password Hashing)
- Multer (File Uploads)
- Nodemailer (Email)
- Helmet + Rate Limiting (Security)

## Quick Start

### Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your credentials
npm install
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

### Backend (.env)
- `PORT` - Server port
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `JWT_EXPIRE` - Token expiry (e.g., 7d)
- `CLOUDINARY_*` - Cloudinary credentials
- `SMTP_*` - Email SMTP settings
- `CLIENT_URL` - Frontend URL

### Frontend (.env)
- `VITE_API_URL` - Backend API URL

## Features

- **Public Pages**: Home, About, Services, Projects, Contact
- **Auth**: Register, Login, JWT-based authentication
- **Customer**: Book services, request site surveys, view bookings
- **Technician**: View assigned jobs, mark as completed
- **Admin**: Dashboard analytics, manage bookings/services/users, respond to enquiries
- **Role-based Access Control**: Customer, Technician, Admin

## Deployment

- **Frontend**: Vercel or Netlify
- **Backend**: Render (render.yaml included)
- **Database**: MongoDB Atlas

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| /api/auth/register | POST | User registration |
| /api/auth/login | POST | User login |
| /api/auth/me | GET | Get current user |
| /api/services | GET | List services |
| /api/bookings | POST | Create booking |
| /api/bookings | GET | List bookings |
| /api/enquiries | POST | Submit enquiry |
| /api/surveys | POST | Request survey |
| /api/dashboard/stats | GET | Admin dashboard stats |

## License

MIT
