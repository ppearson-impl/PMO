# Deployment Guide for Vercel

## Step-by-Step Deployment

### 1. Prepare Your Project

Make sure all files are committed to Git:

```bash
git add .
git commit -m "Initial Next.js Workday forecast dashboard"
```

### 2. Push to GitHub (if not already done)

```bash
git push origin main
```

### 3. Deploy to Vercel

#### Option A: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Find and select your PMO repository
5. Click "Import"
6. Fill in the environment variables:
   - `WORKDAY_API_URL`: Your Workday instance API URL
   - `WORKDAY_CLIENT_ID`: Your OAuth2 Client ID
   - `WORKDAY_CLIENT_SECRET`: Your OAuth2 Client Secret
   - `NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID`: 21408
7. Click "Deploy"

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project directory
vercel

# Link to existing Vercel project (if applicable)
vercel --prod
```

### 4. Configure Environment Variables in Vercel

After initial deployment:

1. Go to your project on [vercel.com](https://vercel.com)
2. Click "Settings"
3. Click "Environment Variables"
4. Add the following variables:
   - **Name**: `WORKDAY_API_URL` → **Value**: `https://your-instance.workday.com/ccx/api/v1`
   - **Name**: `WORKDAY_CLIENT_ID` → **Value**: Your Client ID
   - **Name**: `WORKDAY_CLIENT_SECRET` → **Value**: Your Client Secret
   - **Name**: `NEXT_PUBLIC_DEFAULT_EMPLOYEE_ID` → **Value**: `21408`

5. For each variable, select the environments where it should be available:
   - Production
   - Preview
   - Development (if applicable)

6. Save and redeploy

### 5. Redeploy After Environment Changes

After adding environment variables:

```bash
vercel --prod
```

Or trigger a redeployment from the Vercel dashboard.

## Verifying Deployment

1. Visit your deployed URL (e.g., `https://your-project.vercel.app`)
2. Test the health check endpoint: `https://your-project.vercel.app/api/health`
3. Try fetching a forecast: `https://your-project.vercel.app/api/forecast?employeeId=21408`

## Domain Setup

To add a custom domain:

1. In Vercel project settings, click "Domains"
2. Click "Add Domain"
3. Enter your domain name
4. Follow the DNS configuration instructions for your domain registrar

## Monitoring & Logs

View deployment logs:

1. Go to [vercel.com](https://vercel.com)
2. Select your project
3. Click "Deployments"
4. Click on a deployment to see logs
5. View real-time logs with CLI: `vercel logs your-project-name`

## Auto-Deployment

Every push to your main branch will automatically trigger a new deployment.

To disable auto-deployment:

1. Go to project Settings
2. Click "Git"
3. Toggle "Automatic Deployments" off

## Troubleshooting

### 502 Bad Gateway
- Check environment variables are set
- Verify Workday API URL is correct
- Check Vercel function logs for errors

### Blank Page
- Open browser DevTools (F12)
- Check Console tab for errors
- Check Network tab for failed API calls

### API Returns 400
- Verify OAuth2 credentials in Vercel environment variables
- Ensure Workday API URL format is correct

## Production Checklist

- [ ] All environment variables configured in Vercel
- [ ] Tested health check endpoint
- [ ] Tested forecast API endpoint
- [ ] Tested main dashboard UI
- [ ] Custom domain configured (optional)
- [ ] Error handling verified
- [ ] Performance acceptable

## Next Steps

- Monitor Vercel analytics
- Set up error tracking (Sentry, etc.)
- Configure CI/CD pipeline
- Add automated tests
- Set up staging environment

## Support

For Vercel-specific issues:
- Visit [Vercel Documentation](https://vercel.com/docs)
- Check [Vercel Support](https://vercel.com/support)

For Workday API issues:
- Visit [Workday API Documentation](https://workday.com/api)
- Contact Workday Support
