'use client'
import { useQuery } from '@tanstack/react-query'
import Link from 'next/link'
import { Droplet, MapPin, TrendingUp } from 'lucide-react'
import { api } from '@/lib/api'

export function WellsGrid() {
  const { data, isLoading } = useQuery({
    queryKey: ['wells-grid'],
    queryFn: () => api.wells.list(6, 0),
  })

  if (isLoading) {
    return (
      <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
        <h2 className="text-xl font-bold text-white mb-6">Recent Wells</h2>
        <div className="text-center py-8">
          <div className="inline-block w-6 h-6 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Recent Wells</h2>
        <Link
          href="/wells"
          className="text-sm text-primary-400 hover:text-primary-300 font-medium"
        >
          View All →
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {data?.wells.slice(0, 6).map((well: any) => (
          <Link
            key={well.well_id}
            href={`/wells/${well.well_id}`}
            className="bg-dark-700 border border-dark-600 rounded-lg p-4 hover:border-primary-500 transition-colors group"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-primary-600/20 p-2 rounded-lg group-hover:bg-primary-600/30 transition-colors">
                <Droplet className="w-5 h-5 text-primary-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white truncate">{well.well_id}</div>
                <div className="text-sm text-gray-400 truncate">{well.name}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-gray-400">
                <MapPin className="w-4 h-4" />
                <span>{well.county || 'N/A'}</span>
              </div>
              <div className={`flex items-center gap-1 ${
                well.status === 'NORMAL' ? 'text-green-500' : 'text-yellow-500'
              }`}>
                <TrendingUp className="w-4 h-4" />
                <span>{well.status}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
