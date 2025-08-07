import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import {
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
} from "@solana/web3.js";
import { useState } from "react";

export default function SendSolana() {
  const [to, setTo] = useState();
  const [amount, setAmout] = useState();

  const wallet = useWallet();
  const { connection } = useConnection();

  async function sendSolana() {
    const transaction = new Transaction();
    transaction.add(
      SystemProgram.transfer({
        fromPubkey: wallet.publicKey!,
        toPubkey: new PublicKey(to!),
        lamports: amount! * LAMPORTS_PER_SOL,
      })
    );

    await wallet.sendTransaction(transaction, connection);
    alert("Sent " + amount + " SOL to " + to);
  }
  return (
    <div>
      Send Solana: {" "}
      <input
        type="text"
        placeholder="To"
        value={to}
        onChange={(e: any) => setTo(e.target.value)}
      />
      <input
        type="text"
        placeholder="Amount"
        value={amount}
        onChange={(e: any) => setAmout(e.target.value)}
      />
      <button onClick={sendSolana}>Send</button>
    </div>
  );
}
