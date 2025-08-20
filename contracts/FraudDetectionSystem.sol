// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

/**
 * @title FraudDetectionSystem
 * @dev Hybrid AI-based fraud detection and intrusion prevention system
 */
contract FraudDetectionSystem is Ownable, ReentrancyGuard {
    using Counters for Counters.Counter;
    
    Counters.Counter private _transactionIds;
    Counters.Counter private _alertIds;
    
    // Enums
    enum TransactionStatus { Pending, Approved, Flagged, Rejected }
    enum AlertLevel { Low, Medium, High, Critical }
    enum UserRole { User, Analyst, Admin }
    
    // Structs
    struct Transaction {
        uint256 id;
        address user;
        uint256 amount;
        string transactionType;
        uint256 timestamp;
        TransactionStatus status;
        uint256 riskScore;
        string metadata;
    }
    
    struct SecurityAlert {
        uint256 id;
        address triggeredBy;
        AlertLevel level;
        string alertType;
        string description;
        uint256 timestamp;
        bool resolved;
        address resolvedBy;
    }
    
    struct UserProfile {
        address userAddress;
        UserRole role;
        uint256 riskScore;
        uint256 transactionCount;
        uint256 lastActivity;
        bool isBlacklisted;
        string[] behaviorPatterns;
    }
    
    struct AIModel {
        string modelHash;
        uint256 version;
        uint256 accuracy;
        uint256 lastUpdated;
        bool isActive;
    }
    
    // State variables
    mapping(uint256 => Transaction) public transactions;
    mapping(uint256 => SecurityAlert) public alerts;
    mapping(address => UserProfile) public userProfiles;
    mapping(address => bool) public authorizedAnalysts;
    
    AIModel public currentAIModel;
    uint256 public constant RISK_THRESHOLD = 70;
    uint256 public constant MAX_TRANSACTION_AMOUNT = 1000000 * 10**18; // 1M tokens
    
    // Events
    event TransactionSubmitted(uint256 indexed transactionId, address indexed user, uint256 amount);
    event TransactionApproved(uint256 indexed transactionId, address indexed approver);
    event TransactionFlagged(uint256 indexed transactionId, uint256 riskScore, string reason);
    event SecurityAlertTriggered(uint256 indexed alertId, AlertLevel level, string alertType);
    event UserBlacklisted(address indexed user, string reason);
    event AIModelUpdated(string modelHash, uint256 version);
    event IntrusionDetected(address indexed suspiciousAddress, string detectionMethod);
    
    // Modifiers
    modifier onlyAnalyst() {
        require(authorizedAnalysts[msg.sender] || owner() == msg.sender, "Not authorized analyst");
        _;
    }
    
    modifier validTransaction(uint256 amount) {
        require(amount > 0, "Amount must be greater than 0");
        require(amount <= MAX_TRANSACTION_AMOUNT, "Amount exceeds maximum limit");
        _;
    }
    
    modifier notBlacklisted(address user) {
        require(!userProfiles[user].isBlacklisted, "User is blacklisted");
        _;
    }
    
    constructor() {
        // Initialize default AI model
        currentAIModel = AIModel({
            modelHash: "QmDefaultModelHash123",
            version: 1,
            accuracy: 85,
            lastUpdated: block.timestamp,
            isActive: true
        });
        
        // Set deployer as first analyst
        authorizedAnalysts[msg.sender] = true;
    }
    
    /**
     * @dev Submit a transaction for fraud detection analysis
     */
    function submitTransaction(
        uint256 amount,
        string memory transactionType,
        string memory metadata
    ) external validTransaction(amount) notBlacklisted(msg.sender) nonReentrant {
        _transactionIds.increment();
        uint256 transactionId = _transactionIds.current();
        
        // Calculate risk score using AI model simulation
        uint256 riskScore = _calculateRiskScore(msg.sender, amount, transactionType);
        
        TransactionStatus status = riskScore >= RISK_THRESHOLD ? 
            TransactionStatus.Flagged : TransactionStatus.Pending;
        
        transactions[transactionId] = Transaction({
            id: transactionId,
            user: msg.sender,
            amount: amount,
            transactionType: transactionType,
            timestamp: block.timestamp,
            status: status,
            riskScore: riskScore,
            metadata: metadata
        });
        
        // Update user profile
        _updateUserProfile(msg.sender);
        
        emit TransactionSubmitted(transactionId, msg.sender, amount);
        
        if (status == TransactionStatus.Flagged) {
            emit TransactionFlagged(transactionId, riskScore, "High risk score detected");
            _triggerSecurityAlert(AlertLevel.High, "Suspicious Transaction", 
                string(abi.encodePacked("Transaction ", _uint2str(transactionId), " flagged for review")));
        }
    }
    
    /**
     * @dev Approve a flagged transaction (analyst only)
     */
    function approveTransaction(uint256 transactionId) external onlyAnalyst {
        require(transactions[transactionId].id != 0, "Transaction does not exist");
        require(transactions[transactionId].status == TransactionStatus.Flagged || 
                transactions[transactionId].status == TransactionStatus.Pending, "Invalid transaction status");
        
        transactions[transactionId].status = TransactionStatus.Approved;
        emit TransactionApproved(transactionId, msg.sender);
    }
    
    /**
     * @dev Reject a transaction and potentially blacklist user
     */
    function rejectTransaction(uint256 transactionId, bool blacklistUser, string memory reason) 
        external onlyAnalyst {
        require(transactions[transactionId].id != 0, "Transaction does not exist");
        
        transactions[transactionId].status = TransactionStatus.Rejected;
        
        if (blacklistUser) {
            address user = transactions[transactionId].user;
            userProfiles[user].isBlacklisted = true;
            emit UserBlacklisted(user, reason);
        }
    }
    
    /**
     * @dev Trigger security alert for intrusion detection
     */
    function triggerIntrusionAlert(
        address suspiciousAddress,
        AlertLevel level,
        string memory detectionMethod,
        string memory description
    ) external onlyAnalyst {
        _triggerSecurityAlert(level, "Intrusion Detection", description);
        emit IntrusionDetected(suspiciousAddress, detectionMethod);
        
        // Auto-blacklist for critical intrusions
        if (level == AlertLevel.Critical) {
            userProfiles[suspiciousAddress].isBlacklisted = true;
            emit UserBlacklisted(suspiciousAddress, "Critical intrusion detected");
        }
    }
    
    /**
     * @dev Update AI model (owner only)
     */
    function updateAIModel(
        string memory modelHash,
        uint256 accuracy
    ) external onlyOwner {
        require(accuracy >= 50 && accuracy <= 100, "Invalid accuracy range");
        
        currentAIModel.modelHash = modelHash;
        currentAIModel.version++;
        currentAIModel.accuracy = accuracy;
        currentAIModel.lastUpdated = block.timestamp;
        
        emit AIModelUpdated(modelHash, currentAIModel.version);
    }
    
    /**
     * @dev Add authorized analyst
     */
    function addAnalyst(address analyst) external onlyOwner {
        authorizedAnalysts[analyst] = true;
        userProfiles[analyst].role = UserRole.Analyst;
    }
    
    /**
     * @dev Remove analyst authorization
     */
    function removeAnalyst(address analyst) external onlyOwner {
        authorizedAnalysts[analyst] = false;
        userProfiles[analyst].role = UserRole.User;
    }
    
    /**
     * @dev Get transaction details
     */
    function getTransaction(uint256 transactionId) external view returns (Transaction memory) {
        return transactions[transactionId];
    }
    
    /**
     * @dev Get user profile
     */
    function getUserProfile(address user) external view returns (UserProfile memory) {
        return userProfiles[user];
    }
    
    /**
     * @dev Get current AI model info
     */
    function getAIModelInfo() external view returns (AIModel memory) {
        return currentAIModel;
    }
    
    /**
     * @dev Internal function to calculate risk score
     */
    function _calculateRiskScore(
        address user,
        uint256 amount,
        string memory transactionType
    ) internal view returns (uint256) {
        uint256 baseScore = 20;
        
        // Amount-based risk
        if (amount > 100000 * 10**18) baseScore += 30;
        else if (amount > 50000 * 10**18) baseScore += 20;
        else if (amount > 10000 * 10**18) baseScore += 10;
        
        // User history-based risk
        UserProfile memory profile = userProfiles[user];
        baseScore += profile.riskScore / 10;
        
        // Time-based risk (unusual hours)
        uint256 hour = (block.timestamp / 3600) % 24;
        if (hour < 6 || hour > 22) baseScore += 15;
        
        // Transaction frequency risk
        if (profile.transactionCount > 10 && 
            block.timestamp - profile.lastActivity < 3600) {
            baseScore += 25;
        }
        
        return baseScore > 100 ? 100 : baseScore;
    }
    
    /**
     * @dev Internal function to update user profile
     */
    function _updateUserProfile(address user) internal {
        UserProfile storage profile = userProfiles[user];
        profile.userAddress = user;
        profile.transactionCount++;
        profile.lastActivity = block.timestamp;
        
        if (profile.role == UserRole.User && !authorizedAnalysts[user]) {
            profile.role = UserRole.User;
        }
    }
    
    /**
     * @dev Internal function to trigger security alert
     */
    function _triggerSecurityAlert(
        AlertLevel level,
        string memory alertType,
        string memory description
    ) internal {
        _alertIds.increment();
        uint256 alertId = _alertIds.current();
        
        alerts[alertId] = SecurityAlert({
            id: alertId,
            triggeredBy: msg.sender,
            level: level,
            alertType: alertType,
            description: description,
            timestamp: block.timestamp,
            resolved: false,
            resolvedBy: address(0)
        });
        
        emit SecurityAlertTriggered(alertId, level, alertType);
    }
    
    /**
     * @dev Utility function to convert uint to string
     */
    function _uint2str(uint256 _i) internal pure returns (string memory) {
        if (_i == 0) {
            return "0";
        }
        uint256 j = _i;
        uint256 len;
        while (j != 0) {
            len++;
            j /= 10;
        }
        bytes memory bstr = new bytes(len);
        uint256 k = len;
        while (_i != 0) {
            k = k - 1;
            uint8 temp = (48 + uint8(_i - _i / 10 * 10));
            bytes1 b1 = bytes1(temp);
            bstr[k] = b1;
            _i /= 10;
        }
        return string(bstr);
    }
}