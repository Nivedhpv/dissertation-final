import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Clock,
  MoreVertical,
  ArrowUpDown,
  Calendar,
  DollarSign,
  User,
  Shield
} from 'lucide-react'
import { useWeb3 } from '../contexts/Web3Context'
import toast from 'react-hot-toast'

const Transactions = () => {
  const { submitTransaction, getTransaction, approveTransaction, rejectTransaction, account } = useWeb3()
  const [transactions, setTransactions] = useState([])
  const [filteredTransactions, setFilteredTransactions] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [riskFilter, setRiskFilter] = useState('all')
  const [sortBy, setSortBy] = useState('timestamp')
  const [sortOrder, setSortOrder] = useState('desc')
  const [showNewTransactionModal, setShowNewTransactionModal] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState(null)
  const [loading, setLoading] = useState(false)

  // Mock transaction data
  const mockTransactions = [
    {
      id: 1,
      txHash: '0x1234567890abcdef...',
      user: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
      amount: '1250.00',
      transactionType: 'transfer',
      timestamp: Date.now() - 120000,
      status: 0, // Pending
      riskScore: 25,
      metadata: 'Regular transfer to known address',
      fromAddress: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
      toAddress: '0x8ba1f109551bD432803012645Hac136c22C177ec',
      gasUsed: '21000',
      gasPrice: '20'
    },
    {
      id: 2,
      txHash: '0xabcdef1234567890...',
      user: '0x8ba1f109551bD432803012645Hac136c22C177ec',
      amount: '50000.00',
      transactionType: 'withdrawal',
      timestamp: Date.now() - 300000,
      status: 2, // Flagged
      riskScore: 85,
      metadata: 'Large withdrawal to new address',
      fromAddress: '0x8ba1f109551bD432803012645Hac136c22C177ec',
      toAddress: '0x1234567890abcdef1234567890abcdef12345678',
      gasUsed: '45000',
      gasPrice: '25'
    },
    {
      id: 3,
      txHash: '0x9876543210fedcba...',
      user: '0x1234567890abcdef1234567890abcdef12345678',
      amount: '750.50',
      transactionType: 'deposit',
      timestamp: Date.now() - 480000,
      status: 1, // Approved
      riskScore: 15,
      metadata: 'Deposit from verified exchange',
      fromAddress: '0x1234567890abcdef1234567890abcdef12345678',
      toAddress: '0x742d35Cc6634C0532925a3b8D4C0532925a3b8D4',
      gasUsed: '21000',
      gasPrice: '18'
    }
  ]

  useEffect(() => {
    setTransactions(mockTransactions)
    setFilteredTransactions(mockTransactions)
  }, [])

  useEffect(() => {
    let filtered = transactions.filter(tx => {
      const matchesSearch = 
        tx.txHash.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tx.transactionType.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesStatus = statusFilter === 'all' || tx.status.toString() === statusFilter
      
      const matchesRisk = 
        riskFilter === 'all' ||
        (riskFilter === 'low' && tx.riskScore < 30) ||
        (riskFilter === 'medium' && tx.riskScore >= 30 && tx.riskScore < 70) ||
        (riskFilter === 'high' && tx.riskScore >= 70)
      
      return matchesSearch && matchesStatus && matchesRisk
    })

    // Sort transactions
    filtered.sort((a, b) => {
      let aValue = a[sortBy]
      let bValue = b[sortBy]
      
      if (sortBy === 'amount') {
        aValue = parseFloat(a.amount)
        bValue = parseFloat(b.amount)
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    setFilteredTransactions(filtered)
  }, [transactions, searchTerm, statusFilter, riskFilter, sortBy, sortOrder])

  const getStatusInfo = (status) => {
    switch (status) {
      case 0:
        return { label: 'Pending', icon: Clock, color: 'text-yellow-600 bg-yellow-100' }
      case 1:
        return { label: 'Approved', icon: CheckCircle, color: 'text-green-600 bg-green-100' }
      case 2:
        return { label: 'Flagged', icon: AlertTriangle, color: 'text-red-600 bg-red-100' }
      case 3:
        return { label: 'Rejected', icon: XCircle, color: 'text-red-600 bg-red-100' }
      default:
        return { label: 'Unknown', icon: Clock, color: 'text-gray-600 bg-gray-100' }
    }
  }

  const getRiskLevel = (score) => {
    if (score < 30) return { label: 'Low', color: 'text-green-600 bg-green-100' }
    if (score < 70) return { label: 'Medium', color: 'text-yellow-600 bg-yellow-100' }
    return { label: 'High', color: 'text-red-600 bg-red-100' }
  }

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp).toLocaleString()
  }

  const handleApprove = async (transactionId) => {
    setLoading(true)
    try {
      await approveTransaction(transactionId)
      // Update local state
      setTransactions(prev => 
        prev.map(tx => 
          tx.id === transactionId ? { ...tx, status: 1 } : tx
        )
      )
      toast.success('Transaction approved successfully')
    } catch (error) {
      toast.error('Failed to approve transaction')
    }
    setLoading(false)
  }

  const handleReject = async (transactionId, blacklist = false) => {
    setLoading(true)
    try {
      await rejectTransaction(transactionId, blacklist, 'Manual review rejection')
      // Update local state
      setTransactions(prev => 
        prev.map(tx => 
          tx.id === transactionId ? { ...tx, status: 3 } : tx
        )
      )
      toast.success('Transaction rejected successfully')
    } catch (error) {
      toast.error('Failed to reject transaction')
    }
    setLoading(false)
  }

  const handleNewTransaction = async (formData) => {
    setLoading(true)
    try {
      const result = await submitTransaction(
        formData.amount,
        formData.type,
        formData.description
      )
      if (result) {
        toast.success('Transaction submitted successfully')
        setShowNewTransactionModal(false)
        // Refresh transactions list
      }
    } catch (error) {
      toast.error('Failed to submit transaction')
    }
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
            Transaction Monitoring
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-1">
            Monitor and analyze financial transactions in real-time
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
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
            onClick={() => setShowNewTransactionModal(true)}
            className="btn-primary btn-md flex items-center space-x-2"
          >
            <DollarSign className="w-4 h-4" />
            <span>New Transaction</span>
          </motion.button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="card p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input pl-10"
            />
          </div>
          
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Status</option>
            <option value="0">Pending</option>
            <option value="1">Approved</option>
            <option value="2">Flagged</option>
            <option value="3">Rejected</option>
          </select>
          
          {/* Risk Filter */}
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="input"
          >
            <option value="all">All Risk Levels</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
          
          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input"
          >
            <option value="timestamp">Sort by Time</option>
            <option value="amount">Sort by Amount</option>
            <option value="riskScore">Sort by Risk</option>
          </select>
          
          {/* Sort Order */}
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="btn-outline btn-md flex items-center space-x-2"
          >
            <ArrowUpDown className="w-4 h-4" />
            <span>{sortOrder === 'asc' ? 'Ascending' : 'Descending'}</span>
          </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 dark:bg-slate-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Transaction
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Amount
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Risk Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
              {filteredTransactions.map((transaction) => {
                const statusInfo = getStatusInfo(transaction.status)
                const riskInfo = getRiskLevel(transaction.riskScore)
                const StatusIcon = statusInfo.icon
                
                return (
                  <motion.tr
                    key={transaction.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          #{transaction.id}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 font-mono">
                          {formatAddress(transaction.txHash)}
                        </div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-900 dark:text-white font-mono">
                          {formatAddress(transaction.user)}
                        </span>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">
                        ${transaction.amount}
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {transaction.transactionType}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {statusInfo.label}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${riskInfo.color}`}>
                          {riskInfo.label}
                        </span>
                        <span className="text-sm text-slate-500 dark:text-slate-400">
                          {transaction.riskScore}%
                        </span>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                      {formatTimestamp(transaction.timestamp)}
                    </td>
                    
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => setSelectedTransaction(transaction)}
                          className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          <Eye className="w-4 h-4" />
                        </motion.button>
                        
                        {transaction.status === 2 && ( // Flagged
                          <>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleApprove(transaction.id)}
                              disabled={loading}
                              className="text-green-600 hover:text-green-900 dark:text-green-400 dark:hover:text-green-300"
                            >
                              <CheckCircle className="w-4 h-4" />
                            </motion.button>
                            
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleReject(transaction.id)}
                              disabled={loading}
                              className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-300"
                            >
                              <XCircle className="w-4 h-4" />
                            </motion.button>
                          </>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </div>
        
        {filteredTransactions.length === 0 && (
          <div className="text-center py-12">
            <Shield className="w-12 h-12 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
              No transactions found
            </h3>
            <p className="text-slate-500 dark:text-slate-400">
              Try adjusting your search criteria or filters
            </p>
          </div>
        )}
      </div>

      {/* Transaction Details Modal */}
      {selectedTransaction && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                Transaction Details
              </h3>
              <button
                onClick={() => setSelectedTransaction(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Transaction ID
                  </label>
                  <p className="text-slate-800 dark:text-white font-mono">
                    #{selectedTransaction.id}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Transaction Hash
                  </label>
                  <p className="text-slate-800 dark:text-white font-mono text-sm">
                    {selectedTransaction.txHash}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    From Address
                  </label>
                  <p className="text-slate-800 dark:text-white font-mono text-sm">
                    {selectedTransaction.fromAddress}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    To Address
                  </label>
                  <p className="text-slate-800 dark:text-white font-mono text-sm">
                    {selectedTransaction.toAddress}
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Amount
                  </label>
                  <p className="text-slate-800 dark:text-white font-semibold">
                    ${selectedTransaction.amount}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Type
                  </label>
                  <p className="text-slate-800 dark:text-white">
                    {selectedTransaction.transactionType}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Risk Score
                  </label>
                  <p className={`font-semibold ${
                    selectedTransaction.riskScore >= 70 ? 'text-red-600' :
                    selectedTransaction.riskScore >= 40 ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    {selectedTransaction.riskScore}%
                  </p>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  Description
                </label>
                <p className="text-slate-800 dark:text-white">
                  {selectedTransaction.metadata}
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Gas Used
                  </label>
                  <p className="text-slate-800 dark:text-white">
                    {selectedTransaction.gasUsed}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
                    Gas Price
                  </label>
                  <p className="text-slate-800 dark:text-white">
                    {selectedTransaction.gasPrice} Gwei
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}

export default Transactions