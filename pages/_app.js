import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500"], variable: "--font-mono" });

export default function App({ Component, pageProps }) {
  return (
    <div className={`root ${sans.variable} ${mono.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
