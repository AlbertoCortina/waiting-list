// SPDX-License-Identifier: MIT
pragma solidity 0.8.30;

import "./TokenEspera.sol";

contract TokenEsperaAdmin {
    TokenEspera public immutable token;
    address public admin;
    uint256 public constant TOKEN_PRICE = 0.01 ether;
    uint256 public constant ONE = 1e18;

    address[] private _queue;
    mapping(address => bool) public enrolled;
    mapping(address => uint256) private indexOf;

    event TokensPurchased(address indexed buyer, uint256 amount);
    event JoinedWaitlist(address indexed user, uint256 position);
    event AdminDequeued(address indexed user);
    event UserRenounced(address indexed user, uint256 refund);

    constructor(address tokenAddress) {
        token = TokenEspera(tokenAddress);
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    function buyToken() external payable {
        require(msg.value == TOKEN_PRICE, "Send exactly 0.01 tBNB");

        uint256 bonus = token.balanceOf(msg.sender);
        uint256 toMint = ONE + bonus;

        token.mint(msg.sender, toMint);

        emit TokensPurchased(msg.sender, toMint);
    }

    function joinWaitlist() external {
        require(!enrolled[msg.sender], "Already in waitlist");

        token.transferFrom(msg.sender, address(this), ONE);

        indexOf[msg.sender] = _queue.length;
        _queue.push(msg.sender);
        enrolled[msg.sender] = true;

        emit JoinedWaitlist(msg.sender, _queue.length);
    }

    function leaveWaitlist() external {
        require(enrolled[msg.sender], "Not enrolled");

        uint256 idx = indexOf[msg.sender];

        uint256 refund = ONE / 2;
        token.transfer(msg.sender, refund);

        _removeAtIndex(idx);

        emit UserRenounced(msg.sender, refund);
    }

    function myPosition() external view returns (bool, uint256) {
        if (!enrolled[msg.sender]) {
            return (false, 0);
        }

        return (true, indexOf[msg.sender] + 1);
    }

    function getWaitingList() external view returns (address[] memory) {
        return _queue;
    }

    function dequeueFirst() external onlyAdmin {
        require(_queue.length > 0, "Empty queue");

        address user = _queue[0];

        token.transfer(user, ONE);

        _removeAtIndex(0);

        emit AdminDequeued(user);
    }

    function _removeAtIndex(uint256 idx) internal {
        require(idx < _queue.length, "Index out of bounds");

        address userToRemove = _queue[idx];

        uint256 lastIndex = _queue.length - 1;
        if (idx != lastIndex) {
            address lastUser = _queue[lastIndex];
            _queue[idx] = lastUser;
            indexOf[lastUser] = idx;
        }

        _queue.pop();

        enrolled[userToRemove] = false;
        delete indexOf[userToRemove];
    }
}
