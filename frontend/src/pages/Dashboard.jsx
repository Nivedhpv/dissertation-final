import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Shield,
  TrendingUp,
  AlertTriangle,
  Users,
  Activity,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { useWeb3 } from '../contexts/Web3Context'

const Dashboard = () => {
  const { account, isConnected } = useWeb3()
  const [timeRange, setTimeRange] = useState('24h')
  const [refreshing, setRefreshing] = useState(false)

  // Mock data for demonstration
  const stats = [
    {
      title: 'Total Transactions',
      value: '12,847',
      change: '+12.5%',
      changeType: 'positive',
      icon: Activity,
      color: 'blue'
    },
    {
      title: 'Threats Detected',
      value: '89',
      change: '-8.2%',
      changeType: 'positive',
      icon: Shield,
      color: 'red'
    },
    {
      title: 'AI Accuracy',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'green'
    },
    {
      title: 'Active Users',
      value: '1,247',
      change: '+5.7%',
      changeType: 'positive',
      icon: Users,
      color: 'purple'
    }
  ]

  const fraudTrendData = [
    { time: '00:00', legitimate: 120, suspicious: 5, blocked: 2 },
    { time: '04:00', legitimate: 80, suspicious: 3, blocked: 1 },
    { time: '08:00', legitimate: 200, suspicious: 12, blocked: 8 },
    { time: '12:00', legitimate: 350, suspicious: 18, blocked: 12 },
    { time: '16:00', legitimate: 280, suspicious: 15, blocked: 9 },
    { time: '20:00', legitimate: 180, suspicious: 8, blocked: 4 }
  ]

  const riskDistribution = [
    { name: 'Low Risk', value: 78, color: '#10B981' },
    { name: 'Medium Risk', value: 15, color: '#F59E0B' },
    { name: 'High Risk', value: 5, color: '#EF4444' },
    { name: 'Critical', value: 2, color: '#7C2D12' }
  ]

  const recentAlerts = [
    {
      id: 1,
      type: 'High Risk Transaction',
      description: 'Unusual large transfer detected',
      severity: 'high',
      time: '2 minutes ago',
      status: 'investigating'
    },
    {
      id: 2,
      type: 'Multiple Failed Logins',
      description: 'Potential brute force attack',
      severity: 'medium',
      time: '15 minutes ago',
      status: 'resolved'
    },
    {
      id: 3,
      type: 'Suspicious Pattern',
      description: 'AI detected anomalous behavior',
      severity: 'low',
      time: '1 hour ago',
      status: 'monitoring'
    }
  ]

  const recentTransactions = [
    {
      id: '#TX001',
      user: '0x1234...5678',
      amount: '1,250.00',
      type: 'Transfer',
      status: 'approved',
      riskScore: 25,
      time: '2 min ago'
    },
    {
      id: '#TX002',
      user: '0x9876...4321',
      amount: '50,000.00',
      type: 'Withdrawal',
      status: 'flagged',
      riskScore: 85,
      time: '5 min ago'
    },
    {
      id: '#TX003',
      user: '0x5555...7777',
      amount: '750.50',
      type: 'Deposit',
      status: 'approved',
      riskScore: 15,
      time: '8 min ago'
    }
  ]

  const handleRefresh = async () => {
    setRefreshing(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setRefreshing(false)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'flagged':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />
      default:
        return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'low':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Security Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Real-time fraud detection and system monitoring
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input w-32"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24h</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
          </select>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleRefresh}
            disabled={refreshing}
            className="btn-primary btn-md flex items-center space-x-2"
          >
            <Activity className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
            <span>{refreshing ? 'Refreshing...' : 'Refresh'}</span>
          </motion.button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">
                    {stat.value}
                  </p>
                  <p className={`text-sm mt-1 ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last period
                  </p>
                </div>
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                  stat.color === 'red' ? 'bg-red-100 text-red-600' :
                  stat.color === 'green' ? 'bg-green-100 text-green-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fraud Detection Trends */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
              Fraud Detection Trends
            </h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-slate-600 dark:text-slate-400">Legitimate</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="text-slate-600 dark:text-slate-400">Suspicious</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-slate-600 dark:text-slate-400">Blocked</span>
              </div>
            </div>
          </div>
          
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={fraudTrendData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="time" className="text-xs" />
              <YAxis className="text-xs" />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="legitimate"
                stackId="1"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="suspicious"
                stackId="1"
                stroke="#F59E0B"
                fill="#F59E0B"
                fillOpacity={0.6}
              />
              <Area
                type="monotone"
                dataKey="blocked"
                stackId="1"
                stroke="#EF4444"
                fill="#EF4444"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
            Risk Distribution
          </h3>
          
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {riskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Alerts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
              Recent Security Alerts
            </h3>
            <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start space-x-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg"
              >
                <AlertTriangle className={`w-5 h-5 mt-0.5 ${
                  alert.severity === 'high' ? 'text-red-500' :
                  alert.severity === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                }`} />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-medium text-slate-800 dark:text-white">
                      {alert.type}
                    </h4>
                    <span className={`px-2 py-1 text-xs rounded-full border ${
                      getSeverityColor(alert.severity)
                    }`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    {alert.description}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {alert.time} • {alert.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
              Recent Transactions
            </h3>
            <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              View All
            </button>
          </div>
          
          <div className="space-y-4">
            {recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  {getStatusIcon(tx.status)}
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-slate-800 dark:text-white">
                        {tx.id}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {tx.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {tx.user} • {tx.time}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-sm font-medium text-slate-800 dark:text-white">
                    ${tx.amount}
                  </p>
                  <p className={`text-xs ${
                    tx.riskScore >= 70 ? 'text-red-600' :
                    tx.riskScore >= 40 ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    Risk: {tx.riskScore}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Dashboard