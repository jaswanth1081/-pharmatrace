import { useState, useEffect } from 'react'
import axios from 'axios'
import BatchCreation from './BatchCreation'
import TrackingMap from './TrackingMap'
import BlockchainViewer from './BlockchainViewer'
import AlertsPage from './AlertsPage'

const API_BASE_URL = 'http://localhost:5000/api'

const Dashboard = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('batches')
  const [batches, setBatches] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      fetchBatches()
    }
  }, [user])

  const fetchBatches = async () => {
    try {
      setLoading(true)
      const response = await axios.get(`${API_BASE_URL}/batches`)
      setBatches(response.data.batches || [])
    } catch (error) {
      console.error('Error fetching batches:', error)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'batches', label: 'Batches', icon: '📦' },
    { id: 'create', label: 'Create Batch', icon: '➕', roles: ['Manufacturer'] },
    { id: 'tracking', label: 'Tracking Map', icon: '🗺️' },
    { id: 'blockchain', label: 'Blockchain Ledger', icon: '⛓️' },
    { id: 'alerts', label: 'Alerts', icon: '⚠️' }
  ].filter(tab => !tab.roles || tab.roles.includes(user.role))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">PharmaTrace</h1>
              <p className="text-sm text-gray-600">Welcome, {user.name} ({user.role})</p>
            </div>
            <button
              onClick={onLogout}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex space-x-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-indigo-500 text-indigo-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-8">
        {activeTab === 'batches' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold mb-4">Batches</h2>
            {loading ? (
              <p>Loading...</p>
            ) : batches.length === 0 ? (
              <p className="text-gray-500">No batches found</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Batch ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Manufacturer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Current Owner</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Approved</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {batches.map(batch => (
                      <tr key={batch.batchId} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {batch.batchId}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {batch.manufacturer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {batch.currentOwner}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            batch.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                            batch.status === 'IN_TRANSIT' ? 'bg-blue-100 text-blue-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {batch.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {batch.isApproved ? (
                            <span className="text-green-600">✓</span>
                          ) : (
                            <span className="text-red-600">✗</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {new Date(batch.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'create' && <BatchCreation onBatchCreated={fetchBatches} />}
        {activeTab === 'tracking' && <TrackingMap batches={batches} />}
        {activeTab === 'blockchain' && <BlockchainViewer />}
        {activeTab === 'alerts' && <AlertsPage />}
      </div>
    </div>
  )
}

export default Dashboard

