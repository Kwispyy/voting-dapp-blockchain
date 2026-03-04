// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {
    uint256 public votesFor;
    uint256 public votesAgainst;
    mapping(address => bool) public hasVoted;

    event Voted(address voter, bool support);

    function vote(bool support) external {
        require(!hasVoted[msg.sender], "Already voted");
        if (support) {
            votesFor++;
        } else {
            votesAgainst++;
        }
        hasVoted[msg.sender] = true;
        emit Voted(msg.sender, support);
    }
}