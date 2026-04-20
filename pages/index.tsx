import React, { useState, useEffect } from 'react';
import { ProjectForecast } from '../lib/workday-client';
import ProjectForecastChart from '../components/ProjectForecastChart';

export default function Home() {
  const [employeeId, setEmployeeId] = useState('21408');
  const [forecasts, setForecasts] = useState<ProjectForecast[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | undefined>();
  const [weekStart, setWeekStart] = useState<string>('');

  // Calculate current week start date
  useEffect(() => {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(today.setDate(diff));
    setWeekStart(monday.toISOString().split('T')[0]);
  }, []);

  // Fetch forecast on component mount or when inputs change
  useEffect(() => {
    if (weekStart) {
      fetchForecast();
    }
  }, [weekStart]);

  const fetchForecast = async () => {
    setLoading(true);
    setError(undefined);
    try {
      const params = new URLSearchParams({
        employeeId,
        weekStartDate: weekStart,
      });

      const response = await fetch(`/api/forecast?${params}`);
      const data = await response.json();

      if (!data.success) {
        setError(data.error || 'Failed to fetch forecast');
        setForecasts([]);
      } else {
        setForecasts(data.data || []);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setForecasts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleEmployeeIdChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmployeeId(e.target.value);
  };

  const handleFetch = () => {
    fetchForecast();
  };

  const getWeekEndDate = () => {
    if (!weekStart) return '';
    const start = new Date(weekStart);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    return end.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Project Forecast Dashboard
          </h1>
          <p className="text-gray-600">
            View project allocations and forecasts from Workday
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700 mb-2">
                Employee ID
              </label>
              <input
                id="employeeId"
                type="text"
                value={employeeId}
                onChange={handleEmployeeIdChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter employee ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Week of
              </label>
              <div className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
                {weekStart && new Date(weekStart).toLocaleDateString()}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Week End
              </label>
              <div className="px-4 py-2 border border-gray-300 rounded-lg bg-gray-50">
                {getWeekEndDate() && new Date(getWeekEndDate()).toLocaleDateString()}
              </div>
            </div>
          </div>
          <button
            onClick={handleFetch}
            disabled={loading}
            className="mt-6 w-full md:w-auto px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
          >
            {loading ? 'Loading...' : 'Fetch Forecast'}
          </button>
        </div>

        {/* Forecast Display */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Weekly Forecast for Employee {employeeId}
          </h2>
          <ProjectForecastChart forecasts={forecasts} loading={loading} error={error} />
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>Connected to Workday API • Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
