const { Web3 } = require('web3');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

class BlockchainService {
  constructor() {
    this.web3 = null;
    this.contract = null;
    this.contractAddress = process.env.CONTRACT_ADDRESS || null;
    this.privateKey = process.env.PRIVATE_KEY || null;
    this.rpcUrl = process.env.BLOCKCHAIN_RPC_URL || 'http://localhost:8545';
    this.init();
  }

  async init() {
    try {
      this.web3 = new Web3(this.rpcUrl);
      console.log('✅ Web3 connected to:', this.rpcUrl);

      // Check if blockchain is configured
      if (!this.contractAddress || !this.privateKey) {
        console.log('⚠️ Blockchain not fully configured. Set CONTRACT_ADDRESS and PRIVATE_KEY in .env');
        return;
      }

      // Load contract ABI (will be generated after deployment)
      // Try multiple possible locations
      const possiblePaths = [
        path.join(__dirname, '../contracts/MedicineLedger.json'),
        path.join(__dirname, '../../blockchain/artifacts/contracts/MedicineLedger.sol/MedicineLedger.json'),
        path.join(__dirname, '../../blockchain/artifacts/contracts/MedicineLedger.sol/MedicineLedger.json')
      ];

      let contractData = null;
      for (const abiPath of possiblePaths) {
        if (fs.existsSync(abiPath)) {
          contractData = JSON.parse(fs.readFileSync(abiPath, 'utf8'));
          break;
        }
      }

      if (contractData && contractData.abi) {
        this.contract = new this.web3.eth.Contract(contractData.abi, this.contractAddress);
        console.log('✅ Contract loaded:', this.contractAddress);
      } else {
        console.log('⚠️ Contract ABI not found. Deploy contract first or continue with DB-only mode.');
      }
    } catch (error) {
      console.error('❌ Blockchain initialization error:', error.message);
      console.log('⚠️ Continuing in DB-only mode. Blockchain features will be disabled.');
    }
  }

  async registerBatch(batchId, metadataJSON, manufacturerAddress) {
    if (!this.contract) {
      throw new Error('Contract not initialized. Deploy contract first or continue with DB-only mode.');
    }

    try {
      const account = this.web3.eth.accounts.privateKeyToAccount('0x' + this.privateKey);
      this.web3.eth.accounts.wallet.add(account);

      const tx = this.contract.methods.registerBatch(batchId, metadataJSON);
      const gas = await tx.estimateGas({ from: account.address });
      const gasPrice = await this.web3.eth.getGasPrice();

      const result = await tx.send({
        from: account.address,
        gas,
        gasPrice
      });

      return {
        success: true,
        txHash: result.transactionHash,
        blockNumber: result.blockNumber
      };
    } catch (error) {
      console.error('Register batch error:', error);
      throw error;
    }
  }

  async approveBatch(batchId, fdaAddress) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    try {
      const account = this.web3.eth.accounts.privateKeyToAccount('0x' + this.privateKey);
      this.web3.eth.accounts.wallet.add(account);

      const tx = this.contract.methods.approveBatch(batchId);
      const gas = await tx.estimateGas({ from: account.address });
      const gasPrice = await this.web3.eth.getGasPrice();

      const result = await tx.send({
        from: account.address,
        gas,
        gasPrice
      });

      return {
        success: true,
        txHash: result.transactionHash,
        blockNumber: result.blockNumber
      };
    } catch (error) {
      console.error('Approve batch error:', error);
      throw error;
    }
  }

  async transferBatch(batchId, fromAddress, toAddress) {
    if (!this.contract) {
      throw new Error('Contract not initialized');
    }

    try {
      const account = this.web3.eth.accounts.privateKeyToAccount('0x' + this.privateKey);
      this.web3.eth.accounts.wallet.add(account);

      const tx = this.contract.methods.transferBatch(batchId, toAddress);
      const gas = await tx.estimateGas({ from: account.address });
      const gasPrice = await this.web3.eth.getGasPrice();

      const result = await tx.send({
        from: account.address,
        gas,
        gasPrice
      });

      return {
        success: true,
        txHash: result.transactionHash,
        blockNumber: result.blockNumber
      };
    } catch (error) {
      console.error('Transfer batch error:', error);
      throw error;
    }
  }

  async getBatchHistory(batchId) {
    if (!this.contract) {
      return [];
    }

    try {
      const history = await this.contract.methods.getBatchHistory(batchId).call();
      return history;
    } catch (error) {
      console.error('Get batch history error:', error);
      return [];
    }
  }

  async getBatchInfo(batchId) {
    if (!this.contract) {
      return null;
    }

    try {
      const batch = await this.contract.methods.getBatchInfo(batchId).call();
      return batch;
    } catch (error) {
      console.error('Get batch info error:', error);
      return null;
    }
  }
}

module.exports = new BlockchainService();
