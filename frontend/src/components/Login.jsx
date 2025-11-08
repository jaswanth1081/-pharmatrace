import { useState } from 'react'
import axios from 'axios'

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'FDA'
  })

  const roles = [
    { value: 'FDA', label: 'FDA', color: 'bg-purple-600' },
    { value: 'Manufacturer', label: 'Manufacturer', color: 'bg-blue-600' },
    { value: 'Distributor', label: 'Distributor', color: 'bg-green-600' },
    { value: 'Pharmacy', label: 'Pharmacy', color: 'bg-orange-600' }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // For demo purposes, we'll authenticate locally
    // In production, this would call the backend API
    const demoUsers = {
      'fda@pharmatrace.com': { name: 'FDA Admin', role: 'FDA' },
      'manufacturer@pharmatrace.com': { name: 'ABC Pharma', role: 'Manufacturer' },
      'distributor@pharmatrace.com': { name: 'XYZ Logistics', role: 'Distributor' },
      'pharmacy@pharmatrace.com': { name: 'City Pharmacy', role: 'Pharmacy' }
    }

    const user = demoUsers[formData.email.toLowerCase()]
    if (user && formData.password.length > 0) {
      onLogin(user)
    } else {
      alert('Invalid credentials. Use demo emails: fda@pharmatrace.com, manufacturer@pharmatrace.com, etc.')
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            PharmaTrace
          </h1>
          <p className="text-gray-600">
            IoT + Blockchain Medicine Tracking System
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="fda@pharmatrace.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role
            </label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              {roles.map(role => (
                <option key={role.value} value={role.value}>
                  {role.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200 shadow-lg"
          >
            Login
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm text-gray-600 text-center mb-3">
            Demo Credentials:
          </p>
          <div className="space-y-2 text-xs text-gray-500">
            <p>• FDA: fda@pharmatrace.com</p>
            <p>• Manufacturer: manufacturer@pharmatrace.com</p>
            <p>• Distributor: distributor@pharmatrace.com</p>
            <p>• Pharmacy: pharmacy@pharmatrace.com</p>
            <p className="text-center mt-3">Password: any (for demo)</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

