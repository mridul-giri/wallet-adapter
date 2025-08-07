import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";
import {
  WalletDisconnectButton,
  WalletModalProvider,
  WalletMultiButton,
} from "@solana/wallet-adapter-react-ui";

// Default styles that can be overridden by your app
import "@solana/wallet-adapter-react-ui/styles.css";
import Airdrop from "./components/Airdrop";
import ShowBalance from "./components/ShowBalance";
import SignMsg from "./components/SignMsg";
import SendSolana from "./components/SendSolana";
import TokenBalance from "./components/TokenBalance";
import TransferTokens from "./components/TransferTokens";

function App() {
  return (
    <ConnectionProvider endpoint={"https://api.devnet.solana.com"}>
      <WalletProvider wallets={[]} autoConnect>
        <WalletModalProvider>
          <WalletMultiButton />
          <br />
          <br />
          <WalletDisconnectButton />
          <hr />
          <Airdrop />
          <hr />
          <br />
          <ShowBalance />
          <hr />
          <br />
          <SignMsg />
          <hr />
          <br />
          <SendSolana />
          <hr />
          <br />
          <TokenBalance />
          <hr />
          <br />
          <TransferTokens />
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}

export default App;
