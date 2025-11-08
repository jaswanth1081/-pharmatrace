import { useState, useEffect } from 'react'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const TrackingMap = ({ batches }) => {
  const [selectedBatch, setSelectedBatch] = useState(null)
  const [sensorData, setSensorData] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (selectedBatch) {
      fetchSensorData(selectedBatch)
    }
  }, [selectedBatch])

  const fetchSensorData = async (batchId) => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE_URL}/sensorData`, {
        params: { batchId, limit: 50 }
      })
      setSensorData(response.data.sensorData || [])
    } catch (error) {
      console.error('Error fetching sensor data:', error)
    } finally {
      setLoading(false)
    }
  }

  // Get unique GPS points for map
  const gpsPoints = sensorData
    .filter(d => d.gps && d.gps.latitude && d.gps.longitude)
    .map(d => ({
      lat: d.gps.latitude,
      lon: d.gps.longitude,
      temp: d.temperature,
      timestamp: d.timestamp
    }))

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Live Shipment Tracking</h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Batch
        </label>
        <select
          value={selectedBatch || ''}
          onChange={(e) => setSelectedBatch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
        >
          <option value="">-- Select a batch --</option>
          {batches.map(batch => (
            <option key={batch.batchId} value={batch.batchId}>
              {batch.batchId}
            </option>
          ))}
        </select>
      </div>

      {selectedBatch && (
        <>
          {/* Map View */}
          <div className="mb-6 border rounded-lg overflow-hidden" style={{ height: '400px', background: '#f0f0f0' }}>
            {gpsPoints.length > 0 ? (
              <div className="relative w-full h-full p-4">
                <div className="text-center text-gray-600 mt-40">
                  <p className="text-lg font-semibold mb-2">📍 GPS Tracking Map</p>
                  <p className="text-sm">Map integration with Google Maps/Leaflet would go here</p>
                  <div className="mt-4 space-y-2">
                    {gpsPoints.slice(0, 5).map((point, idx) => (
                      <div key={idx} className="text-xs bg-white p-2 rounded shadow">
                        Point {idx + 1}: ({point.lat.toFixed(4)}, {point.lon.toFixed(4)}) - {point.temp}°C
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                No GPS data available
              </div>
            )}
          </div>

          {/* Sensor Data Table */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Recent Sensor Readings</h3>
            {loading ? (
              <p>Loading...</p>
            ) : sensorData.length === 0 ? (
              <p className="text-gray-500">No sensor data available</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Temperature (°C)</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Humidity (%)</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">GPS</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {sensorData.slice(0, 20).map((data, idx) => (
                      <tr key={idx} className={data.hasAlert ? 'bg-red-50' : ''}>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {new Date(data.timestamp).toLocaleTimeString()}
                        </td>
                        <td className={`px-4 py-3 text-sm font-medium ${
                          data.temperature > 8 || data.temperature < 2 ? 'text-red-600' : 'text-gray-900'
                        }`}>
                          {data.temperature}°C
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {data.humidity}%
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 font-mono">
                          {data.gps?.latitude ? `${data.gps.latitude.toFixed(4)}, ${data.gps.longitude.toFixed(4)}` : 'N/A'}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {data.hasAlert ? (
                            <span className="text-red-600 font-medium">⚠️ Alert</span>
                          ) : (
                            <span className="text-green-600">✓ OK</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default TrackingMap

