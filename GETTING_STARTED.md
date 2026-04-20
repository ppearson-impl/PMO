# Getting Started

Welcome to the PMO Workday Forecast Dashboard! This guide will help you set up and deploy your application.

## Quick Start (5 minutes)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Workday Credentials

Edit `.env.local` and add your Workday API credentials:

```env
WORKDAY_API_URL=https://your-instance.workday.com/ccx/api/v1
WORKDAY_CLIENT_ID=your_client_id_here
WORKDAY_CLIENT_SECRET=your_client_secret_here
NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID=21408
```

**Where to get these credentials:**

1. Log into your Workday instance
2. Navigate to **System Setup → API Client → OAuth2 Applications**
3. Create a new OAuth2 application:
   - **Name**: PMO Forecast Dashboard
   - **Flow**: Client Credentials
   - **Scopes**: Add scopes for reading employee and project forecast data
4. Copy the Client ID and Client Secret to `.env.local`
5. Record the API URL for your Workday instance

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Test the Dashboard

- The page should load with employee ID 21408 pre-filled
- Enter the employee ID and click "Fetch Forecast"
- The dashboard will display project forecasts for the current week

## Build for Production

```bash
npm run build
npm start
```

## Deploy to Vercel

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Vercel Deploy:

```bash
npm i -g vercel
vercel
```

Then configure your environment variables in the Vercel dashboard.

## Project Structure

```
PMO/
├── pages/
│   ├── api/
│   │   ├── forecast.ts       # Main API endpoint
│   │   └── health.ts         # Health check endpoint
│   ├── _app.tsx              # App wrapper
│   ├── _document.tsx         # HTML document
│   ├── globals.css           # Global styles
│   └── index.tsx             # Main dashboard page
├── components/
│   └── ProjectForecastChart.tsx
├── lib/
│   └── workday-client.ts     # Workday API client
├── types/
│   └── index.ts              # TypeScript types
├── public/                   # Static files
├── .env.local               # Environment variables (local)
├── .env.example             # Example env file
├── next.config.js           # Next.js config
├── tailwind.config.js       # Tailwind CSS config
├── tsconfig.json            # TypeScript config
├── package.json             # Dependencies
├── README.md                # Full documentation
├── DEPLOYMENT.md            # Deployment guide
└── GETTING_STARTED.md       # This file
```

## Features

✅ Fetches project forecasts from Workday API
✅ Displays weekly allocations for employee 21408
✅ Beautiful, responsive UI
✅ Real-time data loading
✅ Error handling
✅ Ready for Vercel deployment
✅ TypeScript support
✅ Tailwind CSS styling

## API Endpoints

### GET /api/forecast
Fetch project forecasts

**Parameters:**
- `employeeId` (default: 21408)
- `weekStartDate` (optional, defaults to current week Monday)

**Example:**
```
GET /api/forecast?employeeId=21408&weekStartDate=2024-01-15
```

### GET /api/health
Health check endpoint

## Workday API Reference

The application uses Workday's REST API with OAuth2 authentication.

### Key Endpoints

- `POST /oauth2/token` - Get access token
- `GET /employees/{id}/project_forecasts` - Get weekly forecasts
- `GET /employees/{id}` - Get employee details

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `WORKDAY_API_URL` | Yes | Your Workday API URL |
| `WORKDAY_CLIENT_ID` | Yes | OAuth2 Client ID |
| `WORKDAY_CLIENT_SECRET` | Yes | OAuth2 Client Secret |
| `NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID` | No | Default employee ID (21408) |

> ⚠️ Never commit `.env.local` to Git - it's in `.gitignore`

## Common Tasks

### Change the Default Employee ID

Edit `.env.local`:
```env
NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID=your_employee_id
```

### Add a New Employee

In the UI, change the Employee ID field and click "Fetch Forecast".

### Modify the UI

Edit `pages/index.tsx` for the main dashboard layout.
Edit `components/ProjectForecastChart.tsx` for the forecast display.

### Add More API Endpoints

Create new files in `pages/api/` following the Next.js API routes pattern.

## Troubleshooting

### "Module not found" errors
```bash
npm install
```

### "Workday API credentials not configured"
- Verify `.env.local` has all three Workday credentials
- Restart the dev server: `npm run dev`

### "Failed to authenticate with Workday API"
- Check Client ID and Secret are correct
- Verify API URL format (must include `/ccx/api/v1`)
- Ensure OAuth2 app is active in Workday

### Blank page or 500 error
- Check browser console for errors (F12)
- Check terminal for server errors
- Check `.env.local` is configured correctly

## Performance Tips

- The application caches Workday access tokens
- API responses are fetched on-demand
- Tailwind CSS is tree-shaken for production

## Security

- All API calls use HTTPS
- Credentials are stored server-side only
- OAuth2 tokens are cached securely
- No sensitive data exposed to client

## Next Steps

1. ✅ Set up local development (you're here!)
2. Deploy to Vercel (see DEPLOYMENT.md)
3. Add custom domain
4. Set up monitoring and error tracking
5. Add more features (scheduling, notifications, etc.)

## Need Help?

- Check the [README.md](./README.md) for full documentation
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment issues
- Review [Workday API Docs](https://workday.com/api)
- Check [Next.js Documentation](https://nextjs.org/docs)

## Quick Links

- 🚀 [Vercel Deployment](./DEPLOYMENT.md)
- 📖 [Full README](./README.md)
- 💻 [Development](https://localhost:3000)
- 🔗 [Workday API](https://workday.com/api)
- 🎨 [Tailwind CSS](https://tailwindcss.com)
- ⚛️ [Next.js](https://nextjs.org)

---

Happy coding! 🎉
