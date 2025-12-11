'use client'
import { useQuery } from '@tanstack/react-query'
import { BarChart } from 'lucide-react'
import { api } from '@/lib/api'

export default function AnalyticsPage() {
  const { data } = useQuery({
    queryKey: ['analytics-summary'],
    queryFn: api.analytics.summary,
  })

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Analytics</h1>
      {data && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <BarChart className="w-6 h-6 text-primary-400" />
              <h2 className="text-xl font-bold text-white">Top Operators</h2>
            </div>
            <div className="space-y-3">
              {data.top_operators?.map((op: any, i: number) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">{op.operator || 'Unknown'}</span>
                    <span className="text-white font-semibold">{op.well_count} wells</span>
                  </div>
                  <div className="w-full bg-dark-600 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-primary-500"
                      style={{ width: `${(op.well_count / data.total_wells) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <BarChart className="w-6 h-6 text-accent-orange" />
              <h2 className="text-xl font-bold text-white">Top Counties</h2>
            </div>
            <div className="space-y-3">
              {data.top_counties?.map((county: any, i: number) => (
                <div key={i}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-400">{county.county || 'Unknown'}</span>
                    <span className="text-white font-semibold">{county.well_count} wells</span>
                  </div>
                  <div className="w-full bg-dark-600 rounded-full h-2">
                    <div
                      className="h-2 rounded-full bg-accent-orange"
                      style={{ width: `${(county.well_count / data.total_wells) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
