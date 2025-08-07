import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState } from "react";

export default function TokenBalance() {
  const [amount, setAmount] = useState();

  const wallet = useWallet();
  const { connection } = useConnection();

  const getTokenBalance = async () => {
    const response = await connection.getParsedTokenAccountsByOwner(
      wallet.publicKey!,
      {
        programId: TOKEN_PROGRAM_ID,
      }
    );
    response.value.forEach((accountInfo) => {
      setAmount(
        accountInfo.account.data["parsed"]["info"]["tokenAmount"]["uiAmount"]
      );
    });
  };

  getTokenBalance();

  return <div>TokenBalance: {amount}</div>;
}
