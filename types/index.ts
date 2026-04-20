export interface ProjectForecast {
  projectId: string;
  projectName: string;
  forecastHours: number;
  startDate: string;
  endDate: string;
  allocation: number;
}

export interface ForecastResponse {
  success: boolean;
  data?: ProjectForecast[];
  error?: string;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  workdayApiConfigured: boolean;
}

export interface WorkdayAuthToken {
  access_token: string;
  token_type: string;
  expires_in: number;
}
