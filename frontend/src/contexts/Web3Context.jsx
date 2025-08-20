import React, { createContext, useContext, useState, useEffect } from 'react'
import Web3 from 'web3'
import detectEthereumProvider from '@metamask/detect-provider'
import toast from 'react-hot-toast'
import FraudDetectionSystemABI from '../contracts/FraudDetectionSystem.json'

const Web3Context = createContext()

export const useWeb3 = () => {
  const context = useContext(Web3Context)
  if (!context) {
    throw new Error('useWeb3 must be used within a Web3Provider')
  }
  return context
}

export const Web3Provider = ({ children }) => {
  const [web3, setWeb3] = useState(null)
  const [account, setAccount] = useState('')
  const [isConnected, setIsConnected] = useState(false)
  const [networkId, setNetworkId] = useState(null)
  const [contract, setContract] = useState(null)
  const [loading, setLoading] = useState(false)
  const [balance, setBalance] = useState('0')

  // Contract address - update this after deployment
  const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS || '0x...'

  const initWeb3 = async () => {
    try {
      const provider = await detectEthereumProvider()
      
      if (provider) {
        const web3Instance = new Web3(provider)
        setWeb3(web3Instance)
        
        // Get network ID
        const netId = await web3Instance.eth.net.getId()
        setNetworkId(netId)
        
        // Check if already connected
        const accounts = await web3Instance.eth.getAccounts()
        if (accounts.length > 0) {
          setAccount(accounts[0])
          setIsConnected(true)
          await loadContract(web3Instance)
          await getBalance(web3Instance, accounts[0])
        }
        
        // Listen for account changes
        provider.on('accountsChanged', handleAccountsChanged)
        provider.on('chainChanged', handleChainChanged)
        
        return true
      } else {
        toast.error('Please install MetaMask!')
        return false
      }
    } catch (error) {
      console.error('Error initializing Web3:', error)
      toast.error('Failed to initialize Web3')
      return false
    }
  }

  const connectWallet = async () => {
    if (!web3) {
      const initialized = await initWeb3()
      if (!initialized) return false
    }

    try {
      setLoading(true)
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      })
      
      if (accounts.length > 0) {
        setAccount(accounts[0])
        setIsConnected(true)
        await loadContract(web3)
        await getBalance(web3, accounts[0])
        toast.success('Wallet connected successfully!')
        return true
      }
    } catch (error) {
      console.error('Error connecting wallet:', error)
      if (error.code === 4001) {
        toast.error('Please connect to MetaMask.')
      } else {
        toast.error('Failed to connect wallet')
      }
      return false
    } finally {
      setLoading(false)
    }
  }

  const disconnectWallet = () => {
    setAccount('')
    setIsConnected(false)
    setContract(null)
    setBalance('0')
    toast.success('Wallet disconnected')
  }

  const loadContract = async (web3Instance) => {
    try {
      if (CONTRACT_ADDRESS && CONTRACT_ADDRESS !== '0x...') {
        const contractInstance = new web3Instance.eth.Contract(
          FraudDetectionSystemABI.abi,
          CONTRACT_ADDRESS
        )
        setContract(contractInstance)
        return contractInstance
      }
    } catch (error) {
      console.error('Error loading contract:', error)
      toast.error('Failed to load smart contract')
    }
  }

  const getBalance = async (web3Instance, address) => {
    try {
      const balanceWei = await web3Instance.eth.getBalance(address)
      const balanceEth = web3Instance.utils.fromWei(balanceWei, 'ether')
      setBalance(parseFloat(balanceEth).toFixed(4))
    } catch (error) {
      console.error('Error getting balance:', error)
    }
  }

  const handleAccountsChanged = (accounts) => {
    if (accounts.length === 0) {
      disconnectWallet()
    } else if (accounts[0] !== account) {
      setAccount(accounts[0])
      getBalance(web3, accounts[0])
      toast.info('Account changed')
    }
  }

  const handleChainChanged = (chainId) => {
    window.location.reload()
  }

  const switchToGanache = async () => {
    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x1691' }], // 5777 in hex
      })
    } catch (switchError) {
      if (switchError.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: '0x1691',
                chainName: 'Ganache',
                nativeCurrency: {
                  name: 'Ethereum',
                  symbol: 'ETH',
                  decimals: 18,
                },
                rpcUrls: ['http://127.0.0.1:7545'],
                blockExplorerUrls: null,
              },
            ],
          })
        } catch (addError) {
          console.error('Error adding Ganache network:', addError)
          toast.error('Failed to add Ganache network')
        }
      }
    }
  }

  // Contract interaction methods
  const submitTransaction = async (amount, transactionType, metadata) => {
    if (!contract || !account) {
      toast.error('Please connect your wallet first')
      return false
    }

    try {
      setLoading(true)
      const amountWei = web3.utils.toWei(amount.toString(), 'ether')
      
      const result = await contract.methods
        .submitTransaction(amountWei, transactionType, metadata)
        .send({ from: account })
      
      toast.success('Transaction submitted successfully!')
      return result
    } catch (error) {
      console.error('Error submitting transaction:', error)
      toast.error('Failed to submit transaction')
      return false
    } finally {
      setLoading(false)
    }
  }

  const getTransaction = async (transactionId) => {
    if (!contract) return null

    try {
      const transaction = await contract.methods.getTransaction(transactionId).call()
      return transaction
    } catch (error) {
      console.error('Error getting transaction:', error)
      return null
    }
  }

  const getUserProfile = async (address = account) => {
    if (!contract || !address) return null

    try {
      const profile = await contract.methods.getUserProfile(address).call()
      return profile
    } catch (error) {
      console.error('Error getting user profile:', error)
      return null
    }
  }

  const getAIModelInfo = async () => {
    if (!contract) return null

    try {
      const modelInfo = await contract.methods.getAIModelInfo().call()
      return modelInfo
    } catch (error) {
      console.error('Error getting AI model info:', error)
      return null
    }
  }

  const approveTransaction = async (transactionId) => {
    if (!contract || !account) {
      toast.error('Please connect your wallet first')
      return false
    }

    try {
      setLoading(true)
      const result = await contract.methods
        .approveTransaction(transactionId)
        .send({ from: account })
      
      toast.success('Transaction approved successfully!')
      return result
    } catch (error) {
      console.error('Error approving transaction:', error)
      toast.error('Failed to approve transaction')
      return false
    } finally {
      setLoading(false)
    }
  }

  const rejectTransaction = async (transactionId, blacklistUser, reason) => {
    if (!contract || !account) {
      toast.error('Please connect your wallet first')
      return false
    }

    try {
      setLoading(true)
      const result = await contract.methods
        .rejectTransaction(transactionId, blacklistUser, reason)
        .send({ from: account })
      
      toast.success('Transaction rejected successfully!')
      return result
    } catch (error) {
      console.error('Error rejecting transaction:', error)
      toast.error('Failed to reject transaction')
      return false
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    initWeb3()
  }, [])

  const value = {
    web3,
    account,
    isConnected,
    networkId,
    contract,
    loading,
    balance,
    connectWallet,
    disconnectWallet,
    switchToGanache,
    submitTransaction,
    getTransaction,
    getUserProfile,
    getAIModelInfo,
    approveTransaction,
    rejectTransaction,
  }

  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>
}