import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts'
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Shield,
  AlertTriangle,
  Users,
  DollarSign,
  Clock,
  Download,
  Filter,
  Calendar,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
} from 'lucide-react'

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d')
  const [chartType, setChartType] = useState('overview')
  const [loading, setLoading] = useState(false)

  // Mock analytics data
  const fraudTrendsData = [
    { date: '2024-01-01', detected: 12, prevented: 10, amount: 45000 },
    { date: '2024-01-02', detected: 8, prevented: 7, amount: 32000 },
    { date: '2024-01-03', detected: 15, prevented: 13, amount: 67000 },
    { date: '2024-01-04', detected: 6, prevented: 5, amount: 23000 },
    { date: '2024-01-05', detected: 20, prevented: 18, amount: 89000 },
    { date: '2024-01-06', detected: 11, prevented: 9, amount: 41000 },
    { date: '2024-01-07', detected: 14, prevented: 12, amount: 56000 }
  ]

  const riskDistributionData = [
    { name: 'Low Risk', value: 65, color: '#10B981' },
    { name: 'Medium Risk', value: 25, color: '#F59E0B' },
    { name: 'High Risk', value: 10, color: '#EF4444' }
  ]

  const transactionVolumeData = [
    { time: '00:00', volume: 1200, amount: 450000 },
    { time: '04:00', volume: 800, amount: 320000 },
    { time: '08:00', volume: 2100, amount: 780000 },
    { time: '12:00', volume: 3200, amount: 1200000 },
    { time: '16:00', volume: 2800, amount: 980000 },
    { time: '20:00', volume: 1900, amount: 650000 }
  ]

  const aiPerformanceData = [
    { metric: 'Accuracy', value: 94, fullMark: 100 },
    { metric: 'Precision', value: 92, fullMark: 100 },
    { metric: 'Recall', value: 89, fullMark: 100 },
    { metric: 'F1-Score', value: 90, fullMark: 100 },
    { metric: 'Speed', value: 96, fullMark: 100 },
    { metric: 'Reliability', value: 98, fullMark: 100 }
  ]

  const threatTypesData = [
    { name: 'Identity Theft', count: 45, percentage: 35 },
    { name: 'Card Fraud', count: 32, percentage: 25 },
    { name: 'Account Takeover', count: 28, percentage: 22 },
    { name: 'Money Laundering', count: 15, percentage: 12 },
    { name: 'Other', count: 8, percentage: 6 }
  ]

  const geographicData = [
    { region: 'North America', threats: 45, blocked: 42 },
    { region: 'Europe', threats: 38, blocked: 35 },
    { region: 'Asia Pacific', threats: 52, blocked: 48 },
    { region: 'Latin America', threats: 23, blocked: 20 },
    { region: 'Africa', threats: 12, blocked: 11 }
  ]

  const keyMetrics = [
    {
      title: 'Fraud Detection Rate',
      value: '94.2%',
      change: '+2.1%',
      trend: 'up',
      icon: Shield,
      color: 'text-green-600'
    },
    {
      title: 'False Positive Rate',
      value: '3.8%',
      change: '-0.5%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-red-600'
    },
    {
      title: 'Processing Speed',
      value: '0.12s',
      change: '-0.02s',
      trend: 'down',
      icon: Clock,
      color: 'text-blue-600'
    },
    {
      title: 'Amount Protected',
      value: '$2.4M',
      change: '+15.3%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-purple-600'
    }
  ]

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
          <p className="text-slate-600 dark:text-slate-400 text-sm">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm font-medium" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Analytics Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Advanced insights and performance metrics
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="input"
          >
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="btn-outline btn-md flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </motion.button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {keyMetrics.map((metric, index) => {
          const Icon = metric.icon
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown
          
          return (
            <motion.div
              key={metric.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card p-6"
            >
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-lg ${metric.color} bg-opacity-10`}>
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  <TrendIcon className="w-4 h-4" />
                  <span>{metric.change}</span>
                </div>
              </div>
              
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                  {metric.value}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                  {metric.title}
                </p>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Chart Selection */}
      <div className="card p-6">
        <div className="flex items-center space-x-4 mb-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            Analytics Overview
          </h2>
          
          <div className="flex items-center space-x-2">
            {[
              { id: 'overview', label: 'Overview', icon: BarChart3 },
              { id: 'trends', label: 'Trends', icon: LineChartIcon },
              { id: 'distribution', label: 'Distribution', icon: PieChartIcon }
            ].map((type) => {
              const Icon = type.icon
              return (
                <button
                  key={type.id}
                  onClick={() => setChartType(type.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    chartType === type.id
                      ? 'bg-primary-100 text-primary-700 dark:bg-primary-900 dark:text-primary-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{type.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Fraud Detection Trends */}
        {chartType === 'trends' && (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={fraudTrendsData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="detected" 
                  stroke="#EF4444" 
                  strokeWidth={2}
                  name="Threats Detected"
                />
                <Line 
                  type="monotone" 
                  dataKey="prevented" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  name="Threats Prevented"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Risk Distribution */}
        {chartType === 'distribution' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-80">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
                Risk Level Distribution
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={riskDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {riskDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="h-80">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
                Threat Types
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={threatTypesData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis type="number" tick={{ fontSize: 12 }} />
                  <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} width={100} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="count" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Overview Charts */}
        {chartType === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="h-80">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
                Transaction Volume
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={transactionVolumeData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="time" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="volume" 
                    stroke="#8B5CF6" 
                    fill="#8B5CF6" 
                    fillOpacity={0.3}
                    name="Transaction Count"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="h-80">
              <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-4">
                Geographic Threat Distribution
              </h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={geographicData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="region" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Bar dataKey="threats" fill="#EF4444" name="Threats Detected" />
                  <Bar dataKey="blocked" fill="#10B981" name="Threats Blocked" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      {/* AI Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">
            AI Model Performance
          </h2>
          
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={aiPerformanceData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 100]} 
                  tick={{ fontSize: 10 }}
                />
                <Radar
                  name="Performance"
                  dataKey="value"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="card p-6">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">
            System Health
          </h2>
          
          <div className="space-y-4">
            {[
              { label: 'API Response Time', value: '120ms', status: 'good' },
              { label: 'Database Performance', value: '98.5%', status: 'good' },
              { label: 'Model Accuracy', value: '94.2%', status: 'good' },
              { label: 'System Uptime', value: '99.9%', status: 'excellent' },
              { label: 'Memory Usage', value: '67%', status: 'warning' },
              { label: 'CPU Usage', value: '45%', status: 'good' }
            ].map((metric, index) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800"
              >
                <span className="text-slate-700 dark:text-slate-300 font-medium">
                  {metric.label}
                </span>
                <div className="flex items-center space-x-2">
                  <span className="text-slate-800 dark:text-white font-semibold">
                    {metric.value}
                  </span>
                  <div className={`w-3 h-3 rounded-full ${
                    metric.status === 'excellent' ? 'bg-green-500' :
                    metric.status === 'good' ? 'bg-blue-500' :
                    metric.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Summary */}
      <div className="card p-6">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">
          Recent Activity Summary
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">1,247</div>
            <div className="text-slate-600 dark:text-slate-400">Transactions Processed</div>
            <div className="text-sm text-green-600 mt-1">+12% from yesterday</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">23</div>
            <div className="text-slate-600 dark:text-slate-400">Threats Detected</div>
            <div className="text-sm text-red-600 mt-1">+3 from yesterday</div>
          </div>
          
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">$456K</div>
            <div className="text-slate-600 dark:text-slate-400">Amount Protected</div>
            <div className="text-sm text-green-600 mt-1">+18% from yesterday</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics