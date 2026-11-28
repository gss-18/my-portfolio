import Chat from "./Chat";
import { links } from "../data/site";

export default function Hero() {
  return (
    <header className="wrap hero" id="top">
      <div>
        <div className="badge"><i />Open to Applied AI &amp; Data Science roles</div>
        <h1>
          I build AI that <span className="hl">gets it right</span>, or tells you it can&apos;t.
        </h1>
        <p className="sub">
          Hi! I&apos;m Trivikram, a Data Scientist &amp; Applied AI Engineer at <b>Digital Starr Technologies</b>. I ship
          RAG, agents and data pipelines to production, and the evals that prove they work.
        </p>
        <div className="ctas">
          <a className="btn y" href="#work">See my projects →</a>
          <a className="btn" href={links.linkedin}>LinkedIn</a>
        </div>
        <a className="cert" href={links.cert}>
          🏅 Microsoft Certified: Azure AI Apps &amp; Agents Developer <em>AI-103</em>
        </a>
      </div>
      <Chat />
    </header>
  );
}
