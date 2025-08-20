const FraudDetectionSystem = artifacts.require("FraudDetectionSystem");

module.exports = function (deployer, network, accounts) {
  deployer.deploy(FraudDetectionSystem).then(() => {
    console.log("FraudDetectionSystem deployed at:", FraudDetectionSystem.address);
    console.log("Owner account:", accounts[0]);
  });
};