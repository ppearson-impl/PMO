# PMO Workday Forecast Dashboard

A Vercel-deployed Next.js application that fetches and displays project forecasts from Workday for a specific employee (ID: 21408) for the current week.

## Features

- 📊 Display weekly project forecasts
- 👤 View employee project allocations
- 📅 Automatic week calculation (Monday to Sunday)
- 🎨 Beautiful, responsive UI with Tailwind CSS
- 🔐 Secure Workday API integration
- ⚡ Built with Next.js for optimal performance
- 🚀 Ready for Vercel deployment

## Prerequisites

- Node.js 18+ and npm/yarn
- Workday API credentials (Client ID and Secret)
- Vercel account for deployment

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create or update `.env.local` with your Workday API credentials:

```env
WORKDAY_API_URL=https://your-workday-instance.workday.com/ccx/api/v1
WORKDAY_CLIENT_ID=your_client_id_here
WORKDAY_CLIENT_SECRET=your_client_secret_here
NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID=21408
```

### 3. Get Workday API Credentials

1. Log into your Workday instance
2. Go to **System Setup → API Client** → **OAuth2 Applications**
3. Create a new OAuth2 application with **Client Credentials** flow
4. Grant necessary scopes for reading employee and project forecast data
5. Note the Client ID and Client Secret

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Reference

### GET `/api/forecast`

Fetches project forecasts for an employee.

**Query Parameters:**
- `employeeId` (string): Workday employee ID (default: 21408)
- `weekStartDate` (string, optional): ISO date string for week start (e.g., 2024-01-15)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "projectId": "PRJ001",
      "projectName": "Project Alpha",
      "forecastHours": 40,
      "startDate": "2024-01-15",
      "endDate": "2024-01-21",
      "allocation": 100
    }
  ]
}
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

```bash
npm i -g vercel
vercel
```

### Option 2: Using GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select your GitHub repository
5. Add environment variables in Vercel dashboard
6. Click "Deploy"

### Setting Environment Variables in Vercel

1. Go to your project settings
2. Navigate to **Settings → Environment Variables**
3. Add:
   - `WORKDAY_API_URL`
   - `WORKDAY_CLIENT_ID`
   - `WORKDAY_CLIENT_SECRET`
   - `NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID`

## Project Structure

```
├── pages/
│   ├── api/
│   │   └── forecast.ts          # API endpoint for fetching forecasts
│   ├── _app.tsx                 # Next.js app wrapper
│   ├── _document.tsx            # HTML document template
│   ├── globals.css              # Global styles
│   └── index.tsx                # Main dashboard page
├── components/
│   └── ProjectForecastChart.tsx # Forecast display component
├── lib/
│   └── workday-client.ts        # Workday API client
├── public/                      # Static assets
├── vercel.json                  # Vercel configuration
├── next.config.js              # Next.js configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Dependencies
└── README.md                   # This file
```

## Workday API Integration

The application uses the **Workday Web Services API** with OAuth2 authentication.

### Key Endpoints Used

- `POST /oauth2/token` - Get access token
- `GET /employees/{employeeId}/project_forecasts` - Fetch weekly forecasts
- `GET /employees/{employeeId}` - Get employee details (optional)

### Authentication Flow

1. Application sends Client ID + Client Secret to Workday
2. Receives access token (cached for performance)
3. Uses token to make API requests on behalf of the application

## Features to Extend

- Add date range picker for custom weeks
- Support for multiple employees
- Export forecasts to CSV/PDF
- Comparison with previous weeks
- Notifications for over-allocation
- Integration with calendar systems

## Troubleshooting

### "Workday API credentials not configured"
- Ensure `.env.local` has all required variables
- Restart dev server after adding env variables

### "Failed to authenticate with Workday API"
- Verify Client ID and Secret are correct
- Check API URL format (should include `/ccx/api/v1`)
- Ensure OAuth2 application is active in Workday

### "No project forecasts found"
- Verify employee ID 21408 exists in Workday
- Check if forecasts have been entered for the current week
- Confirm Workday OAuth2 app has correct scopes

## Support

For issues or questions:
1. Check Workday API documentation
2. Review error logs in Vercel dashboard
3. Check browser console for client-side errors

## License

MIT

## Deployed URL

Your app will be available at: `https://your-project-name.vercel.app`

(URL will be provided after Vercel deployment)
