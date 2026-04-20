import axios, { AxiosInstance } from 'axios';

interface WorkdayAuthToken {
  access_token: string;
  token_type: string;
  expires_in: number;
}

interface ProjectForecast {
  projectId: string;
  projectName: string;
  forecastHours: number;
  startDate: string;
  endDate: string;
  allocation: number;
}

class WorkdayClient {
  private apiUrl: string;
  private clientId: string;
  private clientSecret: string;
  private accessToken: string | null = null;
  private tokenExpiry: number | null = null;
  private axiosInstance: AxiosInstance;

  constructor(apiUrl: string, clientId: string, clientSecret: string) {
    this.apiUrl = apiUrl;
    this.clientId = clientId;
    this.clientSecret = clientSecret;
    
    this.axiosInstance = axios.create({
      baseURL: apiUrl,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Get OAuth token from Workday
   */
  private async getAccessToken(): Promise<string> {
    try {
      const now = Date.now() / 1000;
      
      // Use cached token if still valid
      if (this.accessToken && this.tokenExpiry && this.tokenExpiry > now + 60) {
        return this.accessToken;
      }

      // Extract base URL from API URL (remove /ccx/api/v1 and tenant path)
      const baseUrl = this.apiUrl.split('/ccx')[0];
      const tokenUrl = `${baseUrl}/ccx/oauth2/token`;

      console.log('Attempting to authenticate with Workday...');
      console.log('Token URL:', tokenUrl);
      console.log('Client ID:', this.clientId?.substring(0, 8) + '...');

      const response = await axios.post<WorkdayAuthToken>(
        tokenUrl,
        `grant_type=client_credentials&client_id=${encodeURIComponent(this.clientId)}&client_secret=${encodeURIComponent(this.clientSecret)}`,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );

      console.log('Authentication successful');
      this.accessToken = response.data.access_token;
      this.tokenExpiry = now + response.data.expires_in;

      return this.accessToken;
    } catch (error: any) {
      console.error('Auth error details:', {
        message: error?.message,
        status: error?.response?.status,
        statusText: error?.response?.statusText,
        data: error?.response?.data,
        config: {
          url: error?.config?.url,
          method: error?.config?.method,
        },
      });
      throw new Error(`Failed to authenticate with Workday API: ${error?.response?.data?.error_description || error?.message || 'Unknown error'}`);
    }
  }

  /**
   * Fetch project forecast for an employee
   */
  async getProjectForecast(
    employeeId: string,
    weekStartDate?: string
  ): Promise<ProjectForecast[]> {
    try {
      const token = await this.getAccessToken();

      // Calculate week dates if not provided
      let startDate = weekStartDate;
      if (!startDate) {
        const today = new Date();
        const dayOfWeek = today.getDay();
        const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
        const monday = new Date(today.setDate(diff));
        startDate = monday.toISOString().split('T')[0];
      }

      // Calculate end date (week end)
      const start = new Date(startDate);
      const end = new Date(start);
      end.setDate(end.getDate() + 6);
      const endDate = end.toISOString().split('T')[0];

      const response = await this.axiosInstance.get(
        `/employees/${employeeId}/project_forecasts`,
        {
          params: {
            start_date: startDate,
            end_date: endDate,
          },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching project forecast from Workday:', error);
      throw error;
    }
  }

  /**
   * Fetch employee details
   */
  async getEmployeeDetails(employeeId: string) {
    try {
      const token = await this.getAccessToken();

      const response = await this.axiosInstance.get(
        `/employees/${employeeId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data.data;
    } catch (error) {
      console.error('Error fetching employee details from Workday:', error);
      throw error;
    }
  }
}

export default WorkdayClient;
export type { ProjectForecast };
