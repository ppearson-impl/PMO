import { NextApiRequest, NextApiResponse } from 'next';

interface HealthResponse {
  status: string;
  timestamp: string;
  workdayApiConfigured: boolean;
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<HealthResponse>
) {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    workdayApiConfigured: !!(
      process.env.WORKDAY_API_URL &&
      process.env.WORKDAY_CLIENT_ID &&
      process.env.WORKDAY_CLIENT_SECRET
    ),
  });
}
