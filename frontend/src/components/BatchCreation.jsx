import { useState } from 'react'
import axios from 'axios'
import QRCode from 'qrcode.react'

const API_BASE_URL = 'http://localhost:5000/api'

const BatchCreation = ({ onBatchCreated }) => {
  const [formData, setFormData] = useState({
    batchId: '',
    manufacturer: '0x' + Math.random().toString(16).substr(2, 40),
    metadata: {
      productName: '',
      quantity: '',
      expiryDate: ''
    }
  })
  const [loading, setLoading] = useState(false)
  const [createdBatch, setCreatedBatch] = useState(null)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await axios.post(`${API_BASE_URL}/registerBatch`, {
        batchId: formData.batchId,
        manufacturer: formData.manufacturer,
        metadata: formData.metadata
      })

      setCreatedBatch(response.data.batch)
      onBatchCreated && onBatchCreated()
      
      // Reset form
      setFormData({
        batchId: '',
        manufacturer: '0x' + Math.random().toString(16).substr(2, 40),
        metadata: {
          productName: '',
          quantity: '',
          expiryDate: ''
        }
      })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create batch')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.startsWith('metadata.')) {
      const metadataKey = name.split('.')[1]
      setFormData({
        ...formData,
        metadata: {
          ...formData.metadata,
          [metadataKey]: value
        }
      })
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold mb-6">Create New Batch</h2>

      {createdBatch && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-medium mb-2">✓ Batch created successfully!</p>
          <div className="flex items-center space-x-6">
            <div>
              <p className="text-sm text-gray-600">Batch ID: <strong>{createdBatch.batchId}</strong></p>
              <p className="text-sm text-gray-600">Blockchain TX: <code className="text-xs">{createdBatch.blockchainTxHash || 'Pending'}</code></p>
            </div>
            {createdBatch.qrCode && (
              <div className="border p-2 bg-white rounded">
                <img src={createdBatch.qrCode} alt="QR Code" className="w-32 h-32" />
              </div>
            )}
          </div>
        </div>
      )}

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Batch ID *
          </label>
          <input
            type="text"
            name="batchId"
            value={formData.batchId}
            onChange={handleChange}
            placeholder="BATCH001"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Manufacturer Address
          </label>
          <input
            type="text"
            name="manufacturer"
            value={formData.manufacturer}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 font-mono text-sm"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              type="text"
              name="metadata.productName"
              value={formData.metadata.productName}
              onChange={handleChange}
              placeholder="Vaccine XYZ"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Quantity
            </label>
            <input
              type="number"
              name="metadata.quantity"
              value={formData.metadata.quantity}
              onChange={handleChange}
              placeholder="1000"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Expiry Date
          </label>
          <input
            type="date"
            name="metadata.expiryDate"
            value={formData.metadata.expiryDate}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? 'Creating...' : 'Create Batch'}
        </button>
      </form>
    </div>
  )
}

export default BatchCreation

