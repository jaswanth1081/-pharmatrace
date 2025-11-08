import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const AlertsPage = () => {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    fetchAlerts()
    // Poll for new alerts every 10 seconds
    const interval = setInterval(fetchAlerts, 10000)
    return () => clearInterval(interval)
  }, [filter])

  const fetchAlerts = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE_URL}/alert`)
      let fetchedAlerts = response.data.alerts || []

      // Filter by severity
      if (filter !== 'all') {
        fetchedAlerts = fetchedAlerts.filter(alert => alert.severity === filter.toUpperCase())
      }

      setAlerts(fetchedAlerts)
    } catch (error) {
      console.error('Error fetching alerts:', error)
    } finally {
      setLoading(false)
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-600 text-white'
      case 'HIGH':
        return 'bg-orange-500 text-white'
      case 'MEDIUM':
        return 'bg-yellow-500 text-white'
      case 'LOW':
        return 'bg-blue-500 text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  const getTypeIcon = (type) => {
    switch (type) {
      case 'TEMPERATURE_VIOLATION':
        return '🌡️'
      case 'GPS_JUMP':
        return '📍'
      case 'SPOILAGE_RISK':
        return '⚠️'
      default:
        return '📢'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Alerts & Notifications</h2>
        <div className="flex space-x-2">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button
            onClick={fetchAlerts}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-sm"
          >
            Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-8">Loading alerts...</p>
      ) : alerts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">✅ No active alerts</p>
          <p className="text-gray-400 text-sm mt-2">All systems operating normally</p>
        </div>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className={`border-l-4 rounded-lg p-4 ${
                alert.severity === 'CRITICAL' ? 'border-red-600 bg-red-50' :
                alert.severity === 'HIGH' ? 'border-orange-500 bg-orange-50' :
                alert.severity === 'MEDIUM' ? 'border-yellow-500 bg-yellow-50' :
                'border-blue-500 bg-blue-50'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-2xl">{getTypeIcon(alert.type)}</span>
                    <h3 className="font-semibold text-gray-900">{alert.message}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getSeverityColor(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>Batch ID: <strong>{alert.batchId}</strong></p>
                    <p>Type: {alert.type}</p>
                    <p>Time: {new Date(alert.createdAt).toLocaleString()}</p>
                    {alert.details && Object.keys(alert.details).length > 0 && (
                      <details className="mt-2">
                        <summary className="cursor-pointer text-indigo-600 hover:text-indigo-800">
                          View Details
                        </summary>
                        <pre className="mt-2 p-2 bg-gray-100 rounded text-xs overflow-x-auto">
                          {JSON.stringify(alert.details, null, 2)}
                        </pre>
                      </details>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 text-sm text-gray-500 text-center">
        <p>Alerts auto-refresh every 10 seconds</p>
      </div>
    </div>
  )
}

export default AlertsPage

