'use client'
import { useQuery } from '@tanstack/react-query'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { api } from '@/lib/api'

export default function AlertsPage() {
  const { data } = useQuery({
    queryKey: ['alerts'],
    queryFn: () => api.alerts.list(),
  })

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Alerts</h1>
      {data?.alerts && data.alerts.length > 0 ? (
        <div className="space-y-3">
          {data.alerts.map((alert: any) => (
            <div key={alert.alert_id} className="bg-dark-800 border border-red-500/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-red-500" />
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-semibold text-white">{alert.well_name}</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-red-500/20 text-red-500">{alert.severity}</span>
                  </div>
                  <p className="text-gray-300">{alert.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-dark-800 border border-dark-700 rounded-xl p-12 text-center text-gray-400">
          No alerts
        </div>
      )}
    </div>
  )
}
