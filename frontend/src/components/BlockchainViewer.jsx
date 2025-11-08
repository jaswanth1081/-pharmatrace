import { useState } from 'react'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const BlockchainViewer = () => {
  const [batchId, setBatchId] = useState('')
  const [blockchainData, setBlockchainData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!batchId) return

    setLoading(true)
    setError(null)

    try {
      const response = await axios.get(`${API_BASE_URL}/verifyQR`, {
        params: { batchId }
      })
      setBlockchainData(response.data)
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch blockchain data')
      setBlockchainData(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Blockchain Ledger Viewer</h2>

      <form onSubmit={handleSearch} className="mb-6">
        <div className="flex space-x-2">
          <input
            type="text"
            value={batchId}
            onChange={(e) => setBatchId(e.target.value)}
            placeholder="Enter Batch ID (e.g., BATCH001)"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
          >
            {loading ? 'Loading...' : 'Search'}
          </button>
        </div>
      </form>

      {error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {blockchainData && (
        <div className="space-y-6">
          {/* Batch Info */}
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Batch Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">Batch ID:</span>
                <span className="ml-2 font-medium">{blockchainData.batch.batchId}</span>
              </div>
              <div>
                <span className="text-gray-600">Manufacturer:</span>
                <span className="ml-2 font-mono text-xs">{blockchainData.batch.manufacturer}</span>
              </div>
              <div>
                <span className="text-gray-600">Current Owner:</span>
                <span className="ml-2 font-mono text-xs">{blockchainData.batch.currentOwner}</span>
              </div>
              <div>
                <span className="text-gray-600">Status:</span>
                <span className="ml-2">{blockchainData.batch.status}</span>
              </div>
              <div>
                <span className="text-gray-600">FDA Approved:</span>
                <span className={`ml-2 ${blockchainData.batch.isApproved ? 'text-green-600' : 'text-red-600'}`}>
                  {blockchainData.batch.isApproved ? 'Yes' : 'No'}
                </span>
              </div>
              {blockchainData.batch.blockchainTxHash && (
                <div className="col-span-2">
                  <span className="text-gray-600">Blockchain TX:</span>
                  <code className="ml-2 text-xs font-mono bg-gray-100 px-2 py-1 rounded">
                    {blockchainData.batch.blockchainTxHash}
                  </code>
                </div>
              )}
            </div>
          </div>

          {/* Blockchain History */}
          {blockchainData.blockchain && blockchainData.blockchain.history && (
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Ownership Transfer History</h3>
              {blockchainData.blockchain.history.length === 0 ? (
                <p className="text-gray-500 text-sm">No transfers recorded yet</p>
              ) : (
                <div className="space-y-3">
                  {blockchainData.blockchain.history.map((transfer, idx) => (
                    <div key={idx} className="bg-gray-50 p-3 rounded">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-medium">Transfer #{idx + 1}</p>
                          <p className="text-xs text-gray-600">
                            From: <code className="font-mono">{transfer.from}</code>
                          </p>
                          <p className="text-xs text-gray-600">
                            To: <code className="font-mono">{transfer.to}</code>
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-gray-500">
                            {new Date(transfer.timestamp * 1000).toLocaleString()}
                          </p>
                          {transfer.txHash && (
                            <code className="text-xs font-mono text-gray-600">
                              {transfer.txHash.slice(0, 10)}...
                            </code>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Recent Alerts */}
          {blockchainData.alerts && blockchainData.alerts.length > 0 && (
            <div className="border rounded-lg p-4 border-red-200 bg-red-50">
              <h3 className="font-semibold mb-3 text-red-800">⚠️ Active Alerts</h3>
              <div className="space-y-2">
                {blockchainData.alerts.map((alert, idx) => (
                  <div key={idx} className="bg-white p-3 rounded">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-gray-600">Type: {alert.type} | Severity: {alert.severity}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {!blockchainData && !loading && (
        <div className="text-center text-gray-500 py-12">
          <p>Enter a Batch ID to view blockchain history</p>
        </div>
      )}
    </div>
  )
}

export default BlockchainViewer

