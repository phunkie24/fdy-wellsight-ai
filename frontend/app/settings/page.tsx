'use client'
import { useState } from 'react'
import { Save, User, Bell, Database, Shield, Palette, Globe } from 'lucide-react'

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'database', label: 'Database', icon: Database },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'api', label: 'API Settings', icon: Globe },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Manage your application preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-dark-700'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          <div className="bg-dark-800 border border-dark-700 rounded-xl p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Profile Settings</h2>
                  <p className="text-sm text-gray-400 mb-6">Update your personal information</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Role
                    </label>
                    <select className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500">
                      <option>Administrator</option>
                      <option>Engineer</option>
                      <option>Operator</option>
                      <option>Viewer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      placeholder="Your Company"
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Notification Preferences</h2>
                  <p className="text-sm text-gray-400 mb-6">Choose how you want to be notified</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-dark-700">
                    <div>
                      <div className="font-medium text-white">Critical Alerts</div>
                      <div className="text-sm text-gray-400">
                        Get notified about critical well failures
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-dark-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-dark-700">
                    <div>
                      <div className="font-medium text-white">Prediction Alerts</div>
                      <div className="text-sm text-gray-400">
                        Notify about high-probability failure predictions
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-dark-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-dark-700">
                    <div>
                      <div className="font-medium text-white">Email Notifications</div>
                      <div className="text-sm text-gray-400">
                        Receive email summaries and reports
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-dark-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between py-3 border-b border-dark-700">
                    <div>
                      <div className="font-medium text-white">SMS Alerts</div>
                      <div className="text-sm text-gray-400">
                        Critical alerts via SMS
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-dark-600 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* Database Tab */}
            {activeTab === 'database' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Database Configuration</h2>
                  <p className="text-sm text-gray-400 mb-6">
                    Configure database connections and CSV data source
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      PostgreSQL Host
                    </label>
                    <input
                      type="text"
                      value="postgres"
                      readOnly
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Database Name
                    </label>
                    <input
                      type="text"
                      value="wellsight"
                      readOnly
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      CSV Data Source
                    </label>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value="/app/data/rdbms-wells.csv"
                        readOnly
                        className="flex-1 px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-gray-400"
                      />
                      <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                        Reload
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Oklahoma well data is automatically loaded from this CSV file
                    </p>
                  </div>

                  <div className="bg-dark-700 border border-dark-600 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-300">Connection Status</span>
                      <span className="text-xs px-2 py-1 bg-green-500/20 text-green-500 rounded">
                        Connected
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 space-y-1">
                      <div>• PostgreSQL: Connected</div>
                      <div>• Redis: Connected</div>
                      <div>• InfluxDB: Connected</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Security Settings</h2>
                  <p className="text-sm text-gray-400 mb-6">Manage your password and security</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Confirm New Password
                    </label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500"
                    />
                  </div>

                  <div className="pt-4 border-t border-dark-700">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-white">Two-Factor Authentication</div>
                        <div className="text-sm text-gray-400">
                          Add an extra layer of security
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm">
                        Enable
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">Appearance</h2>
                  <p className="text-sm text-gray-400 mb-6">Customize how the app looks</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Theme
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      <button className="bg-dark-700 border-2 border-primary-600 rounded-lg p-4 text-center hover:bg-dark-600 transition-colors">
                        <div className="mb-2 text-white">🌙</div>
                        <div className="text-sm font-medium text-white">Dark</div>
                        <div className="text-xs text-gray-400">Current</div>
                      </button>
                      <button className="bg-dark-700 border-2 border-dark-600 rounded-lg p-4 text-center hover:bg-dark-600 transition-colors">
                        <div className="mb-2 text-white">☀️</div>
                        <div className="text-sm font-medium text-white">Light</div>
                        <div className="text-xs text-gray-400">Coming soon</div>
                      </button>
                      <button className="bg-dark-700 border-2 border-dark-600 rounded-lg p-4 text-center hover:bg-dark-600 transition-colors">
                        <div className="mb-2 text-white">🖥️</div>
                        <div className="text-sm font-medium text-white">Auto</div>
                        <div className="text-xs text-gray-400">Coming soon</div>
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-3">
                      Accent Color
                    </label>
                    <div className="flex gap-3">
                      <button className="w-12 h-12 rounded-lg bg-primary-600 border-2 border-white" />
                      <button className="w-12 h-12 rounded-lg bg-accent-orange border-2 border-transparent" />
                      <button className="w-12 h-12 rounded-lg bg-green-500 border-2 border-transparent" />
                      <button className="w-12 h-12 rounded-lg bg-blue-500 border-2 border-transparent" />
                      <button className="w-12 h-12 rounded-lg bg-red-500 border-2 border-transparent" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Sidebar Width
                    </label>
                    <select className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-white focus:outline-none focus:border-primary-500">
                      <option>Compact</option>
                      <option>Normal (Default)</option>
                      <option>Wide</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* API Settings Tab */}
            {activeTab === 'api' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-4">API Configuration</h2>
                  <p className="text-sm text-gray-400 mb-6">
                    Configure API endpoints and connections
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      API Base URL
                    </label>
                    <input
                      type="text"
                      value="http://api:8000"
                      readOnly
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-gray-400"
                    />
                    <p className="text-xs text-gray-500 mt-2">
                      Internal Docker networking - do not change
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      API Version
                    </label>
                    <input
                      type="text"
                      value="/api/v1"
                      readOnly
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-gray-400"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      WebSocket URL
                    </label>
                    <input
                      type="text"
                      value="ws://api:8000"
                      readOnly
                      className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-lg text-gray-400"
                    />
                  </div>

                  <div className="bg-dark-700 border border-dark-600 rounded-lg p-4">
                    <div className="text-sm font-medium text-gray-300 mb-3">API Status</div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Health Check</span>
                        <span className="text-green-500">✓ Online</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Last Response Time</span>
                        <span className="text-white">45ms</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Rate Limit</span>
                        <span className="text-white">1000/min</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="flex items-center justify-between pt-6 mt-6 border-t border-dark-700">
              <div>
                {saved && (
                  <span className="text-sm text-green-500 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Settings saved successfully
                  </span>
                )}
              </div>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                <Save className="w-4 h-4" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
