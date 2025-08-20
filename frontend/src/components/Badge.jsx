import React from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'

const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  rounded = true,
  removable = false,
  onRemove = null,
  icon: Icon = null,
  className = '',
  animate = true,
  ...props
}) => {
  const variants = {
    primary: {
      solid: 'bg-primary-600 text-white',
      outline: 'border border-primary-600 text-primary-600 bg-transparent',
      soft: 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200'
    },
    secondary: {
      solid: 'bg-secondary-600 text-white',
      outline: 'border border-secondary-600 text-secondary-600 bg-transparent',
      soft: 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900 dark:text-secondary-200'
    },
    success: {
      solid: 'bg-success-600 text-white',
      outline: 'border border-success-600 text-success-600 bg-transparent',
      soft: 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200'
    },
    warning: {
      solid: 'bg-warning-600 text-white',
      outline: 'border border-warning-600 text-warning-600 bg-transparent',
      soft: 'bg-warning-100 text-warning-800 dark:bg-warning-900 dark:text-warning-200'
    },
    danger: {
      solid: 'bg-danger-600 text-white',
      outline: 'border border-danger-600 text-danger-600 bg-transparent',
      soft: 'bg-danger-100 text-danger-800 dark:bg-danger-900 dark:text-danger-200'
    },
    info: {
      solid: 'bg-blue-600 text-white',
      outline: 'border border-blue-600 text-blue-600 bg-transparent',
      soft: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    },
    neutral: {
      solid: 'bg-slate-600 text-white',
      outline: 'border border-slate-600 text-slate-600 bg-transparent',
      soft: 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
    }
  }

  const sizes = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
    xl: 'px-5 py-2 text-lg'
  }

  // Extract style from variant (e.g., 'primary-soft' -> variant: 'primary', style: 'soft')
  const [variantName, style = 'soft'] = variant.split('-')
  const variantClasses = variants[variantName] || variants.primary
  const styleClasses = variantClasses[style] || variantClasses.soft

  const baseClasses = `
    inline-flex items-center font-medium
    ${rounded ? 'rounded-full' : 'rounded-md'}
    ${sizes[size]}
    ${styleClasses}
    transition-all duration-200
  `

  const BadgeComponent = animate ? motion.span : 'span'
  const animationProps = animate ? {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 },
    transition: { duration: 0.2 }
  } : {}

  return (
    <BadgeComponent
      className={`${baseClasses} ${className}`}
      {...animationProps}
      {...props}
    >
      {Icon && (
        <Icon className={`${size === 'xs' ? 'w-3 h-3' : size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'} ${children ? 'mr-1.5' : ''}`} />
      )}
      {children}
      {removable && onRemove && (
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
          className={`ml-1.5 hover:bg-black hover:bg-opacity-10 rounded-full p-0.5 transition-colors`}
        >
          <X className={`${size === 'xs' ? 'w-2 h-2' : size === 'sm' ? 'w-3 h-3' : 'w-3 h-3'}`} />
        </motion.button>
      )}
    </BadgeComponent>
  )
}

// Predefined badge components for common use cases
export const StatusBadge = ({ status, ...props }) => {
  const statusConfig = {
    active: { variant: 'success', children: 'Active' },
    inactive: { variant: 'neutral', children: 'Inactive' },
    pending: { variant: 'warning', children: 'Pending' },
    approved: { variant: 'success', children: 'Approved' },
    rejected: { variant: 'danger', children: 'Rejected' },
    blocked: { variant: 'danger', children: 'Blocked' },
    processing: { variant: 'info', children: 'Processing' }
  }

  const config = statusConfig[status] || statusConfig.inactive

  return <Badge {...config} {...props} />
}

export const RiskBadge = ({ risk, ...props }) => {
  const riskConfig = {
    low: { variant: 'success', children: 'Low Risk' },
    medium: { variant: 'warning', children: 'Medium Risk' },
    high: { variant: 'danger', children: 'High Risk' },
    critical: { variant: 'danger-solid', children: 'Critical Risk' }
  }

  const config = riskConfig[risk] || riskConfig.low

  return <Badge {...config} {...props} />
}

export const PriorityBadge = ({ priority, ...props }) => {
  const priorityConfig = {
    low: { variant: 'neutral', children: 'Low' },
    medium: { variant: 'warning', children: 'Medium' },
    high: { variant: 'danger', children: 'High' },
    urgent: { variant: 'danger-solid', children: 'Urgent' }
  }

  const config = priorityConfig[priority] || priorityConfig.low

  return <Badge {...config} {...props} />
}

export const TypeBadge = ({ type, ...props }) => {
  const typeConfig = {
    fraud: { variant: 'danger', children: 'Fraud' },
    suspicious: { variant: 'warning', children: 'Suspicious' },
    normal: { variant: 'success', children: 'Normal' },
    verified: { variant: 'success-solid', children: 'Verified' },
    unverified: { variant: 'neutral', children: 'Unverified' },
    intrusion: { variant: 'danger-solid', children: 'Intrusion' },
    anomaly: { variant: 'warning-solid', children: 'Anomaly' }
  }

  const config = typeConfig[type] || typeConfig.normal

  return <Badge {...config} {...props} />
}

// Badge group component for displaying multiple badges
export const BadgeGroup = ({ children, className = '', spacing = 'normal' }) => {
  const spacingClasses = {
    tight: 'space-x-1',
    normal: 'space-x-2',
    loose: 'space-x-3'
  }

  return (
    <div className={`flex items-center flex-wrap gap-y-1 ${spacingClasses[spacing]} ${className}`}>
      {children}
    </div>
  )
}

// Notification badge (dot indicator)
export const NotificationBadge = ({ count, max = 99, show = true, className = '', ...props }) => {
  if (!show || count <= 0) return null

  const displayCount = count > max ? `${max}+` : count

  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`
        absolute -top-1 -right-1 inline-flex items-center justify-center
        px-1.5 py-0.5 text-xs font-bold leading-none text-white
        bg-danger-600 rounded-full min-w-[1.25rem] h-5
        ${className}
      `}
      {...props}
    >
      {displayCount}
    </motion.span>
  )
}

export default Badge