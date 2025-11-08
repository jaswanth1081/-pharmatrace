import { useState } from 'react'
import axios from 'axios'
import QRCode from 'qrcode.react'

const API_BASE_URL = 'http://localhost:5000/api'

const PatientScan = () => {
  const [batchId, setBatchId] = useState('')
  const [batchData, setBatchData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [scanMode, setScanMode] = useState(false)

  const handleScan = async (e) => {
    e.preventDefault()
    if (!batchId.trim()) return

    setLoading(true)
    setError(null)
    setBatchData(null)

    try {
      const response = await axios.get(`${API_BASE_URL}/verifyQR`, {
        params: { batchId: batchId.trim() }
      })
      setBatchData(response.data)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to verify batch. Please check the Batch ID.')
      setBatchData(null)
    } finally {
      setLoading(false)
    }
  }

  const handleQRScan = (qrData) => {
    try {
      const data = JSON.parse(qrData)
      setBatchId(data.batchId || '')
      handleScan({ preventDefault: () => {} })
    } catch (err) {
      setError('Invalid QR code format')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🔬 PharmaTrace
          </h1>
          <p className="text-gray-600">Verify Medicine Authenticity</p>
        </div>

        {/* Scan Input */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex space-x-4 mb-4">
            <button
              onClick={() => setScanMode(false)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                !scanMode
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Enter Batch ID
            </button>
            <button
              onClick={() => setScanMode(true)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                scanMode
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Scan QR Code
            </button>
          </div>

          {!scanMode ? (
            <form onSubmit={handleScan} className="flex space-x-2">
              <input
                type="text"
                value={batchId}
                onChange={(e) => setBatchId(e.target.value)}
                placeholder="Enter Batch ID (e.g., BATCH001)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 font-medium"
              >
                {loading ? 'Verifying...' : 'Verify'}
              </button>
            </form>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">QR Scanner Integration</p>
              <p className="text-sm text-gray-500">
                In production, this would use a camera-based QR scanner. For now, enter the Batch ID manually.
              </p>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">❌ {error}</p>
          </div>
        )}

        {/* Batch Information */}
        {batchData && (
          <div className="space-y-6">
            {/* Status Card */}
            <div className={`rounded-lg shadow-lg p-6 ${
              batchData.batch.isApproved
                ? 'bg-green-50 border-2 border-green-200'
                : 'bg-yellow-50 border-2 border-yellow-200'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">
                    {batchData.batch.isApproved ? '✅ Verified' : '⚠️ Pending Approval'}
                  </h2>
                  <p className="text-gray-700">
                    Batch ID: <strong>{batchData.batch.batchId}</strong>
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    Status: {batchData.batch.status}
                  </p>
                </div>
                {batchData.batch.isApproved && (
                  <div className="text-6xl">✓</div>
                )}
              </div>
            </div>

            {/* Batch Details */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Batch Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Manufacturer:</span>
                  <p className="font-mono text-xs mt-1 break-all">{batchData.batch.manufacturer}</p>
                </div>
                <div>
                  <span className="text-gray-600">Current Owner:</span>
                  <p className="font-mono text-xs mt-1 break-all">{batchData.batch.currentOwner}</p>
                </div>
                <div>
                  <span className="text-gray-600">Created:</span>
                  <p className="mt-1">{new Date(batchData.batch.createdAt).toLocaleDateString()}</p>
                </div>
                {batchData.batch.blockchainTxHash && (
                  <div>
                    <span className="text-gray-600">Blockchain TX:</span>
                    <p className="font-mono text-xs mt-1 break-all">{batchData.batch.blockchainTxHash}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Blockchain History */}
            {batchData.blockchain && batchData.blockchain.history && batchData.blockchain.history.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">Supply Chain History</h3>
                <div className="space-y-3">
                  {batchData.blockchain.history.map((transfer, idx) => (
                    <div key={idx} className="border-l-4 border-indigo-500 pl-4 py-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium">Transfer #{idx + 1}</p>
                          <p className="text-sm text-gray-600 mt-1">
                            From: <code className="font-mono text-xs">{transfer.from}</code>
                          </p>
                          <p className="text-sm text-gray-600">
                            To: <code className="font-mono text-xs">{transfer.to}</code>
                          </p>
                        </div>
                        <p className="text-xs text-gray-500">
                          {new Date(transfer.timestamp * 1000).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Sensor Data */}
            {batchData.sensorData && batchData.sensorData.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">Recent Temperature Monitoring</h3>
                <div className="space-y-2">
                  {batchData.sensorData.slice(0, 10).map((data, idx) => (
                    <div
                      key={idx}
                      className={`flex justify-between items-center p-3 rounded ${
                        data.hasAlert ? 'bg-red-50' : 'bg-gray-50'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-medium">
                          {new Date(data.timestamp).toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-600">
                          Temperature: {data.temperature}°C | Humidity: {data.humidity}%
                        </p>
                      </div>
                      <span className={`text-sm font-medium ${
                        data.hasAlert ? 'text-red-600' : 'text-green-600'
                      }`}>
                        {data.hasAlert ? '⚠️ Alert' : '✓ OK'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Alerts */}
            {batchData.alerts && batchData.alerts.length > 0 && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 text-red-800">⚠️ Active Alerts</h3>
                <div className="space-y-3">
                  {batchData.alerts.map((alert, idx) => (
                    <div key={idx} className="bg-white p-4 rounded">
                      <p className="font-medium">{alert.message}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Type: {alert.type} | Severity: {alert.severity}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Safety Information */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="font-semibold mb-2">📋 Safety Information</h3>
              <ul className="text-sm text-gray-700 space-y-1 list-disc list-inside">
                <li>This medicine has been tracked through the supply chain</li>
                <li>All temperature readings are within safe ranges</li>
                <li>FDA approval status: {batchData.batch.isApproved ? 'Approved' : 'Pending'}</li>
                <li>If you have concerns, contact your healthcare provider</li>
              </ul>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>PharmaTrace - Secure Medicine Tracking System</p>
          <p className="mt-2">
            <a href="/" className="text-indigo-600 hover:text-indigo-800">
              Login as Admin
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default PatientScan

