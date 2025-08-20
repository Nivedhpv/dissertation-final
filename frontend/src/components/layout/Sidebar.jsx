import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  CreditCard,
  BarChart3,
  AlertTriangle,
  Settings,
  Shield,
  Activity,
  Users,
  Database
} from 'lucide-react'

const Sidebar = () => {
  const location = useLocation()

  const navigationItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      description: 'Overview and metrics'
    },
    {
      name: 'Transactions',
      href: '/transactions',
      icon: CreditCard,
      description: 'Transaction monitoring'
    },
    {
      name: 'Analytics',
      href: '/analytics',
      icon: BarChart3,
      description: 'AI insights and reports'
    },
    {
      name: 'Security Alerts',
      href: '/alerts',
      icon: AlertTriangle,
      description: 'Threat notifications'
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
      description: 'System configuration'
    }
  ]

  const systemStats = [
    {
      label: 'AI Model Accuracy',
      value: '94.2%',
      icon: Shield,
      color: 'text-green-500'
    },
    {
      label: 'Active Monitoring',
      value: '24/7',
      icon: Activity,
      color: 'text-blue-500'
    },
    {
      label: 'Protected Users',
      value: '1,247',
      icon: Users,
      color: 'text-purple-500'
    },
    {
      label: 'Threats Blocked',
      value: '89',
      icon: Database,
      color: 'text-red-500'
    }
  ]

  return (
    <aside className="fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-r border-slate-200 dark:border-slate-700 overflow-y-auto">
      <div className="p-6">
        {/* Navigation */}
        <nav className="space-y-2">
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
            Navigation
          </h2>
          
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.href || 
                           (item.href === '/dashboard' && location.pathname === '/')
            
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive: linkActive }) => {
                  const active = linkActive || isActive
                  return `group relative flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    active
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`
                }}
              >
                {({ isActive: linkActive }) => {
                  const active = linkActive || isActive
                  return (
                    <>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center w-full"
                      >
                        <Icon className={`w-5 h-5 mr-3 transition-colors ${
                          active ? 'text-white' : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300'
                        }`} />
                        <div className="flex-1">
                          <div className="font-medium">{item.name}</div>
                          <div className={`text-xs ${
                            active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'
                          }`}>
                            {item.description}
                          </div>
                        </div>
                      </motion.div>
                      
                      {active && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-white rounded-r-full"
                          initial={false}
                          transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        />
                      )}
                    </>
                  )
                }}
              </NavLink>
            )
          })}
        </nav>

        {/* System Stats */}
        <div className="mt-8">
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
            System Status
          </h2>
          
          <div className="space-y-3">
            {systemStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-200 dark:border-slate-700"
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${stat.color}`} />
                    <div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {stat.label}
                      </p>
                      <p className="text-sm font-semibold text-slate-800 dark:text-white">
                        {stat.value}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* AI Status Indicator */}
        <div className="mt-8">
          <motion.div
            animate={{ 
              boxShadow: [
                '0 0 0 0 rgba(34, 197, 94, 0.7)',
                '0 0 0 10px rgba(34, 197, 94, 0)',
                '0 0 0 0 rgba(34, 197, 94, 0)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800"
          >
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
              <div>
                <p className="text-sm font-medium text-green-800 dark:text-green-300">
                  AI System Active
                </p>
                <p className="text-xs text-green-600 dark:text-green-400">
                  Real-time monitoring enabled
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6">
          <h2 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">
            Quick Actions
          </h2>
          
          <div className="space-y-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              🔍 Run Security Scan
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              📊 Generate Report
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full p-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              🤖 Update AI Model
            </motion.button>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar