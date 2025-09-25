# Monorepo Deployment to Vercel

This project is configured for monorepo deployment on Vercel, with both frontend and backend deployed together.

## Project Structure

- **Frontend**: React application in the root directory
- **Backend**: FastAPI application in the `backend/` directory
- **Configuration**: Root-level `vercel.json` handles both deployments

## Deployment Steps

1. **Push to Git Repository**
   - Commit all changes to your Git repository
   - Push to GitHub, GitLab, or Bitbucket

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Vercel will automatically detect both React and Python configurations
   - Configure the following settings:
     - **Build Command**: `npm run build && python3 -m pip install -r backend/requirements.txt`
     - **Output Directory**: `build`
     - **Install Command**: `npm install`

3. **Environment Variables** (if needed)
   - Add any required environment variables in the Vercel dashboard
   - Common variables: database URLs, API keys, etc.

4. **URLs After Deployment**
   - **Frontend**: `https://your-project.vercel.app`
   - **Backend API**: `https://your-project.vercel.app/api/*`

## Production Considerations

- **CORS**: Configured to allow all origins since both frontend and backend share the same domain
- **Database**: Ensure your database is accessible from Vercel's serverless environment
- **File Uploads**: The `python-multipart` dependency handles file uploads - ensure this works in serverless

## Local Development

**Frontend:**
```bash
npm start
# Runs on http://localhost:3000
```

**Backend:**
```bash
cd backend
pip install -r requirements.txt
python main.py
# Runs on http://localhost:8000
```

## API Endpoints

- **Root**: `http://localhost:8000/` or `https://your-project.vercel.app/`
- **Contact API**: `http://localhost:8000/api/contact` or `https://your-project.vercel.app/api/contact`
- **Careers API**: `http://localhost:8000/api/careers` or `https://your-project.vercel.app/api/careers`