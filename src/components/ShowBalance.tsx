import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

export default function ShowBalance() {
  const [balance, setBalance] = useState<number>();

  const wallet = useWallet();
  const { connection } = useConnection();

  const getBalance = async () => {
    if (wallet.publicKey) {
      const walletBalance = await connection.getBalance(wallet.publicKey);
      setBalance(walletBalance / LAMPORTS_PER_SOL);
    }
  };

  getBalance();
  return <div>SOL Balance: {balance}</div>;
}
