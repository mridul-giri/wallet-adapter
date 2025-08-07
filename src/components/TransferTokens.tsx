import {
  createAssociatedTokenAccountInstruction,
  createTransferInstruction,
  getAssociatedTokenAddress,
  TOKEN_PROGRAM_ID,
} from "@solana/spl-token";
import { Transaction, PublicKey } from "@solana/web3.js";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";

export default function TransferTokens() {
  const [to, setTo] = useState<string>("");

  const { connection } = useConnection();
  const { publicKey, sendTransaction } = useWallet();

  const onClick = async () => {
    if (!publicKey || !to) {
      alert("Please connect your wallet and enter a recipient address.");
      return;
    }

    const mintPubKey = new PublicKey(
      "9L9f5UM1c8FAjwqnxb66FzoT4KbtBoUdXGdXSUhApR9V"
    );
    const recipentPubKey = new PublicKey(to);
    const sourceAta = await getAssociatedTokenAddress(mintPubKey, publicKey);
    const destinationAta = await getAssociatedTokenAddress(
      mintPubKey,
      recipentPubKey
    );

    const destinationAtaInfo = await connection.getAccountInfo(destinationAta);
    const transaction = new Transaction();

    if (!destinationAtaInfo) {
      transaction.add(
        createAssociatedTokenAccountInstruction(
          publicKey,
          destinationAta,
          recipentPubKey,
          mintPubKey
        )
      );
    }
    transaction.add(
      createTransferInstruction(
        sourceAta,
        destinationAta,
        publicKey,
        1000000000,
        [],
        TOKEN_PROGRAM_ID
      )
    );
    const signature = await sendTransaction(transaction, connection);
    alert(`Token Sent: ${signature}`);
  };

  return (
    <div>
      TransferTokens:{" "}
      <input
        type="text"
        placeholder="To"
        value={to}
        onChange={(e: any) => setTo(e.target.value)}
      />
      <button onClick={onClick}>Send</button>
    </div>
  );
}
