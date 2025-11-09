# EVA Surprises

A MERN stack project for EVA Surprises.

## Tech Stack

- **MongoDB** - Database
- **Express.js** - Backend framework
- **React** - Frontend library
- **Node.js** - Runtime environment

## Color Palette

- **Soft Ivory Cream** - `#F4ECCD`
- **Mint Aqua** - `#96D2C0`
- **Dusty Lavender Blue** - `#8A92BD`
- **Royal Violet** - `#6D60AE`
- **Deep Midnight Indigo** - `#1F1458`

## Features

- **Home Page** - Beautiful landing page with company information
- **Contact Page** - Contact form for potential clients to reach out
- **Testimonials Page** - Display success stories and feedback from past clients
- **Responsive Design** - Works on all devices
- **Color Theme** - Custom color palette integrated throughout

## Project Structure

```
eva-surprises/
├── backend/                    # Express.js backend
│   ├── server.js              # Main server file
│   ├── models/                # MongoDB models
│   │   ├── Contact.js
│   │   └── Testimonial.js
│   ├── routes/                # API routes
│   │   ├── contactRoutes.js
│   │   └── testimonialRoutes.js
│   ├── controllers/           # Route controllers
│   │   ├── contactController.js
│   │   └── testimonialController.js
│   ├── scripts/               # Utility scripts
│   │   └── seedTestimonials.js
│   └── package.json
├── frontend/                   # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/        # React components
│   │   │   ├── Navigation.js
│   │   │   ├── Home.js
│   │   │   ├── Contact.js
│   │   │   └── Testimonials.js
│   │   ├── theme/             # Color theme configuration
│   │   │   └── colors.js
│   │   ├── utils/             # Utility functions
│   │   │   └── api.js
│   │   └── App.js
│   └── package.json
└── package.json                # Root package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Installation

1. Install root dependencies:
```bash
npm install
```

2. Install all dependencies (backend + frontend):
```bash
npm run install-all
```

Or install separately:
```bash
npm run install-server
npm run install-client
```

### Configuration

1. Copy the backend environment example file:
```bash
cd backend
cp .env.example .env
```

2. Update `.env` with your MongoDB connection string:
```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
```

### Running the Application

Run both backend and frontend concurrently:
```bash
npm run dev
```

Or run separately:
```bash
# Backend only (port 5000)
npm run server

# Frontend only (port 3000)
npm run client
```

## Available Scripts

- `npm run dev` - Run both backend and frontend
- `npm run server` - Run backend only
- `npm run client` - Run frontend only
- `npm run install-all` - Install all dependencies

### Backend Scripts

- `cd backend && npm run seed` - Seed sample testimonials to the database

## API Endpoints

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact/all` - Get all contact submissions (admin)

### Testimonials
- `GET /api/testimonials` - Get all approved testimonials
- `POST /api/testimonials` - Submit a new testimonial
- `GET /api/testimonials/all` - Get all testimonials including unapproved (admin)

## Seeding Sample Data

To add sample testimonials to your database:

```bash
cd backend
npm run seed
```

This will add 6 sample testimonials that will appear on the testimonials page.

## Pages

- **Home** (`/`) - Landing page with company information
- **Contact Us** (`/contact`) - Contact form for inquiries
- **Success Stories** (`/testimonials`) - Display customer testimonials and feedback

## License

ISC

