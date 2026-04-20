# Project Overview

## What's Been Created

Your PMO Workday Forecast Dashboard is a **Next.js + Vercel** application that:

1. **Fetches data** from Workday API for employee ID 21408
2. **Displays** project forecasts and allocations for the current week
3. **Ready to deploy** to Vercel with one command

## File Structure

```
📁 PMO/
├── 📁 pages/
│   ├── 📁 api/
│   │   ├── forecast.ts         ← Main API endpoint
│   │   └── health.ts           ← Health check
│   ├── _app.tsx                ← App wrapper
│   ├── _document.tsx           ← HTML template
│   ├── globals.css             ← Tailwind CSS
│   └── index.tsx               ← Main dashboard
├── 📁 components/
│   └── ProjectForecastChart.tsx ← Forecast display
├── 📁 lib/
│   └── workday-client.ts       ← Workday API client
├── 📁 types/
│   └── index.ts                ← TypeScript types
├── 📁 public/                  ← Static assets
├── 📄 package.json             ← Dependencies
├── 📄 next.config.js           ← Next.js config
├── 📄 tailwind.config.js       ← Tailwind config
├── 📄 tsconfig.json            ← TypeScript config
├── 📄 vercel.json              ← Vercel config
├── 📄 .env.local               ← Your credentials
├── 📄 .env.example             ← Example .env
├── 📄 .gitignore               ← Git ignore rules
├── 📄 README.md                ← Full documentation
├── 📄 DEPLOYMENT.md            ← Deploy guide
├── 📄 GETTING_STARTED.md       ← Quick start
└── 📄 setup.sh                 ← Setup script
```

## Quick Start

### 1️⃣ Install Dependencies
```bash
cd /Users/phillpearson/PMO
npm install
```

### 2️⃣ Add Workday Credentials
Edit `.env.local`:
```env
WORKDAY_API_URL=https://your-instance.workday.com/ccx/api/v1
WORKDAY_CLIENT_ID=your_id_here
WORKDAY_CLIENT_SECRET=your_secret_here
NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID=21408
```

### 3️⃣ Run Locally
```bash
npm run dev
```
→ Open http://localhost:3000

### 4️⃣ Deploy to Vercel
```bash
npm i -g vercel
vercel
```

## Key Components

### 🔌 API Endpoints

| Endpoint | Purpose |
|----------|---------|
| `GET /api/forecast` | Fetch weekly forecasts |
| `GET /api/health` | Health check |

### 🎨 UI Components

| Component | Purpose |
|-----------|---------|
| `index.tsx` | Main dashboard page |
| `ProjectForecastChart.tsx` | Forecast display |

### 🔧 Utilities

| File | Purpose |
|------|---------|
| `workday-client.ts` | Workday API client with OAuth2 |
| `types/index.ts` | TypeScript type definitions |

## Features Included

✅ **Workday Integration**
- OAuth2 authentication
- Project forecast fetching
- Employee data access

✅ **Frontend**
- Beautiful responsive design
- Real-time data loading
- Error handling
- TypeScript support

✅ **Deployment Ready**
- Vercel configuration
- Environment variables setup
- Production build optimization

✅ **Developer Experience**
- Hot reload for development
- Tailwind CSS styling
- API route handlers
- Type safety with TypeScript

## Environment Variables

```env
# Required for Workday API
WORKDAY_API_URL=https://...
WORKDAY_CLIENT_ID=...
WORKDAY_CLIENT_SECRET=...

# Optional (defaults to 21408)
NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID=21408
```

## Next Actions

1. **Locally Test**
   ```bash
   npm install
   npm run dev
   ```

2. **Configure Credentials**
   - Get Workday OAuth2 credentials
   - Add to `.env.local`

3. **Deploy**
   - Push to GitHub
   - Deploy to Vercel
   - See DEPLOYMENT.md for details

## Useful Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run linter
```

## Documentation Files

- **README.md** - Full project documentation
- **DEPLOYMENT.md** - Step-by-step deployment guide
- **GETTING_STARTED.md** - Quick start guide
- **This file** - Project overview

## Support Resources

- 📖 [Next.js Docs](https://nextjs.org/docs)
- 🚀 [Vercel Docs](https://vercel.com/docs)
- 📘 [Workday API Docs](https://workday.com/api)
- 🎨 [Tailwind CSS](https://tailwindcss.com)

---

**Ready to get started?** See GETTING_STARTED.md 🚀
