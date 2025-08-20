import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const StatsCard = ({
  title,
  value,
  change,
  changeType = 'neutral', // 'positive', 'negative', 'neutral'
  icon: Icon,
  color = 'primary',
  size = 'md',
  loading = false,
  className = '',
  onClick = null
}) => {
  const colorClasses = {
    primary: {
      bg: 'bg-primary-50 dark:bg-primary-900',
      icon: 'text-primary-600 dark:text-primary-400',
      border: 'border-primary-200 dark:border-primary-700'
    },
    secondary: {
      bg: 'bg-secondary-50 dark:bg-secondary-900',
      icon: 'text-secondary-600 dark:text-secondary-400',
      border: 'border-secondary-200 dark:border-secondary-700'
    },
    success: {
      bg: 'bg-success-50 dark:bg-success-900',
      icon: 'text-success-600 dark:text-success-400',
      border: 'border-success-200 dark:border-success-700'
    },
    warning: {
      bg: 'bg-warning-50 dark:bg-warning-900',
      icon: 'text-warning-600 dark:text-warning-400',
      border: 'border-warning-200 dark:border-warning-700'
    },
    danger: {
      bg: 'bg-danger-50 dark:bg-danger-900',
      icon: 'text-danger-600 dark:text-danger-400',
      border: 'border-danger-200 dark:border-danger-700'
    }
  }

  const sizeClasses = {
    sm: {
      padding: 'p-4',
      iconSize: 'w-8 h-8',
      titleSize: 'text-sm',
      valueSize: 'text-xl',
      changeSize: 'text-xs'
    },
    md: {
      padding: 'p-6',
      iconSize: 'w-10 h-10',
      titleSize: 'text-base',
      valueSize: 'text-2xl',
      changeSize: 'text-sm'
    },
    lg: {
      padding: 'p-8',
      iconSize: 'w-12 h-12',
      titleSize: 'text-lg',
      valueSize: 'text-3xl',
      changeSize: 'text-base'
    }
  }

  const changeTypeClasses = {
    positive: 'text-success-600 dark:text-success-400',
    negative: 'text-danger-600 dark:text-danger-400',
    neutral: 'text-slate-600 dark:text-slate-400'
  }

  const getTrendIcon = () => {
    switch (changeType) {
      case 'positive':
        return TrendingUp
      case 'negative':
        return TrendingDown
      default:
        return Minus
    }
  }

  const TrendIcon = getTrendIcon()
  const colorClass = colorClasses[color]
  const sizeClass = sizeClasses[size]

  const formatValue = (val) => {
    if (typeof val === 'number') {
      if (val >= 1000000) {
        return `${(val / 1000000).toFixed(1)}M`
      } else if (val >= 1000) {
        return `${(val / 1000).toFixed(1)}K`
      }
      return val.toLocaleString()
    }
    return val
  }

  const formatChange = (val) => {
    if (typeof val === 'number') {
      const sign = val > 0 ? '+' : ''
      return `${sign}${val}%`
    }
    return val
  }

  if (loading) {
    return (
      <div className={`card ${sizeClass.padding} ${className}`}>
        <div className="animate-pulse">
          <div className="flex items-center justify-between mb-4">
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
            <div className={`${sizeClass.iconSize} bg-slate-200 dark:bg-slate-700 rounded`}></div>
          </div>
          <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-2"></div>
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/3"></div>
        </div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={onClick ? { scale: 1.02 } : {}}
      whileTap={onClick ? { scale: 0.98 } : {}}
      className={`
        card ${sizeClass.padding} ${className}
        ${onClick ? 'cursor-pointer hover:shadow-lg transition-shadow' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className={`font-medium text-slate-600 dark:text-slate-400 ${sizeClass.titleSize}`}>
          {title}
        </h3>
        {Icon && (
          <div className={`${colorClass.bg} ${colorClass.border} border rounded-lg p-2`}>
            <Icon className={`${sizeClass.iconSize} ${colorClass.icon}`} />
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <div className={`font-bold text-slate-800 dark:text-white ${sizeClass.valueSize}`}>
          {formatValue(value)}
        </div>
        
        {change !== undefined && (
          <div className={`flex items-center space-x-1 ${changeTypeClasses[changeType]} ${sizeClass.changeSize}`}>
            <TrendIcon className="w-4 h-4" />
            <span className="font-medium">
              {formatChange(change)}
            </span>
            <span className="text-slate-500 dark:text-slate-400">
              vs last period
            </span>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// Predefined stats cards for common metrics
export const FraudDetectionStats = ({ detectedFrauds, ...props }) => (
  <StatsCard
    title="Frauds Detected"
    value={detectedFrauds}
    color="danger"
    {...props}
  />
)

export const TransactionStats = ({ totalTransactions, ...props }) => (
  <StatsCard
    title="Total Transactions"
    value={totalTransactions}
    color="primary"
    {...props}
  />
)

export const AccuracyStats = ({ accuracy, ...props }) => (
  <StatsCard
    title="AI Accuracy"
    value={`${accuracy}%`}
    color="success"
    {...props}
  />
)

export const ThreatStats = ({ threatsBlocked, ...props }) => (
  <StatsCard
    title="Threats Blocked"
    value={threatsBlocked}
    color="warning"
    {...props}
  />
)

// Stats grid component for displaying multiple stats
export const StatsGrid = ({ children, columns = 4, className = '' }) => {
  const gridClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5',
    6: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6'
  }

  return (
    <div className={`grid ${gridClasses[columns]} gap-6 ${className}`}>
      {children}
    </div>
  )
}

export default StatsCard