# BOSS AI Engine - Scheduling & Video Generation System

  # Project Overview for Workflow AI

A production-ready AI-powered business operations system with Gemini 2.0 scheduling, Vertex AI Veo 3.1 video generation, and comprehensive business management features.

  This is a code bundle for Project Overview for Workflow AI. The original project is available at https://www.figma.com/design/I3GuH4NgQImaWezNXbxcme/Project-Overview-for-Workflow-AI.

## 🎯 Features

  ## Running the code

### Core Functionality

- **AI-Powered Scheduling** - Gemini 2.0 Flash-Exp intelligent scheduling system  Run `npm i` to install the dependencies.

- **Marketing Video Generation** - Vertex AI Veo 3.1 integration for professional video creation

- **Business Management** - Inventory, order, and employee scheduling dashboard  Run `npm run dev` to start the development server.

- **Conversational AI Interface** - Natural language processing for business operations  
- **Action Audit Log** - Complete tracking of all system actions
- **Quality Assurance Panel** - Performance monitoring and analytics

### Tech Stack
- **Frontend**: React 18.3.1 + Vite 6.3.5 + TypeScript + Tailwind CSS
- **Backend**: Express.js (Node.js)
- **AI Services**: 
  - Google Gemini 2.0 Flash-Exp (scheduling)
  - Vertex AI Veo 3.1 (video generation)
- **Architecture**: Monorepo with separate frontend and backend

## 📁 Project Structure

```
boss-ai-engine/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── lib/
│   │   │   ├── config.ts    # API configuration
│   │   │   ├── services/    # API services (gemini, veo, vertexai)
│   │   │   └── context/     # React Context providers
│   │   ├── assets/          # Images and media
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── .env.example
├── backend/                 # Express.js backend
│   ├── server.js           # Main server file (port 3002)
│   ├── package.json
│   └── .env.example
├── package.json             # Root monorepo config
└── .gitignore

```

## 🚀 Getting Started

### Prerequisites
- Node.js 14+ and npm
- Google Cloud Project with Vertex AI API enabled
- Gemini API key

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Phyvlik/boss-ai-V1.git
cd boss-ai-V1
```

2. **Setup Frontend**
```bash
cd frontend
npm install --legacy-peer-deps
```

3. **Setup Backend**
```bash
cd ../backend
npm install --legacy-peer-deps
```

### Environment Variables

**Frontend (.env.local)**
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

See `frontend/.env.example` for all available options.

**Backend (.env.local)**
```env
GOOGLE_APPLICATION_CREDENTIALS=path/to/your/service-account-key.json
PROJECT_ID=your_google_cloud_project_id
LOCATION=us-central1
```

See `backend/.env.example` for all available options.

### Running the Project

From the root directory:

**Option 1: Run both servers separately**
```bash
# Terminal 1 - Backend (Port 3002)
cd backend
npm start

# Terminal 2 - Frontend (Port 3000)
cd frontend
npm run dev
```

**Option 2: Run concurrently**
```bash
npm run dev
```

Access the application at `http://localhost:3000`

## 🔌 API Endpoints

### Backend Server (Port 3002)

**Health Check**
- `GET /api/health` - Server health status

**Video Generation**
- `POST /api/generate-video` - Generate marketing video with Veo 3.1
  - Body: `{ businessType, productName, campaignGoal, duration, style, additionalDetails }`
  - Returns: `{ status, jobId, message, prompt }`

**Video Status**
- `GET /api/video-status/:jobId` - Check video generation status
  - Returns: `{ status, videoUrl, message }`

## 🎬 Video Generation

Videos are generated using Vertex AI Veo 3.1 with the following specifications:

**Parameters:**
- Duration: 4-8 seconds
- Aspect Ratio: 16:9 or 9:16
- Audio Generation: Enabled
- Processing Time: 5-15+ minutes (typical)

**Status:**
- `processing` - Video is being generated
- `completed` - Video is ready
- `failed` - Generation failed

## 🔐 Security

### API Keys Management
- ✅ All API keys use environment variables (`.env.local`)
- ✅ `.env.local` is gitignored and never committed
- ✅ `.env.example` provides template for required variables
- ✅ No hardcoded credentials in source code

### Best Practices
- Never commit `.env` or `.env.local` files
- Rotate API keys regularly
- Use service account keys for backend authentication
- Enable API key restrictions in Google Cloud Console

## 📦 Build & Deployment

**Build Frontend**
```bash
cd frontend
npm run build
```

Output will be in `frontend/build/`

**Deploy Backend**
```bash
cd backend
npm start
```

## 🛠️ Development

### Adding New Features
1. Create component in `frontend/src/components/`
2. Add service/utility in `frontend/src/lib/`
3. Update API endpoints in backend as needed
4. Test locally before committing

### Running Tests
```bash
# Frontend (when tests are added)
cd frontend && npm test

# Backend (when tests are added)
cd backend && npm test
```

## 📚 Documentation

- **Gemini Integration**: See code comments in `frontend/src/lib/services/gemini.ts`
- **Video Generation**: See `frontend/src/components/MarketingContent.tsx`
- **API Reference**: Check endpoint documentation above

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Open Pull Request

## 📝 License

This project is proprietary and confidential.

## 🆘 Support

For issues and questions:
- Check existing GitHub issues
- Review code comments and documentation
- Test with sample data before reporting bugs

## 🔄 Version History

**v0.1.0** (Current)
- Initial release with Gemini 2.0 and Veo 3.1 integration
- Monorepo structure with frontend and backend separation
- Complete business management dashboard
- Video generation system

---

**⚠️ IMPORTANT: Security Notice**

This repository should NEVER contain:
- API keys or credentials
- Service account JSON files
- Database connection strings with passwords
- Any sensitive environment variables

All such values must be in `.env.local` files (which are gitignored).
