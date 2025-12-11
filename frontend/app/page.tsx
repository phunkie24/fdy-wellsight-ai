
'use client'
import { useQuery } from '@tanstack/react-query'
import { KPICards } from '@/components/dashboard/KPICards'
import { WellsGrid } from '@/components/dashboard/WellsGrid'
import { RecentPredictions } from '@/components/dashboard/RecentPredictions'
import { AlertsPanel } from '@/components/dashboard/AlertsPanel'
import { api } from '@/lib/api'

export default function DashboardPage() {
  const { data: summary } = useQuery({
    queryKey: ['analytics-summary'],
    queryFn: api.analytics.summary,
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-gray-400 mt-1">Monitor your wells in real-time</p>
      </div>
      
      <KPICards summary={summary} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WellsGrid />
        </div>
        <div>
          <AlertsPanel />
        </div>
      </div>
      
      <RecentPredictions />
    </div>
  )
}