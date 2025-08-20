import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  Shield,
  Eye,
  EyeOff,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  Search,
  Bell,
  BellOff,
  Download,
  RefreshCw,
  MapPin,
  User,
  CreditCard,
  DollarSign,
  Calendar,
  TrendingUp,
  Activity,
  Zap,
  Lock,
  Unlock
} from 'lucide-react'
import { useWeb3 } from '../contexts/Web3Context'
import toast from 'react-hot-toast'

const Alerts = () => {
  const { triggerAlert, account } = useWeb3()
  const [alerts, setAlerts] = useState([])
  const [filteredAlerts, setFilteredAlerts] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [severityFilter, setSeverityFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortBy, setSortBy] = useState('timestamp')
  const [selectedAlert, setSelectedAlert] = useState(null)
  const [loading, setLoading] = useState(false)
  const [autoRefresh, setAutoRefresh] = useState(true)

  // Mock alerts data
  const mockAlerts = [
    {
      id: 1,
      type: 'fraud_detection',
      severity: 'high',
      title: 'Suspicious Transaction Pattern Detected',
      description: 'Multiple high-value transactions from new IP address',
      timestamp: Date.now() - 300000,
      status: 'active',
      userId: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
      transactionId: 'tx_001',
      amount: 50000,
      location: 'Unknown Location',
      ipAddress: '192.168.1.100',
      riskScore: 95,
      actions: ['block_user', 'freeze_account'],
      metadata: {
        deviceFingerprint: 'unknown_device_001',
        userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
        previousTransactions: 0,
        accountAge: '2 hours'
      }
    },
    {
      id: 2,
      type: 'intrusion_attempt',
      severity: 'critical',
      title: 'Brute Force Attack Detected',
      description: 'Multiple failed login attempts from same IP',
      timestamp: Date.now() - 600000,
      status: 'investigating',
      userId: null,
      transactionId: null,
      amount: null,
      location: 'Russia',
      ipAddress: '185.220.101.42',
      riskScore: 98,
      actions: ['block_ip', 'alert_admin'],
      metadata: {
        attemptCount: 47,
        timeWindow: '5 minutes',
        targetAccounts: ['admin', 'user123', 'support'],
        blocked: true
      }
    },
    {
      id: 3,
      type: 'anomaly_detection',
      severity: 'medium',
      title: 'Unusual Transaction Time',
      description: 'Transaction outside normal business hours',
      timestamp: Date.now() - 900000,
      status: 'resolved',
      userId: '0x8ba1f109551bD432803012645Hac136c22C177ec',
      transactionId: 'tx_002',
      amount: 1250,
      location: 'New York, USA',
      ipAddress: '74.125.224.72',
      riskScore: 45,
      actions: ['monitor', 'verify_user'],
      metadata: {
        normalHours: '9:00 AM - 6:00 PM',
        transactionTime: '2:30 AM',
        userVerified: true,
        resolution: 'User confirmed legitimate transaction'
      }
    },
    {
      id: 4,
      type: 'account_takeover',
      severity: 'high',
      title: 'Account Access from New Device',
      description: 'Login detected from unrecognized device',
      timestamp: Date.now() - 1200000,
      status: 'active',
      userId: '0x1234567890abcdef1234567890abcdef12345678',
      transactionId: null,
      amount: null,
      location: 'London, UK',
      ipAddress: '81.2.69.142',
      riskScore: 75,
      actions: ['require_2fa', 'send_notification'],
      metadata: {
        deviceType: 'Mobile',
        browser: 'Chrome Mobile',
        lastKnownLocation: 'Paris, France',
        twoFactorEnabled: false
      }
    },
    {
      id: 5,
      type: 'money_laundering',
      severity: 'critical',
      title: 'Potential Money Laundering Pattern',
      description: 'Rapid sequence of transactions with round amounts',
      timestamp: Date.now() - 1800000,
      status: 'escalated',
      userId: '0x9876543210fedcba9876543210fedcba98765432',
      transactionId: 'tx_003',
      amount: 100000,
      location: 'Cayman Islands',
      ipAddress: '198.51.100.42',
      riskScore: 92,
      actions: ['freeze_account', 'report_authorities'],
      metadata: {
        transactionCount: 15,
        timeWindow: '30 minutes',
        roundAmounts: true,
        multipleAccounts: true,
        reportFiled: true
      }
    }
  ]

  useEffect(() => {
    setAlerts(mockAlerts)
    setFilteredAlerts(mockAlerts)
  }, [])

  useEffect(() => {
    let filtered = alerts.filter(alert => {
      const matchesSearch = 
        alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (alert.userId && alert.userId.toLowerCase().includes(searchTerm.toLowerCase()))
      
      const matchesSeverity = severityFilter === 'all' || alert.severity === severityFilter
      const matchesStatus = statusFilter === 'all' || alert.status === statusFilter
      const matchesType = typeFilter === 'all' || alert.type === typeFilter
      
      return matchesSearch && matchesSeverity && matchesStatus && matchesType
    })

    // Sort alerts
    filtered.sort((a, b) => {
      if (sortBy === 'timestamp') {
        return b.timestamp - a.timestamp
      } else if (sortBy === 'severity') {
        const severityOrder = { critical: 3, high: 2, medium: 1, low: 0 }
        return severityOrder[b.severity] - severityOrder[a.severity]
      } else if (sortBy === 'riskScore') {
        return b.riskScore - a.riskScore
      }
      return 0
    })

    setFilteredAlerts(filtered)
  }, [alerts, searchTerm, severityFilter, statusFilter, typeFilter, sortBy])

  // Auto-refresh alerts
  useEffect(() => {
    if (autoRefresh) {
      const interval = setInterval(() => {
        // In a real app, this would fetch new alerts from the API
        console.log('Auto-refreshing alerts...')
      }, 30000) // Refresh every 30 seconds

      return () => clearInterval(interval)
    }
  }, [autoRefresh])

  const getSeverityInfo = (severity) => {
    switch (severity) {
      case 'critical':
        return { color: 'text-red-600 bg-red-100 border-red-200', icon: AlertTriangle }
      case 'high':
        return { color: 'text-orange-600 bg-orange-100 border-orange-200', icon: Shield }
      case 'medium':
        return { color: 'text-yellow-600 bg-yellow-100 border-yellow-200', icon: Eye }
      case 'low':
        return { color: 'text-blue-600 bg-blue-100 border-blue-200', icon: Activity }
      default:
        return { color: 'text-gray-600 bg-gray-100 border-gray-200', icon: Bell }
    }
  }

  const getStatusInfo = (status) => {
    switch (status) {
      case 'active':
        return { color: 'text-red-600 bg-red-100', icon: AlertTriangle, label: 'Active' }
      case 'investigating':
        return { color: 'text-yellow-600 bg-yellow-100', icon: Eye, label: 'Investigating' }
      case 'resolved':
        return { color: 'text-green-600 bg-green-100', icon: CheckCircle, label: 'Resolved' }
      case 'escalated':
        return { color: 'text-purple-600 bg-purple-100', icon: TrendingUp, label: 'Escalated' }
      default:
        return { color: 'text-gray-600 bg-gray-100', icon: Clock, label: 'Unknown' }
    }
  }

  const getTypeInfo = (type) => {
    switch (type) {
      case 'fraud_detection':
        return { icon: CreditCard, label: 'Fraud Detection', color: 'text-red-600' }
      case 'intrusion_attempt':
        return { icon: Lock, label: 'Intrusion Attempt', color: 'text-purple-600' }
      case 'anomaly_detection':
        return { icon: Activity, label: 'Anomaly Detection', color: 'text-blue-600' }
      case 'account_takeover':
        return { icon: User, label: 'Account Takeover', color: 'text-orange-600' }
      case 'money_laundering':
        return { icon: DollarSign, label: 'Money Laundering', color: 'text-red-700' }
      default:
        return { icon: Bell, label: 'General Alert', color: 'text-gray-600' }
    }
  }

  const formatTimestamp = (timestamp) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'Just now'
    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const formatAddress = (address) => {
    if (!address) return 'N/A'
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const handleResolveAlert = (alertId) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId ? { ...alert, status: 'resolved' } : alert
      )
    )
    toast.success('Alert marked as resolved')
  }

  const handleEscalateAlert = (alertId) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId ? { ...alert, status: 'escalated' } : alert
      )
    )
    toast.success('Alert escalated to security team')
  }

  const handleDismissAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
    toast.success('Alert dismissed')
  }

  const getAlertStats = () => {
    const total = alerts.length
    const active = alerts.filter(a => a.status === 'active').length
    const critical = alerts.filter(a => a.severity === 'critical').length
    const resolved = alerts.filter(a => a.status === 'resolved').length
    
    return { total, active, critical, resolved }
  }

  const stats = getAlertStats()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Security Alerts
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Monitor and respond to security threats in real-time
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`btn-outline btn-md flex items-center space-x-2 ${
              autoRefresh ? 'text-green-600 border-green-600' : ''
            }`}
          >
            {autoRefresh ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            <span>{autoRefresh ? 'Auto-refresh On' : 'Auto-refresh Off'}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-outline btn-md flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.location.reload()}
            className="btn-primary btn-md flex items-center space-x-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </motion.button>
        </div>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Alerts', value: stats.total, color: 'text-blue-600', icon: Bell },
          { label: 'Active Alerts', value: stats.active, color: 'text-red-600', icon: AlertTriangle },
          { label: 'Critical Alerts', value: stats.critical, color: 'text-purple-600', icon: Zap },
          { label: 'Resolved Today', value: stats.resolved, color: 'text-green-600', icon: CheckCircle }
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color} opacity-60`} />
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Filters */}
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search alerts..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          
          {/* Severity Filter */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
            <option value="escalated">Escalated</option>
          </select>
          
          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Types</option>
            <option value="fraud_detection">Fraud Detection</option>
            <option value="intrusion_attempt">Intrusion Attempt</option>
            <option value="anomaly_detection">Anomaly Detection</option>
            <option value="account_takeover">Account Takeover</option>
            <option value="money_laundering">Money Laundering</option>
          </select>
          
          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input"
          >
            <option value="timestamp">Sort by Time</option>
            <option value="severity">Sort by Severity</option>
            <option value="riskScore">Sort by Risk Score</option>
          </select>
          
          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('')
              setSeverityFilter('all')
              setStatusFilter('all')
              setTypeFilter('all')
            }}
            className="btn-outline btn-md"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredAlerts.map((alert) => {
            const severityInfo = getSeverityInfo(alert.severity)
            const statusInfo = getStatusInfo(alert.status)
            const typeInfo = getTypeInfo(alert.type)
            const SeverityIcon = severityInfo.icon
            const StatusIcon = statusInfo.icon
            const TypeIcon = typeInfo.icon
            
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`card p-6 border-l-4 ${
                  alert.severity === 'critical' ? 'border-l-red-500' :
                  alert.severity === 'high' ? 'border-l-orange-500' :
                  alert.severity === 'medium' ? 'border-l-yellow-500' : 'border-l-blue-500'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${severityInfo.color}`}>
                        <SeverityIcon className="w-3 h-3 mr-1" />
                        {alert.severity.toUpperCase()}
                      </span>
                      
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusInfo.label}
                      </span>
                      
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 ${typeInfo.color}`}>
                        <TypeIcon className="w-3 h-3 mr-1" />
                        {typeInfo.label}
                      </span>
                      
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {formatTimestamp(alert.timestamp)}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">
                      {alert.title}
                    </h3>
                    
                    <p className="text-slate-600 dark:text-slate-400 mb-3">
                      {alert.description}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      {alert.userId && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">User:</span>
                          <p className="font-mono text-slate-800 dark:text-white">
                            {formatAddress(alert.userId)}
                          </p>
                        </div>
                      )}
                      
                      {alert.amount && (
                        <div>
                          <span className="text-slate-500 dark:text-slate-400">Amount:</span>
                          <p className="font-semibold text-slate-800 dark:text-white">
                            ${alert.amount.toLocaleString()}
                          </p>
                        </div>
                      )}
                      
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Risk Score:</span>
                        <p className={`font-semibold ${
                          alert.riskScore >= 80 ? 'text-red-600' :
                          alert.riskScore >= 60 ? 'text-orange-600' :
                          alert.riskScore >= 40 ? 'text-yellow-600' : 'text-green-600'
                        }`}>
                          {alert.riskScore}%
                        </p>
                      </div>
                      
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">Location:</span>
                        <p className="text-slate-800 dark:text-white">
                          {alert.location}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 ml-4">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedAlert(alert)}
                      className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </motion.button>
                    
                    {alert.status === 'active' && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleResolveAlert(alert.id)}
                          className="p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900 rounded-lg transition-colors"
                        >
                          <CheckCircle className="w-4 h-4" />
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleEscalateAlert(alert.id)}
                          className="p-2 text-purple-600 hover:bg-purple-100 dark:hover:bg-purple-900 rounded-lg transition-colors"
                        >
                          <TrendingUp className="w-4 h-4" />
                        </motion.button>
                      </>
                    )}
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleDismissAlert(alert.id)}
                      className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors"
                    >
                      <XCircle className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
        
        {filteredAlerts.length === 0 && (
          <div className="text-center py-12">
            <Shield className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
              No alerts found
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              {searchTerm || severityFilter !== 'all' || statusFilter !== 'all' || typeFilter !== 'all'
                ? 'Try adjusting your search criteria or filters'
                : 'All clear! No security alerts at this time.'}
            </p>
          </div>
        )}
      </div>

      {/* Alert Details Modal */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-4xl w-full mx-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Alert Details
              </h3>
              <button
                onClick={() => setSelectedAlert(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-6">
              {/* Alert Header */}
              <div className="border-b border-slate-200 dark:border-slate-700 pb-4">
                <div className="flex items-center space-x-3 mb-2">
                  {(() => {
                    const severityInfo = getSeverityInfo(selectedAlert.severity)
                    const statusInfo = getStatusInfo(selectedAlert.status)
                    const typeInfo = getTypeInfo(selectedAlert.type)
                    const SeverityIcon = severityInfo.icon
                    const StatusIcon = statusInfo.icon
                    const TypeIcon = typeInfo.icon
                    
                    return (
                      <>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${severityInfo.color}`}>
                          <SeverityIcon className="w-4 h-4 mr-2" />
                          {selectedAlert.severity.toUpperCase()}
                        </span>
                        
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${statusInfo.color}`}>
                          <StatusIcon className="w-4 h-4 mr-2" />
                          {statusInfo.label}
                        </span>
                        
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-slate-100 ${typeInfo.color}`}>
                          <TypeIcon className="w-4 h-4 mr-2" />
                          {typeInfo.label}
                        </span>
                      </>
                    )
                  })()}
                </div>
                
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                  {selectedAlert.title}
                </h2>
                
                <p className="text-slate-600 dark:text-slate-400">
                  {selectedAlert.description}
                </p>
              </div>
              
              {/* Alert Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white">
                    Basic Information
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        Alert ID
                      </label>
                      <p className="text-slate-800 dark:text-white">
                        #{selectedAlert.id}
                      </p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        Timestamp
                      </label>
                      <p className="text-slate-800 dark:text-white">
                        {new Date(selectedAlert.timestamp).toLocaleString()}
                      </p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        Risk Score
                      </label>
                      <p className={`text-lg font-semibold ${
                        selectedAlert.riskScore >= 80 ? 'text-red-600' :
                        selectedAlert.riskScore >= 60 ? 'text-orange-600' :
                        selectedAlert.riskScore >= 40 ? 'text-yellow-600' : 'text-green-600'
                      }`}>
                        {selectedAlert.riskScore}%
                      </p>
                    </div>
                    
                    {selectedAlert.userId && (
                      <div>
                        <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                          User Address
                        </label>
                        <p className="text-slate-800 dark:text-white font-mono text-sm">
                          {selectedAlert.userId}
                        </p>
                      </div>
                    )}
                    
                    {selectedAlert.amount && (
                      <div>
                        <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                          Transaction Amount
                        </label>
                        <p className="text-slate-800 dark:text-white font-semibold">
                          ${selectedAlert.amount.toLocaleString()}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white">
                    Technical Details
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        IP Address
                      </label>
                      <p className="text-slate-800 dark:text-white font-mono">
                        {selectedAlert.ipAddress}
                      </p>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        Location
                      </label>
                      <p className="text-slate-800 dark:text-white">
                        {selectedAlert.location}
                      </p>
                    </div>
                    
                    {selectedAlert.transactionId && (
                      <div>
                        <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                          Transaction ID
                        </label>
                        <p className="text-slate-800 dark:text-white font-mono text-sm">
                          {selectedAlert.transactionId}
                        </p>
                      </div>
                    )}
                    
                    <div>
                      <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                        Recommended Actions
                      </label>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedAlert.actions.map((action, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {action.replace('_', ' ').toUpperCase()}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Metadata */}
              {selectedAlert.metadata && (
                <div>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
                    Additional Metadata
                  </h4>
                  
                  <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-4">
                    <pre className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap">
                      {JSON.stringify(selectedAlert.metadata, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
              
              {/* Actions */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                {selectedAlert.status === 'active' && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        handleResolveAlert(selectedAlert.id)
                        setSelectedAlert(null)
                      }}
                      className="btn-success btn-md flex items-center space-x-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Mark as Resolved</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        handleEscalateAlert(selectedAlert.id)
                        setSelectedAlert(null)
                      }}
                      className="btn-warning btn-md flex items-center space-x-2"
                    >
                      <TrendingUp className="w-4 h-4" />
                      <span>Escalate</span>
                    </motion.button>
                  </>
                )}
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedAlert(null)}
                  className="btn-outline btn-md"
                >
                  Close
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Alerts