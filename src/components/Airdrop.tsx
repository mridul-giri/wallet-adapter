import { useConnection, useWallet } from "@solana/wallet-adapter-react";

export default function Airdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();

  const sendAirdropToUser = () => {
    connection.requestAirdrop(wallet.publicKey!, 1000000000);
    alert("airdrop sent");
  };

  return (
    <div>
      <br />
      <span>Public Key: </span>
      {wallet.publicKey?.toBase58()}
      <br />
      <br />
      Send Airdrop: <button onClick={sendAirdropToUser}>Send 1 Airdrop</button>
    </div>
  );
}
