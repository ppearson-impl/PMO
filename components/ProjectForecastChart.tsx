import React from 'react';
import { ProjectForecast } from '../lib/workday-client';

interface ProjectForecastChartProps {
  forecasts: ProjectForecast[];
  loading: boolean;
  error?: string;
}

export default function ProjectForecastChart({
  forecasts,
  loading,
  error,
}: ProjectForecastChartProps) {
  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-lg text-gray-600">Loading forecast data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="text-red-800">Error loading forecast: {error}</div>
      </div>
    );
  }

  if (!forecasts || forecasts.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="text-yellow-800">No project forecasts found for this week</div>
      </div>
    );
  }

  const totalHours = forecasts.reduce((sum, f) => sum + f.forecastHours, 0);

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="text-sm text-gray-600">Total Weekly Hours</div>
        <div className="text-3xl font-bold text-blue-600">{totalHours}</div>
      </div>

      <div className="grid gap-4">
        {forecasts.map((forecast, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {forecast.projectName}
                </h3>
                <p className="text-sm text-gray-600">ID: {forecast.projectId}</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {forecast.forecastHours}h
                </div>
                <div className="text-sm text-gray-600">
                  {forecast.allocation}% allocation
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>📅</span>
              <span>
                {new Date(forecast.startDate).toLocaleDateString()} -{' '}
                {new Date(forecast.endDate).toLocaleDateString()}
              </span>
            </div>
            <div className="mt-3 bg-gray-100 rounded-full h-2 overflow-hidden">
              <div
                className="h-full bg-blue-600"
                style={{ width: `${Math.min(forecast.allocation, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
