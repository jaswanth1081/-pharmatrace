// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract MedicineLedger {
    struct Batch {
        string batchId;
        address manufacturer;
        address currentOwner;
        string metadata;
        bool isApproved;
        address approvedBy;
        uint256 createdAt;
        uint256 lastUpdated;
    }

    struct Transfer {
        string batchId;
        address from;
        address to;
        uint256 timestamp;
        bytes32 txHash;
    }

    mapping(string => Batch) public batches;
    mapping(string => Transfer[]) public batchHistory;
    mapping(address => bool) public authorizedFDA;

    address public owner;
    uint256 public batchCount;

    event BatchRegistered(
        string indexed batchId,
        address indexed manufacturer,
        string metadata,
        uint256 timestamp
    );

    event BatchApproved(
        string indexed batchId,
        address indexed fdaAddress,
        uint256 timestamp
    );

    event BatchTransferred(
        string indexed batchId,
        address indexed from,
        address indexed to,
        uint256 timestamp
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    modifier onlyFDA() {
        require(authorizedFDA[msg.sender], "Only authorized FDA can call this");
        _;
    }

    constructor() {
        owner = msg.sender;
        authorizedFDA[msg.sender] = true; // Owner is FDA by default
    }

    function registerBatch(
        string memory batchId,
        string memory metadataJSON
    ) public returns (bool) {
        require(bytes(batchId).length > 0, "Batch ID cannot be empty");
        require(bytes(batches[batchId].batchId).length == 0, "Batch already exists");

        batches[batchId] = Batch({
            batchId: batchId,
            manufacturer: msg.sender,
            currentOwner: msg.sender,
            metadata: metadataJSON,
            isApproved: false,
            approvedBy: address(0),
            createdAt: block.timestamp,
            lastUpdated: block.timestamp
        });

        batchCount++;
        emit BatchRegistered(batchId, msg.sender, metadataJSON, block.timestamp);
        return true;
    }

    function approveBatch(string memory batchId) public onlyFDA returns (bool) {
        require(bytes(batches[batchId].batchId).length > 0, "Batch does not exist");
        require(!batches[batchId].isApproved, "Batch already approved");

        batches[batchId].isApproved = true;
        batches[batchId].approvedBy = msg.sender;
        batches[batchId].lastUpdated = block.timestamp;

        emit BatchApproved(batchId, msg.sender, block.timestamp);
        return true;
    }

    function transferBatch(
        string memory batchId,
        address to
    ) public returns (bool) {
        require(bytes(batches[batchId].batchId).length > 0, "Batch does not exist");
        require(batches[batchId].currentOwner == msg.sender, "Not the current owner");
        require(batches[batchId].isApproved, "Batch must be FDA approved");
        require(to != address(0), "Invalid recipient address");

        address from = batches[batchId].currentOwner;
        batches[batchId].currentOwner = to;
        batches[batchId].lastUpdated = block.timestamp;

        batchHistory[batchId].push(Transfer({
            batchId: batchId,
            from: from,
            to: to,
            timestamp: block.timestamp,
            txHash: blockhash(block.number - 1)
        }));

        emit BatchTransferred(batchId, from, to, block.timestamp);
        return true;
    }

    function getBatchHistory(
        string memory batchId
    ) public view returns (Transfer[] memory) {
        return batchHistory[batchId];
    }

    function getBatchInfo(
        string memory batchId
    ) public view returns (Batch memory) {
        return batches[batchId];
    }

    function addFDA(address fdaAddress) public onlyOwner {
        authorizedFDA[fdaAddress] = true;
    }

    function removeFDA(address fdaAddress) public onlyOwner {
        authorizedFDA[fdaAddress] = false;
    }
}

