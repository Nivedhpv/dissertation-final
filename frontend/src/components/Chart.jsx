import React from 'react'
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
import { motion } from 'framer-motion'

const Chart = ({
  type = 'line',
  data = [],
  width = '100%',
  height = 300,
  colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'],
  showGrid = true,
  showTooltip = true,
  showLegend = true,
  animate = true,
  className = ''
}) => {
  const chartColors = {
    primary: '#3B82F6',
    secondary: '#6B7280',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
    purple: '#8B5CF6',
    pink: '#EC4899',
    indigo: '#6366F1'
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white dark:bg-slate-800 p-3 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700"
        >
          <p className="text-sm font-medium text-slate-800 dark:text-white mb-2">
            {label}
          </p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
            </p>
          ))}
        </motion.div>
      )
    }
    return null
  }

  const CustomLegend = (props) => {
    const { payload } = props
    return (
      <div className="flex items-center justify-center space-x-6 mt-4">
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    )
  }

  const renderLineChart = () => (
    <ResponsiveContainer width={width} height={height}>
      <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" className="opacity-30" />}
        <XAxis 
          dataKey="name" 
          className="text-xs text-slate-600 dark:text-slate-400"
          tick={{ fontSize: 12 }}
        />
        <YAxis 
          className="text-xs text-slate-600 dark:text-slate-400"
          tick={{ fontSize: 12 }}
        />
        {showTooltip && <Tooltip content={<CustomTooltip />} />}
        {showLegend && <Legend content={<CustomLegend />} />}
        {Object.keys(data[0] || {}).filter(key => key !== 'name').map((key, index) => (
          <Line
            key={key}
            type="monotone"
            dataKey={key}
            stroke={colors[index % colors.length]}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            animationDuration={animate ? 1000 : 0}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )

  const renderAreaChart = () => (
    <ResponsiveContainer width={width} height={height}>
      <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" className="opacity-30" />}
        <XAxis 
          dataKey="name" 
          className="text-xs text-slate-600 dark:text-slate-400"
          tick={{ fontSize: 12 }}
        />
        <YAxis 
          className="text-xs text-slate-600 dark:text-slate-400"
          tick={{ fontSize: 12 }}
        />
        {showTooltip && <Tooltip content={<CustomTooltip />} />}
        {showLegend && <Legend content={<CustomLegend />} />}
        {Object.keys(data[0] || {}).filter(key => key !== 'name').map((key, index) => (
          <Area
            key={key}
            type="monotone"
            dataKey={key}
            stackId="1"
            stroke={colors[index % colors.length]}
            fill={colors[index % colors.length]}
            fillOpacity={0.6}
            animationDuration={animate ? 1000 : 0}
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  )

  const renderBarChart = () => (
    <ResponsiveContainer width={width} height={height}>
      <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        {showGrid && <CartesianGrid strokeDasharray="3 3" className="opacity-30" />}
        <XAxis 
          dataKey="name" 
          className="text-xs text-slate-600 dark:text-slate-400"
          tick={{ fontSize: 12 }}
        />
        <YAxis 
          className="text-xs text-slate-600 dark:text-slate-400"
          tick={{ fontSize: 12 }}
        />
        {showTooltip && <Tooltip content={<CustomTooltip />} />}
        {showLegend && <Legend content={<CustomLegend />} />}
        {Object.keys(data[0] || {}).filter(key => key !== 'name').map((key, index) => (
          <Bar
            key={key}
            dataKey={key}
            fill={colors[index % colors.length]}
            radius={[4, 4, 0, 0]}
            animationDuration={animate ? 1000 : 0}
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )

  const renderPieChart = () => {
    const pieData = data.map((item, index) => ({
      ...item,
      fill: colors[index % colors.length]
    }))

    return (
      <ResponsiveContainer width={width} height={height}>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            animationDuration={animate ? 1000 : 0}
          >
            {pieData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          {showTooltip && <Tooltip content={<CustomTooltip />} />}
          {showLegend && <Legend content={<CustomLegend />} />}
        </PieChart>
      </ResponsiveContainer>
    )
  }

  const renderChart = () => {
    switch (type) {
      case 'area':
        return renderAreaChart()
      case 'bar':
        return renderBarChart()
      case 'pie':
        return renderPieChart()
      case 'line':
      default:
        return renderLineChart()
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`${className}`}
    >
      {renderChart()}
    </motion.div>
  )
}

// Predefined chart components for common use cases
export const FraudTrendChart = ({ data, ...props }) => (
  <Chart
    type="line"
    data={data}
    colors={['#EF4444', '#F59E0B', '#10B981']}
    {...props}
  />
)

export const TransactionVolumeChart = ({ data, ...props }) => (
  <Chart
    type="bar"
    data={data}
    colors={['#3B82F6', '#10B981']}
    {...props}
  />
)

export const RiskDistributionChart = ({ data, ...props }) => (
  <Chart
    type="pie"
    data={data}
    colors={['#10B981', '#F59E0B', '#EF4444', '#6B7280']}
    {...props}
  />
)

export const AIPerformanceChart = ({ data, ...props }) => (
  <Chart
    type="area"
    data={data}
    colors={['#8B5CF6', '#3B82F6']}
    {...props}
  />
)

export default Chart