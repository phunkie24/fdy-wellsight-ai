'use client'
import { TrendingUp, AlertTriangle, Droplet, Activity } from 'lucide-react'

interface KPICardsProps {
  summary?: {
    total_wells?: number
    active_wells?: number
    wells_at_risk?: number
    recent_predictions?: number
  }
}

export function KPICards({ summary }: KPICardsProps) {
  const kpis = [
    {
      label: 'Total Wells',
      value: summary?.total_wells || 0,
      icon: Droplet,
      color: 'bg-blue-500',
      trend: '+12%',
    },
    {
      label: 'Active Wells',
      value: summary?.active_wells || 0,
      icon: TrendingUp,
      color: 'bg-green-500',
      trend: '+8%',
    },
    {
      label: 'Wells at Risk',
      value: summary?.wells_at_risk || 0,
      icon: AlertTriangle,
      color: 'bg-accent-orange',
      trend: '-3%',
    },
    {
      label: 'Predictions',
      value: summary?.recent_predictions || 0,
      icon: Activity,
      color: 'bg-primary-600',
      trend: '+15%',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {kpis.map((kpi) => (
        <div
          key={kpi.label}
          className="bg-dark-800 border border-dark-700 rounded-xl p-6 hover:border-primary-500/50 transition-colors"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`${kpi.color} p-3 rounded-lg`}>
              <kpi.icon className="w-6 h-6 text-white" />
            </div>
            <span className="text-sm text-green-500 font-medium">{kpi.trend}</span>
          </div>
          
          <div className="text-3xl font-bold text-white mb-1">
            {kpi.value.toLocaleString()}
          </div>
          
          <div className="text-sm text-gray-400">{kpi.label}</div>
        </div>
      ))}
    </div>
  )
}
