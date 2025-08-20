const FraudDetectionSystem = artifacts.require("FraudDetectionSystem");
const { expect } = require('chai');
const truffleAssert = require('truffle-assertions');

contract("FraudDetectionSystem", (accounts) => {
  let fraudDetectionSystem;
  const owner = accounts[0];
  const user1 = accounts[1];
  const user2 = accounts[2];
  const analyst = accounts[3];

  beforeEach(async () => {
    fraudDetectionSystem = await FraudDetectionSystem.new({ from: owner });
  });

  describe("Contract Deployment", () => {
    it("should deploy successfully", async () => {
      const address = await fraudDetectionSystem.address;
      assert.notEqual(address, 0x0);
      assert.notEqual(address, '');
      assert.notEqual(address, null);
      assert.notEqual(address, undefined);
    });

    it("should set the deployer as owner", async () => {
      const contractOwner = await fraudDetectionSystem.owner();
      assert.equal(contractOwner, owner);
    });

    it("should initialize with default AI model", async () => {
      const aiModel = await fraudDetectionSystem.getAIModelInfo();
      assert.equal(aiModel.modelHash, "QmDefaultModelHash123");
      assert.equal(Number(aiModel.version), 1);
      assert.equal(Number(aiModel.accuracy), 85);
      assert.equal(aiModel.isActive, true);
    });
  });

  describe("Transaction Submission", () => {
    it("should submit a low-risk transaction successfully", async () => {
      const amount = web3.utils.toWei("100", "ether");
      const transactionType = "transfer";
      const metadata = "Regular transfer";

      const result = await fraudDetectionSystem.submitTransaction(
        amount,
        transactionType,
        metadata,
        { from: user1 }
      );

      truffleAssert.eventEmitted(result, 'TransactionSubmitted', (ev) => {
        return ev.user === user1 && ev.amount.toString() === amount;
      });

      const transaction = await fraudDetectionSystem.getTransaction(1); // First transaction
      assert.equal(transaction.user, user1);
      assert.equal(transaction.amount.toString(), amount);
      assert.equal(transaction.transactionType, transactionType);
    });

    it("should flag high-risk transactions", async () => {
      // First, make multiple transactions to increase user's transaction frequency risk
      for (let i = 0; i < 12; i++) {
        await fraudDetectionSystem.submitTransaction(
          web3.utils.toWei("1", "ether"),
          "transfer",
          "Small transfer",
          { from: user1 }
        );
      }
      
      const amount = web3.utils.toWei("500000", "ether"); // Very high amount to ensure flagging
      const transactionType = "withdrawal";
      const metadata = "Large withdrawal";

      const result = await fraudDetectionSystem.submitTransaction(
        amount,
        transactionType,
        metadata,
        { from: user1 }
      );

      const transaction = await fraudDetectionSystem.getTransaction(13); // 13th transaction after 12 small ones
      
      truffleAssert.eventEmitted(result, 'TransactionFlagged');
      truffleAssert.eventEmitted(result, 'SecurityAlertTriggered');
      
      assert.equal(Number(transaction.status), 2); // Flagged status
    });

    it("should reject transactions with zero amount", async () => {
      await truffleAssert.reverts(
        fraudDetectionSystem.submitTransaction(
          0,
          "transfer",
          "Invalid transaction",
          { from: user1 }
        ),
        "Amount must be greater than 0"
      );
    });

    it("should reject transactions exceeding maximum limit", async () => {
      const maxAmount = web3.utils.toWei("1000001", "ether"); // Exceeds limit
      
      await truffleAssert.reverts(
        fraudDetectionSystem.submitTransaction(
          maxAmount,
          "transfer",
          "Excessive amount",
          { from: user1 }
        ),
        "Amount exceeds maximum limit"
      );
    });
  });

  describe("Analyst Functions", () => {
    beforeEach(async () => {
      await fraudDetectionSystem.addAnalyst(analyst, { from: owner });
    });

    it("should allow owner to add analysts", async () => {
      const isAnalyst = await fraudDetectionSystem.authorizedAnalysts(analyst);
      assert.equal(isAnalyst, true);
    });

    it("should allow analysts to approve transactions", async () => {
      // Submit a flagged transaction
      const amount = web3.utils.toWei("200000", "ether");
      await fraudDetectionSystem.submitTransaction(
        amount,
        "withdrawal",
        "Large withdrawal",
        { from: user1 }
      );

      // Approve the transaction
      const result = await fraudDetectionSystem.approveTransaction(1, { from: analyst });
      
      truffleAssert.eventEmitted(result, 'TransactionApproved', (ev) => {
        return Number(ev.transactionId) === 1 && ev.approver === analyst;
      });

      const transaction = await fraudDetectionSystem.getTransaction(1);
      assert.equal(Number(transaction.status), 1); // Approved status
    });

    it("should allow analysts to reject and blacklist users", async () => {
      // Submit a transaction
      const amount = web3.utils.toWei("1000", "ether");
      await fraudDetectionSystem.submitTransaction(
        amount,
        "transfer",
        "Suspicious transfer",
        { from: user1 }
      );

      // Reject and blacklist
      const result = await fraudDetectionSystem.rejectTransaction(
        1,
        true,
        "Fraudulent activity detected",
        { from: analyst }
      );

      truffleAssert.eventEmitted(result, 'UserBlacklisted', (ev) => {
        return ev.user === user1;
      });

      const userProfile = await fraudDetectionSystem.getUserProfile(user1);
      assert.equal(userProfile.isBlacklisted, true);

      const transaction = await fraudDetectionSystem.getTransaction(1);
      assert.equal(Number(transaction.status), 3); // Rejected status
    });

    it("should prevent blacklisted users from submitting transactions", async () => {
      // Blacklist user first
      const amount = web3.utils.toWei("1000", "ether");
      await fraudDetectionSystem.submitTransaction(
        amount,
        "transfer",
        "Test transaction",
        { from: user1 }
      );
      
      await fraudDetectionSystem.rejectTransaction(
        1,
        true,
        "Test blacklist",
        { from: analyst }
      );

      // Try to submit another transaction
      await truffleAssert.reverts(
        fraudDetectionSystem.submitTransaction(
          amount,
          "transfer",
          "Should fail",
          { from: user1 }
        ),
        "User is blacklisted"
      );
    });
  });

  describe("Intrusion Detection", () => {
    beforeEach(async () => {
      await fraudDetectionSystem.addAnalyst(analyst, { from: owner });
    });

    it("should trigger intrusion alerts", async () => {
      const result = await fraudDetectionSystem.triggerIntrusionAlert(
        user2,
        2, // High alert level
        "Pattern Analysis",
        "Suspicious login pattern detected",
        { from: analyst }
      );

      truffleAssert.eventEmitted(result, 'IntrusionDetected', (ev) => {
        return ev.suspiciousAddress === user2;
      });

      truffleAssert.eventEmitted(result, 'SecurityAlertTriggered');
    });

    it("should auto-blacklist users for critical intrusions", async () => {
      const result = await fraudDetectionSystem.triggerIntrusionAlert(
        user2,
        3, // Critical alert level
        "Malware Detection",
        "Critical security breach detected",
        { from: analyst }
      );

      truffleAssert.eventEmitted(result, 'UserBlacklisted', (ev) => {
        return ev.user === user2;
      });

      const userProfile = await fraudDetectionSystem.getUserProfile(user2);
      assert.equal(userProfile.isBlacklisted, true);
    });
  });

  describe("AI Model Management", () => {
    it("should allow owner to update AI model", async () => {
      const newModelHash = "QmNewModelHash456";
      const newAccuracy = 92;

      const result = await fraudDetectionSystem.updateAIModel(
        newModelHash,
        newAccuracy,
        { from: owner }
      );

      truffleAssert.eventEmitted(result, 'AIModelUpdated', (ev) => {
        return ev.modelHash === newModelHash && Number(ev.version) === 2;
      });

      const aiModel = await fraudDetectionSystem.getAIModelInfo();
      assert.equal(aiModel.modelHash, newModelHash);
      assert.equal(Number(aiModel.version), 2);
      assert.equal(Number(aiModel.accuracy), newAccuracy);
    });

    it("should reject invalid accuracy values", async () => {
      await truffleAssert.reverts(
        fraudDetectionSystem.updateAIModel(
          "QmInvalidModel",
          150, // Invalid accuracy > 100
          { from: owner }
        ),
        "Invalid accuracy range"
      );

      await truffleAssert.reverts(
        fraudDetectionSystem.updateAIModel(
          "QmInvalidModel",
          30, // Invalid accuracy < 50
          { from: owner }
        ),
        "Invalid accuracy range"
      );
    });

    it("should prevent non-owners from updating AI model", async () => {
      await truffleAssert.reverts(
        fraudDetectionSystem.updateAIModel(
          "QmUnauthorized",
          85,
          { from: user1 }
        ),
        "Ownable: caller is not the owner"
      );
    });
  });

  describe("Access Control", () => {
    it("should prevent non-analysts from approving transactions", async () => {
      await truffleAssert.reverts(
        fraudDetectionSystem.approveTransaction(1, { from: user1 }),
        "Not authorized analyst"
      );
    });

    it("should allow owner to remove analysts", async () => {
      await fraudDetectionSystem.addAnalyst(analyst, { from: owner });
      await fraudDetectionSystem.removeAnalyst(analyst, { from: owner });
      
      const isAnalyst = await fraudDetectionSystem.authorizedAnalysts(analyst);
      assert.equal(isAnalyst, false);
    });
  });
});