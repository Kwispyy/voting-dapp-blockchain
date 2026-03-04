import { expect } from "chai";
import { ethers } from "hardhat";

describe("Voting", function () {
  it("Should increment votesFor", async function () {
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy();
    await voting.waitForDeployment();

    await voting.vote(true);

    const votesFor = await voting.votesFor();
    expect(votesFor).to.equal(1n); // используем BigInt
  });

  it("Should increment votesAgainst", async function () {
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy();
    await voting.waitForDeployment();

    await voting.vote(false);

    const votesAgainst = await voting.votesAgainst();
    expect(votesAgainst).to.equal(1n); // BigInt
  });

  it("Should prevent double voting", async function () {
    const Voting = await ethers.getContractFactory("Voting");
    const voting = await Voting.deploy();
    await voting.waitForDeployment();

    await voting.vote(true);

    let error: any = null;
    try {
      await voting.vote(true);
    } catch (e) {
      error = e;
    }

    //expect(error).to.not.be.null;
    expect(error.message).to.include("Already voted");
  });
});
