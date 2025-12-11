'use client'
import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { Activity, TrendingUp, Clock } from 'lucide-react'
import { api } from '@/lib/api'

export function RecentPredictions() {
  const { data, isLoading } = useQuery({
    queryKey: ['predictions-recent'],
    queryFn: () => api.predictions.recent(),
  })

  if (isLoading) {
    return (
      <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Recent Predictions</h2>
        <div className="text-center py-8">
          <div className="inline-block w-6 h-6 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  const predictions = data?.predictions.slice(0, 5) || []

  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Recent Predictions</h2>
        <Link
          href="/predictions"
          className="text-sm text-primary-400 hover:text-primary-300 font-medium"
        >
          View All →
        </Link>
      </div>
      
      {predictions.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-dark-700">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">
                  Well
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">
                  Component
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">
                  Probability
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-400">
                  Time
                </th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((pred: any) => (
                <tr
                  key={pred.prediction_id}
                  className="border-b border-dark-700 hover:bg-dark-700/50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div>
                      <div className="font-medium text-white">{pred.well_id}</div>
                      <div className="text-sm text-gray-400">{pred.well_name}</div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-300">{pred.component}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-dark-600 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            pred.failure_probability >= 0.7
                              ? 'bg-red-500'
                              : pred.failure_probability >= 0.5
                              ? 'bg-yellow-500'
                              : 'bg-green-500'
                          }`}
                          style={{ width: `${pred.failure_probability * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-white font-medium min-w-[3rem]">
                        {(pred.failure_probability * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-1 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>24-48h</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          <Activity className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No recent predictions</p>
        </div>
      )}
    </div>
  )
}
