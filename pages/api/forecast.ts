import { NextApiRequest, NextApiResponse } from 'next';
import WorkdayClient from '../../lib/workday-client';

interface ForecastResponse {
  success: boolean;
  data?: any;
  error?: string;
  debug?: any;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ForecastResponse>
) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  try {
    const { employeeId = '21408', weekStartDate } = req.query;

    console.log('API Endpoint called');
    console.log('Env variables check:', {
      hasUrl: !!process.env.WORKDAY_API_URL,
      hasClientId: !!process.env.WORKDAY_CLIENT_ID,
      hasClientSecret: !!process.env.WORKDAY_CLIENT_SECRET,
      url: process.env.WORKDAY_API_URL?.substring(0, 50) + '...',
    });

    if (!process.env.WORKDAY_API_URL || !process.env.WORKDAY_CLIENT_ID || !process.env.WORKDAY_CLIENT_SECRET) {
      return res.status(400).json({
        success: false,
        error: 'Workday API credentials not configured',
        debug: {
          hasUrl: !!process.env.WORKDAY_API_URL,
          hasClientId: !!process.env.WORKDAY_CLIENT_ID,
          hasClientSecret: !!process.env.WORKDAY_CLIENT_SECRET,
        },
      });
    }

    const client = new WorkdayClient(
      process.env.WORKDAY_API_URL,
      process.env.WORKDAY_CLIENT_ID,
      process.env.WORKDAY_CLIENT_SECRET
    );

    const forecast = await client.getProjectForecast(
      String(employeeId),
      weekStartDate ? String(weekStartDate) : undefined
    );

    res.status(200).json({ success: true, data: forecast });
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Internal server error',
      debug: process.env.NODE_ENV === 'development' ? String(error) : undefined,
    });
  }
}
