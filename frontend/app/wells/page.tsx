
'use client'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import Link from 'next/link'
import { Droplet, MapPin, ChevronRight } from 'lucide-react'
import { api } from '@/lib/api'

export default function WellsPage() {
  const [page, setPage] = useState(0)
  const [status, setStatus] = useState<string | undefined>()
  
  const { data, isLoading } = useQuery({
    queryKey: ['wells', page, status],
    queryFn: () => api.wells.list(50, page * 50, status),
  })

  const statusColors = {
    NORMAL: 'bg-green-500/10 text-green-500',
    WARNING: 'bg-yellow-500/10 text-yellow-500',
    CRITICAL: 'bg-red-500/10 text-red-500',
    OFFLINE: 'bg-gray-500/10 text-gray-500',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Wells</h1>
          <p className="text-gray-400 mt-1">
            {data?.total || 0} total wells from Oklahoma database
          </p>
        </div>
        
        <select
          value={status || 'all'}
          onChange={(e) => setStatus(e.target.value === 'all' ? undefined : e.target.value)}
          className="px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white"
        >
          <option value="all">All Status</option>
          <option value="NORMAL">Normal</option>
          <option value="WARNING">Warning</option>
          <option value="CRITICAL">Critical</option>
          <option value="OFFLINE">Offline</option>
        </select>
      </div>

      {isLoading ? (
        <div className="text-center py-12">
          <div className="inline-block w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {data?.wells.map((well: any) => (
              <Link
                key={well.well_id}
                href={`/wells/${well.well_id}`}
                className="bg-dark-800 border border-dark-700 rounded-xl p-6 hover:border-primary-500 transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-600/20 p-2 rounded-lg">
                      <Droplet className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-white">{well.well_id}</div>
                      <div className="text-sm text-gray-400">{well.name}</div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${statusColors[well.status as keyof typeof statusColors] || 'bg-gray-500/10 text-gray-500'}`}>
                    {well.status}
                  </span>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-400">
                    <MapPin className="w-4 h-4" />
                    <span>{well.county} County</span>
                  </div>
                  {well.operator && (
                    <div className="text-gray-400">
                      Operator: {well.operator}
                    </div>
                  )}
                </div>
                
                <div className="mt-4 pt-4 border-t border-dark-700 flex items-center justify-between text-sm">
                  <span className="text-gray-400">View Details</span>
                  <ChevronRight className="w-4 h-4 text-primary-400" />
                </div>
              </Link>
            ))}
          </div>

          {data && data.total > 50 && (
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white disabled:opacity-50"
              >
                Previous
              </button>
              <span className="text-gray-400">
                Page {page + 1} of {Math.ceil(data.total / 50)}
              </span>
              <button
                onClick={() => setPage(p => p + 1)}
                disabled={(page + 1) * 50 >= data.total}
                className="px-4 py-2 bg-dark-800 border border-dark-600 rounded-lg text-white disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}