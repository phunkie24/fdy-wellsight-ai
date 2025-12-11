
'use client'
import { useQuery } from '@tanstack/react-query'
import { Activity, Clock } from 'lucide-react'
import { api } from '@/lib/api'
import { formatDistanceToNow } from 'date-fns'

export default function PredictionsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['predictions'],
    queryFn: () => api.predictions.recent(),
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Predictions</h1>
        <p className="text-gray-400 mt-1">Failure predictions and forecasts</p>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : data?.predictions && data.predictions.length > 0 ? (
        <div className="bg-dark-800 border border-dark-700 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-dark-700">
              <tr>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Well ID</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Component</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Probability</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Time to Failure</th>
                <th className="text-left py-4 px-6 text-sm font-medium text-gray-400">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {data.predictions.map((pred: any) => (
                <tr key={pred.prediction_id} className="border-t border-dark-700 hover:bg-dark-700/50">
                  <td className="py-4 px-6">
                    <div>
                      <div className="font-medium text-white">{pred.well_id}</div>
                      <div className="text-sm text-gray-400">{pred.well_name}</div>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-white">{pred.component}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <div className="w-24 bg-dark-600 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            pred.failure_probability >= 0.7 ? 'bg-red-500' :
                            pred.failure_probability >= 0.5 ? 'bg-yellow-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${pred.failure_probability * 100}%` }}
                        />
                      </div>
                      <span className="text-sm text-white font-medium">
                        {(pred.failure_probability * 100).toFixed(0)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2 text-white">
                      <Clock className="w-4 h-4" />
                      {formatDistanceToNow(new Date(pred.failure_time), { addSuffix: true })}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-white">{(pred.confidence * 100).toFixed(0)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-dark-800 border border-dark-700 rounded-xl p-12 text-center">
          <Activity className="w-12 h-12 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">No active predictions</p>
        </div>
      )}
    </div>
  )
}