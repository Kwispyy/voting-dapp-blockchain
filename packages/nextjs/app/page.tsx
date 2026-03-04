"use client";

import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

export default function Home() {
  const { data: votesFor } = useScaffoldReadContract({
    contractName: "Voting",
    functionName: "votesFor",
  });

  const { data: votesAgainst } = useScaffoldReadContract({
    contractName: "Voting",
    functionName: "votesAgainst",
  });

  const { writeContractAsync } = useScaffoldWriteContract("Voting");

  return (
    <div style={{ padding: 40 }}>
      <h1>Voting DApp</h1>

      <p>Votes For: {votesFor?.toString()}</p>
      <p>Votes Against: {votesAgainst?.toString()}</p>

      <button
        onClick={() =>
          writeContractAsync({
            functionName: "vote",
            args: [true],
          })
        }
      >
        Vote For
      </button>

      <button
        onClick={() =>
          writeContractAsync({
            functionName: "vote",
            args: [false],
          })
        }
      >
        Vote Against
      </button>
    </div>
  );
}
