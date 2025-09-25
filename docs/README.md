# Harsoor Architects

A full-stack web application for Harsoor Architects, featuring a responsive React frontend and FastAPI backend with contact/career form functionality.

## Project Structure

```
harsoor-architects/
├── frontend/          # React application
│   ├── public/        # Static assets
│   ├── src/           # React source code
│   ├── static/        # Additional static assets
│   └── build.sh       # Frontend build script
├── backend/           # FastAPI application
│   ├── routers/       # API route handlers
│   ├── schemas/       # Pydantic models
│   └── main.py        # FastAPI app entry point
├── docs/              # Documentation
├── scripts/           # Build scripts
├── config/            # Configuration files
└── README.md
```

## Features

- **Responsive Design**: Bootstrap-powered responsive layout that works on all screen sizes
- **Contact Form**: Email functionality for client inquiries
- **Career Applications**: Job application form with resume upload
- **Modern UI**: Clean, professional design with smooth animations
- **FastAPI Backend**: High-performance Python backend with automatic API documentation

## Prerequisites

- Node.js (v16 or higher)
- Python (v3.8 or higher)
- npm or yarn

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:

   ```bash
   cd backend
   ```

2. Install Python dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Configure environment variables (create `.env` file):
   ```
   SMTP_SERVER=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USERNAME=your-email@gmail.com
   SMTP_PASSWORD=your-app-password
   ```

### Frontend Setup

1. Navigate to the frontend directory:

   ```bash
   cd frontend
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

1. **Start the Backend** (in one terminal):

   ```bash
   cd backend
   python main.py
   ```

   The API will be available at `http://localhost:8000`

2. **Start the Frontend** (in another terminal):
   ```bash
   cd frontend
   npm start
   ```
   The application will open at `http://localhost:3000`

### Production Build

1. **Build the Frontend**:

   ```bash
   cd frontend
   ./build.sh
   ```

2. **Deploy**: The built files in `frontend/build/` can be deployed to any static hosting service

## API Endpoints

- `POST /api/contact` - Submit contact form
- `POST /api/careers` - Submit career application with resume upload

## Technologies Used

### Frontend

- React 19
- React Router DOM
- Styled Components
- Bootstrap 5
- Axios

### Backend

- FastAPI
- Pydantic
- Uvicorn
- Python-multipart (for file uploads)

## Email Configuration

The application sends emails for contact forms and career applications. Configure SMTP settings in the backend's `.env` file:

- **Gmail**: Use app passwords for SMTP authentication
- **Other Providers**: Update SMTP_SERVER and SMTP_PORT accordingly

## Deployment

The application is configured for Vercel deployment with both frontend and backend in a single project. See `config/vercel.json` for deployment configuration.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is private and proprietary to Harsoor Architects.
