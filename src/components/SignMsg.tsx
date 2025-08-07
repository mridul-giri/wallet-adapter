import { useState } from "react";
import { ed25519 } from "@noble/curves/ed25519";
import { useWallet } from "@solana/wallet-adapter-react";
import bs58 from "bs58";

export default function SignMsg() {
  const [message, setMessage] = useState<string>();
  const { publicKey, signMessage } = useWallet();

  async function onClick() {
    if (!publicKey) throw new Error("Wallet not connected!");
    if (!signMessage)
      throw new Error("Wallet does not support message signing!");

    const encodeMsg = new TextEncoder().encode(message);
    const signature = await signMessage(encodeMsg);

    if (!ed25519.verify(signature, encodeMsg, publicKey.toBytes()))
      throw new Error("Message signature invalid!");
    alert(`Message signature: ${bs58.encode(signature)}`);
  }
  return (
    <div>
      Sign Message: {" "}
      <input
        type="text"
        placeholder="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button onClick={onClick}>Sing Message</button>
    </div>
  );
}
