'use client'
import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { api } from '@/lib/api'

export function AlertsPanel() {
  const { data, isLoading } = useQuery({
    queryKey: ['alerts-panel'],
    queryFn: () => api.alerts.list(),
  })

  if (isLoading) {
    return (
      <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Recent Alerts</h2>
        <div className="text-center py-8">
          <div className="inline-block w-6 h-6 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  const alerts = data?.alerts.slice(0, 5) || []

  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Recent Alerts</h2>
        <Link
          href="/alerts"
          className="text-sm text-primary-400 hover:text-primary-300 font-medium"
        >
          View All →
        </Link>
      </div>
      
      {alerts.length > 0 ? (
        <div className="space-y-3">
          {alerts.map((alert: any) => {
            const severityColors = {
              CRITICAL: 'border-red-500/20 bg-red-500/10',
              HIGH: 'border-orange-500/20 bg-orange-500/10',
              MEDIUM: 'border-yellow-500/20 bg-yellow-500/10',
              LOW: 'border-blue-500/20 bg-blue-500/10',
            }
            
            const iconColors = {
              CRITICAL: 'text-red-500',
              HIGH: 'text-orange-500',
              MEDIUM: 'text-yellow-500',
              LOW: 'text-blue-500',
            }
            
            return (
              <div
                key={alert.alert_id}
                className={`border rounded-lg p-4 ${
                  severityColors[alert.severity as keyof typeof severityColors] ||
                  severityColors.MEDIUM
                }`}
              >
                <div className="flex items-start gap-3">
                  <AlertCircle
                    className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                      iconColors[alert.severity as keyof typeof iconColors] ||
                      iconColors.MEDIUM
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-white text-sm">
                        {alert.well_name}
                      </span>
                      {alert.acknowledged && (
                        <CheckCircle className="w-3 h-3 text-green-500" />
                      )}
                    </div>
                    <p className="text-sm text-gray-300 line-clamp-2">{alert.message}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                      <Clock className="w-3 h-3" />
                      <span>Just now</span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-400">
          <AlertCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
          <p>No recent alerts</p>
        </div>
      )}
    </div>
  )
}
