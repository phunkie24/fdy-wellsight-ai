
'use client'
import { useQuery } from '@tanstack/react-query'
import { useParams } from 'next/navigation'
import { ArrowLeft, MapPin, Building2, Droplet } from 'lucide-react'
import Link from 'next/link'
import { api } from '@/lib/api'

export default function WellDetailPage() {
  const params = useParams()
  const wellId = params.id as string
  
  const { data: well, isLoading } = useQuery({
    queryKey: ['well', wellId],
    queryFn: () => api.wells.get(wellId),
  })

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  if (!well) {
    return <div className="text-center py-12 text-gray-400">Well not found</div>
  }

  return (
    <div className="space-y-6">
      <Link href="/wells" className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300">
        <ArrowLeft className="w-4 h-4" />
        Back to Wells
      </Link>

      <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">{well.well_id}</h1>
            <p className="text-gray-400 mt-1">{well.name}</p>
          </div>
          <span className={`px-3 py-1 rounded text-sm font-medium ${
            well.status === 'NORMAL' ? 'bg-green-500/10 text-green-500' :
            well.status === 'WARNING' ? 'bg-yellow-500/10 text-yellow-500' :
            well.status === 'CRITICAL' ? 'bg-red-500/10 text-red-500' :
            'bg-gray-500/10 text-gray-500'
          }`}>
            {well.status}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-sm text-gray-400 mb-1">Operator</div>
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-gray-400" />
              <span className="text-white">{well.operator || 'N/A'}</span>
            </div>
          </div>
          
          <div>
            <div className="text-sm text-gray-400 mb-1">County</div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <span className="text-white">{well.county || 'N/A'}</span>
            </div>
          </div>
          
          <div>
            <div className="text-sm text-gray-400 mb-1">Well Type</div>
            <div className="flex items-center gap-2">
              <Droplet className="w-4 h-4 text-gray-400" />
              <span className="text-white">{well.well_type || 'N/A'}</span>
            </div>
          </div>
          
          <div>
            <div className="text-sm text-gray-400 mb-1">Location</div>
            <div className="text-white">
              {well.latitude && well.longitude 
                ? `${well.latitude.toFixed(4)}, ${well.longitude.toFixed(4)}`
                : 'N/A'}
            </div>
          </div>
        </div>
      </div>

      {well.latest_reading && (
        <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Latest Sensor Reading</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <div className="text-sm text-gray-400">Pressure</div>
              <div className="text-lg font-semibold text-white">{well.latest_reading.pressure_psi} PSI</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Temperature</div>
              <div className="text-lg font-semibold text-white">{well.latest_reading.temp_f}°F</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Vibration</div>
              <div className="text-lg font-semibold text-white">{well.latest_reading.vibration_mms} mm/s</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Flow Rate</div>
              <div className="text-lg font-semibold text-white">{well.latest_reading.flow_bbl_day} bbl/day</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Pump RPM</div>
              <div className="text-lg font-semibold text-white">{well.latest_reading.pump_rpm}</div>
            </div>
            <div>
              <div className="text-sm text-gray-400">Motor Current</div>
              <div className="text-lg font-semibold text-white">{well.latest_reading.motor_current_amps} A</div>
            </div>
          </div>
        </div>
      )}

      {well.active_prediction && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6">
          <h2 className="text-xl font-bold text-red-400 mb-4">Active Prediction</h2>
          <div className="space-y-3">
            <div>
              <span className="text-sm text-gray-400">Failure Probability: </span>
              <span className="text-lg font-semibold text-white">{(well.active_prediction.failure_probability * 100).toFixed(1)}%</span>
            </div>
            <div>
              <span className="text-sm text-gray-400">Component: </span>
              <span className="text-white">{well.active_prediction.component}</span>
            </div>
            <div>
              <span className="text-sm text-gray-400">Root Cause: </span>
              <span className="text-white">{well.active_prediction.root_cause}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}