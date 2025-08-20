import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Settings as SettingsIcon,
  User,
  Shield,
  Bell,
  Palette,
  Database,
  Key,
  Globe,
  Monitor,
  Save,
  RefreshCw,
  Download,
  Upload,
  Trash2,
  Eye,
  EyeOff,
  Check,
  X,
  AlertTriangle,
  Lock,
  Unlock,
  Moon,
  Sun,
  Smartphone,
  Mail,
  MessageSquare
} from 'lucide-react'
import { useWeb3 } from '../contexts/Web3Context'
import toast from 'react-hot-toast'

const Settings = () => {
  const { account, updateAIModel } = useWeb3()
  const [activeTab, setActiveTab] = useState('general')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [unsavedChanges, setUnsavedChanges] = useState(false)

  // Settings state
  const [settings, setSettings] = useState({
    // General Settings
    general: {
      siteName: 'AI Fraud Detection System',
      timezone: 'UTC',
      language: 'en',
      dateFormat: 'MM/DD/YYYY',
      theme: 'light',
      autoSave: true,
      sessionTimeout: 30
    },
    
    // Security Settings
    security: {
      twoFactorAuth: false,
      passwordExpiry: 90,
      loginAttempts: 5,
      sessionSecurity: 'high',
      ipWhitelist: '',
      encryptionLevel: 'AES-256',
      auditLogging: true,
      suspiciousActivityAlerts: true
    },
    
    // AI Model Settings
    aiModel: {
      accuracy: 94.2,
      sensitivity: 'high',
      learningRate: 0.001,
      batchSize: 32,
      epochs: 100,
      autoRetrain: true,
      retrainInterval: 24,
      modelVersion: '2.1.0',
      lastUpdated: new Date().toISOString()
    },
    
    // Notification Settings
    notifications: {
      emailAlerts: true,
      smsAlerts: false,
      pushNotifications: true,
      alertThreshold: 'medium',
      digestFrequency: 'daily',
      quietHours: {
        enabled: false,
        start: '22:00',
        end: '08:00'
      },
      channels: {
        email: 'admin@company.com',
        sms: '+1234567890',
        slack: '#security-alerts'
      }
    },
    
    // Blockchain Settings
    blockchain: {
      network: 'ganache',
      gasLimit: 500000,
      gasPrice: 20,
      confirmations: 1,
      autoApprove: false,
      contractAddress: '0x...',
      rpcUrl: 'http://127.0.0.1:7545',
      chainId: 1337
    },
    
    // API Settings
    api: {
      rateLimit: 1000,
      timeout: 30,
      retries: 3,
      caching: true,
      compression: true,
      cors: true,
      apiKey: '••••••••••••••••',
      webhookUrl: ''
    }
  })

  const tabs = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'aimodel', label: 'AI Model', icon: Monitor },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'blockchain', label: 'Blockchain', icon: Database },
    { id: 'api', label: 'API', icon: Globe }
  ]

  useEffect(() => {
    // Load settings from localStorage or API
    const savedSettings = localStorage.getItem('fraudDetectionSettings')
    if (savedSettings) {
      setSettings(JSON.parse(savedSettings))
    }
  }, [])

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }))
    setUnsavedChanges(true)
  }

  const handleNestedSettingChange = (category, parentKey, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [parentKey]: {
          ...prev[category][parentKey],
          [key]: value
        }
      }
    }))
    setUnsavedChanges(true)
  }

  const saveSettings = async () => {
    setLoading(true)
    try {
      // Save to localStorage (in a real app, this would be an API call)
      localStorage.setItem('fraudDetectionSettings', JSON.stringify(settings))
      
      // If AI model settings changed, update the smart contract
      if (activeTab === 'aimodel') {
        await updateAIModel(
          settings.aiModel.accuracy,
          settings.aiModel.modelVersion
        )
      }
      
      setUnsavedChanges(false)
      toast.success('Settings saved successfully')
    } catch (error) {
      toast.error('Failed to save settings')
    }
    setLoading(false)
  }

  const resetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      // Reset to default settings
      window.location.reload()
    }
  }

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2)
    const dataBlob = new Blob([dataStr], { type: 'application/json' })
    const url = URL.createObjectURL(dataBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'fraud-detection-settings.json'
    link.click()
    URL.revokeObjectURL(url)
  }

  const importSettings = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        try {
          const importedSettings = JSON.parse(e.target.result)
          setSettings(importedSettings)
          setUnsavedChanges(true)
          toast.success('Settings imported successfully')
        } catch (error) {
          toast.error('Invalid settings file')
        }
      }
      reader.readAsText(file)
    }
  }

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label">Site Name</label>
          <input
            type="text"
            value={settings.general.siteName}
            onChange={(e) => handleSettingChange('general', 'siteName', e.target.value)}
            className="input"
          />
        </div>
        
        <div>
          <label className="label">Timezone</label>
          <select
            value={settings.general.timezone}
            onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
            className="input"
          >
            <option value="UTC">UTC</option>
            <option value="EST">Eastern Time</option>
            <option value="PST">Pacific Time</option>
            <option value="GMT">Greenwich Mean Time</option>
          </select>
        </div>
        
        <div>
          <label className="label">Language</label>
          <select
            value={settings.general.language}
            onChange={(e) => handleSettingChange('general', 'language', e.target.value)}
            className="input"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
          </select>
        </div>
        
        <div>
          <label className="label">Date Format</label>
          <select
            value={settings.general.dateFormat}
            onChange={(e) => handleSettingChange('general', 'dateFormat', e.target.value)}
            className="input"
          >
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>
        
        <div>
          <label className="label">Theme</label>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleSettingChange('general', 'theme', 'light')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border ${
                settings.general.theme === 'light'
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>Light</span>
            </button>
            <button
              onClick={() => handleSettingChange('general', 'theme', 'dark')}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border ${
                settings.general.theme === 'dark'
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>Dark</span>
            </button>
          </div>
        </div>
        
        <div>
          <label className="label">Session Timeout (minutes)</label>
          <input
            type="number"
            value={settings.general.sessionTimeout}
            onChange={(e) => handleSettingChange('general', 'sessionTimeout', parseInt(e.target.value))}
            className="input"
            min="5"
            max="480"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.general.autoSave}
            onChange={(e) => handleSettingChange('general', 'autoSave', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable auto-save</span>
        </label>
      </div>
    </div>
  )

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label">Password Expiry (days)</label>
          <input
            type="number"
            value={settings.security.passwordExpiry}
            onChange={(e) => handleSettingChange('security', 'passwordExpiry', parseInt(e.target.value))}
            className="input"
            min="30"
            max="365"
          />
        </div>
        
        <div>
          <label className="label">Max Login Attempts</label>
          <input
            type="number"
            value={settings.security.loginAttempts}
            onChange={(e) => handleSettingChange('security', 'loginAttempts', parseInt(e.target.value))}
            className="input"
            min="3"
            max="10"
          />
        </div>
        
        <div>
          <label className="label">Session Security Level</label>
          <select
            value={settings.security.sessionSecurity}
            onChange={(e) => handleSettingChange('security', 'sessionSecurity', e.target.value)}
            className="input"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        
        <div>
          <label className="label">Encryption Level</label>
          <select
            value={settings.security.encryptionLevel}
            onChange={(e) => handleSettingChange('security', 'encryptionLevel', e.target.value)}
            className="input"
          >
            <option value="AES-128">AES-128</option>
            <option value="AES-256">AES-256</option>
            <option value="RSA-2048">RSA-2048</option>
          </select>
        </div>
      </div>
      
      <div>
        <label className="label">IP Whitelist (comma-separated)</label>
        <textarea
          value={settings.security.ipWhitelist}
          onChange={(e) => handleSettingChange('security', 'ipWhitelist', e.target.value)}
          className="input h-24"
          placeholder="192.168.1.1, 10.0.0.1, ..."
        />
      </div>
      
      <div className="space-y-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.security.twoFactorAuth}
            onChange={(e) => handleSettingChange('security', 'twoFactorAuth', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable Two-Factor Authentication</span>
        </label>
        
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.security.auditLogging}
            onChange={(e) => handleSettingChange('security', 'auditLogging', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable audit logging</span>
        </label>
        
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.security.suspiciousActivityAlerts}
            onChange={(e) => handleSettingChange('security', 'suspiciousActivityAlerts', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Alert on suspicious activity</span>
        </label>
      </div>
    </div>
  )

  const renderAIModelSettings = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
        <div className="flex items-center space-x-2 text-blue-800 dark:text-blue-200">
          <Monitor className="w-5 h-5" />
          <span className="font-medium">Current Model Performance</span>
        </div>
        <div className="mt-2 text-sm text-blue-700 dark:text-blue-300">
          Accuracy: {settings.aiModel.accuracy}% | Version: {settings.aiModel.modelVersion}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label">Model Sensitivity</label>
          <select
            value={settings.aiModel.sensitivity}
            onChange={(e) => handleSettingChange('aiModel', 'sensitivity', e.target.value)}
            className="input"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        
        <div>
          <label className="label">Learning Rate</label>
          <input
            type="number"
            step="0.0001"
            value={settings.aiModel.learningRate}
            onChange={(e) => handleSettingChange('aiModel', 'learningRate', parseFloat(e.target.value))}
            className="input"
            min="0.0001"
            max="0.1"
          />
        </div>
        
        <div>
          <label className="label">Batch Size</label>
          <input
            type="number"
            value={settings.aiModel.batchSize}
            onChange={(e) => handleSettingChange('aiModel', 'batchSize', parseInt(e.target.value))}
            className="input"
            min="8"
            max="128"
          />
        </div>
        
        <div>
          <label className="label">Training Epochs</label>
          <input
            type="number"
            value={settings.aiModel.epochs}
            onChange={(e) => handleSettingChange('aiModel', 'epochs', parseInt(e.target.value))}
            className="input"
            min="10"
            max="1000"
          />
        </div>
        
        <div>
          <label className="label">Retrain Interval (hours)</label>
          <input
            type="number"
            value={settings.aiModel.retrainInterval}
            onChange={(e) => handleSettingChange('aiModel', 'retrainInterval', parseInt(e.target.value))}
            className="input"
            min="1"
            max="168"
          />
        </div>
        
        <div>
          <label className="label">Model Version</label>
          <input
            type="text"
            value={settings.aiModel.modelVersion}
            onChange={(e) => handleSettingChange('aiModel', 'modelVersion', e.target.value)}
            className="input"
            placeholder="e.g., 2.1.0"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.aiModel.autoRetrain}
            onChange={(e) => handleSettingChange('aiModel', 'autoRetrain', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable automatic retraining</span>
        </label>
      </div>
      
      <div className="flex items-center space-x-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary btn-md flex items-center space-x-2"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Retrain Model Now</span>
        </motion.button>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-outline btn-md flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Export Model</span>
        </motion.button>
      </div>
    </div>
  )

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label">Alert Threshold</label>
          <select
            value={settings.notifications.alertThreshold}
            onChange={(e) => handleSettingChange('notifications', 'alertThreshold', e.target.value)}
            className="input"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical Only</option>
          </select>
        </div>
        
        <div>
          <label className="label">Digest Frequency</label>
          <select
            value={settings.notifications.digestFrequency}
            onChange={(e) => handleSettingChange('notifications', 'digestFrequency', e.target.value)}
            className="input"
          >
            <option value="realtime">Real-time</option>
            <option value="hourly">Hourly</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
          </select>
        </div>
      </div>
      
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-slate-800 dark:text-white">Notification Channels</h4>
        
        <div className="space-y-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={settings.notifications.emailAlerts}
              onChange={(e) => handleSettingChange('notifications', 'emailAlerts', e.target.checked)}
              className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
            />
            <Mail className="w-4 h-4 text-slate-500" />
            <span className="text-slate-700 dark:text-slate-300">Email Alerts</span>
          </label>
          
          {settings.notifications.emailAlerts && (
            <div className="ml-6">
              <input
                type="email"
                value={settings.notifications.channels.email}
                onChange={(e) => handleNestedSettingChange('notifications', 'channels', 'email', e.target.value)}
                className="input"
                placeholder="admin@company.com"
              />
            </div>
          )}
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={settings.notifications.smsAlerts}
              onChange={(e) => handleSettingChange('notifications', 'smsAlerts', e.target.checked)}
              className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
            />
            <Smartphone className="w-4 h-4 text-slate-500" />
            <span className="text-slate-700 dark:text-slate-300">SMS Alerts</span>
          </label>
          
          {settings.notifications.smsAlerts && (
            <div className="ml-6">
              <input
                type="tel"
                value={settings.notifications.channels.sms}
                onChange={(e) => handleNestedSettingChange('notifications', 'channels', 'sms', e.target.value)}
                className="input"
                placeholder="+1234567890"
              />
            </div>
          )}
          
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={settings.notifications.pushNotifications}
              onChange={(e) => handleSettingChange('notifications', 'pushNotifications', e.target.checked)}
              className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
            />
            <Bell className="w-4 h-4 text-slate-500" />
            <span className="text-slate-700 dark:text-slate-300">Push Notifications</span>
          </label>
        </div>
      </div>
      
      <div className="space-y-4">
        <h4 className="text-lg font-semibold text-slate-800 dark:text-white">Quiet Hours</h4>
        
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.notifications.quietHours.enabled}
            onChange={(e) => handleNestedSettingChange('notifications', 'quietHours', 'enabled', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable quiet hours</span>
        </label>
        
        {settings.notifications.quietHours.enabled && (
          <div className="grid grid-cols-2 gap-4 ml-6">
            <div>
              <label className="label">Start Time</label>
              <input
                type="time"
                value={settings.notifications.quietHours.start}
                onChange={(e) => handleNestedSettingChange('notifications', 'quietHours', 'start', e.target.value)}
                className="input"
              />
            </div>
            <div>
              <label className="label">End Time</label>
              <input
                type="time"
                value={settings.notifications.quietHours.end}
                onChange={(e) => handleNestedSettingChange('notifications', 'quietHours', 'end', e.target.value)}
                className="input"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )

  const renderBlockchainSettings = () => (
    <div className="space-y-6">
      <div className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4">
        <div className="flex items-center space-x-2 text-yellow-800 dark:text-yellow-200">
          <AlertTriangle className="w-5 h-5" />
          <span className="font-medium">Warning</span>
        </div>
        <div className="mt-2 text-sm text-yellow-700 dark:text-yellow-300">
          Changing blockchain settings may affect system functionality. Please ensure you understand the implications.
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label">Network</label>
          <select
            value={settings.blockchain.network}
            onChange={(e) => handleSettingChange('blockchain', 'network', e.target.value)}
            className="input"
          >
            <option value="ganache">Ganache (Local)</option>
            <option value="sepolia">Sepolia Testnet</option>
            <option value="mainnet">Ethereum Mainnet</option>
          </select>
        </div>
        
        <div>
          <label className="label">Chain ID</label>
          <input
            type="number"
            value={settings.blockchain.chainId}
            onChange={(e) => handleSettingChange('blockchain', 'chainId', parseInt(e.target.value))}
            className="input"
          />
        </div>
        
        <div>
          <label className="label">Gas Limit</label>
          <input
            type="number"
            value={settings.blockchain.gasLimit}
            onChange={(e) => handleSettingChange('blockchain', 'gasLimit', parseInt(e.target.value))}
            className="input"
            min="21000"
          />
        </div>
        
        <div>
          <label className="label">Gas Price (Gwei)</label>
          <input
            type="number"
            value={settings.blockchain.gasPrice}
            onChange={(e) => handleSettingChange('blockchain', 'gasPrice', parseInt(e.target.value))}
            className="input"
            min="1"
          />
        </div>
        
        <div>
          <label className="label">Required Confirmations</label>
          <input
            type="number"
            value={settings.blockchain.confirmations}
            onChange={(e) => handleSettingChange('blockchain', 'confirmations', parseInt(e.target.value))}
            className="input"
            min="1"
            max="12"
          />
        </div>
      </div>
      
      <div>
        <label className="label">RPC URL</label>
        <input
          type="url"
          value={settings.blockchain.rpcUrl}
          onChange={(e) => handleSettingChange('blockchain', 'rpcUrl', e.target.value)}
          className="input"
          placeholder="http://127.0.0.1:7545"
        />
      </div>
      
      <div>
        <label className="label">Contract Address</label>
        <input
          type="text"
          value={settings.blockchain.contractAddress}
          onChange={(e) => handleSettingChange('blockchain', 'contractAddress', e.target.value)}
          className="input"
          placeholder="0x..."
        />
      </div>
      
      <div className="flex items-center space-x-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.blockchain.autoApprove}
            onChange={(e) => handleSettingChange('blockchain', 'autoApprove', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Auto-approve low-risk transactions</span>
        </label>
      </div>
    </div>
  )

  const renderAPISettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label">Rate Limit (requests/hour)</label>
          <input
            type="number"
            value={settings.api.rateLimit}
            onChange={(e) => handleSettingChange('api', 'rateLimit', parseInt(e.target.value))}
            className="input"
            min="100"
          />
        </div>
        
        <div>
          <label className="label">Timeout (seconds)</label>
          <input
            type="number"
            value={settings.api.timeout}
            onChange={(e) => handleSettingChange('api', 'timeout', parseInt(e.target.value))}
            className="input"
            min="5"
            max="300"
          />
        </div>
        
        <div>
          <label className="label">Max Retries</label>
          <input
            type="number"
            value={settings.api.retries}
            onChange={(e) => handleSettingChange('api', 'retries', parseInt(e.target.value))}
            className="input"
            min="0"
            max="10"
          />
        </div>
      </div>
      
      <div>
        <label className="label">API Key</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={settings.api.apiKey}
            onChange={(e) => handleSettingChange('api', 'apiKey', e.target.value)}
            className="input pr-10"
            placeholder="Enter API key"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>
      
      <div>
        <label className="label">Webhook URL</label>
        <input
          type="url"
          value={settings.api.webhookUrl}
          onChange={(e) => handleSettingChange('api', 'webhookUrl', e.target.value)}
          className="input"
          placeholder="https://your-webhook-url.com/endpoint"
        />
      </div>
      
      <div className="space-y-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.api.caching}
            onChange={(e) => handleSettingChange('api', 'caching', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable response caching</span>
        </label>
        
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.api.compression}
            onChange={(e) => handleSettingChange('api', 'compression', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable response compression</span>
        </label>
        
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={settings.api.cors}
            onChange={(e) => handleSettingChange('api', 'cors', e.target.checked)}
            className="rounded border-slate-300 text-primary-600 focus:ring-primary-500"
          />
          <span className="text-slate-700 dark:text-slate-300">Enable CORS</span>
        </label>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings()
      case 'security':
        return renderSecuritySettings()
      case 'aimodel':
        return renderAIModelSettings()
      case 'notifications':
        return renderNotificationSettings()
      case 'blockchain':
        return renderBlockchainSettings()
      case 'api':
        return renderAPISettings()
      default:
        return renderGeneralSettings()
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            System Settings
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Configure your fraud detection system
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <input
            type="file"
            accept=".json"
            onChange={importSettings}
            className="hidden"
            id="import-settings"
          />
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => document.getElementById('import-settings').click()}
            className="btn-outline btn-md flex items-center space-x-2"
          >
            <Upload className="w-4 h-4" />
            <span>Import</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={exportSettings}
            className="btn-outline btn-md flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={resetSettings}
            className="btn-danger btn-md flex items-center space-x-2"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset</span>
          </motion.button>
        </div>
      </div>

      {/* Unsaved Changes Warning */}
      {unsavedChanges && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-yellow-50 dark:bg-yellow-900 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-yellow-800 dark:text-yellow-200">
              <AlertTriangle className="w-5 h-5" />
              <span className="font-medium">You have unsaved changes</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={saveSettings}
              disabled={loading}
              className="btn-warning btn-sm flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </motion.button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                {tabs.find(tab => tab.id === activeTab)?.label} Settings
              </h2>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={saveSettings}
                disabled={loading || !unsavedChanges}
                className="btn-primary btn-md flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>{loading ? 'Saving...' : 'Save Settings'}</span>
              </motion.button>
            </div>
            
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings