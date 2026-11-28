import { facts, journey, links, marquee, projects, skills } from "../data/site";

const v = (name) => `var(${name})`;

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marq" aria-hidden="true">
      <div>
        {items.map((s, i) => (
          <span key={i}>{s}&nbsp;&nbsp;&nbsp;✦</span>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="work">
      <div className="wrap">
        <div className="eyebrow reveal">Selected projects</div>
        <h2 className="reveal">Things I&apos;ve built 🛠️</h2>
        <p className="lead reveal">
          Each one starts with a real question and ends with a number I can defend. All open source, all run on free local models.
        </p>
        <div className="cards">
          {projects.map((p) => (
            <a key={p.name} className="card reveal" href={p.href}>
              <div className="img">
                <img src={p.img} alt={p.alt} style={p.contain ? { objectFit: "contain", padding: 12 } : undefined} />
              </div>
              <div className="b">
                <span className="nm">{p.name}</span>
                <h3>{p.title}</h3>
                <p dangerouslySetInnerHTML={{ __html: p.body }} />
                <div className="st">
                  {p.tags.map(([t, c]) => (
                    <span key={t} style={{ background: v(c) }}>{t}</span>
                  ))}
                </div>
                <div className="go">{p.cta}</div>
              </div>
            </a>
          ))}
        </div>
        <div className="morebar reveal">
          <a className="btn g" href={links.repos}>See all my projects on GitHub →</a>
        </div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="eyebrow reveal">Experience</div>
        <h2 className="reveal">My journey so far 🗺️</h2>
        <p className="lead reveal">From labeling images for an object detector in 2021 to leading production AI search today.</p>
        <div className="tl">
          {journey.map((t) => (
            <div key={t.role + t.when} className={`ti reveal${t.edu ? " edu" : ""}`}>
              <span className="pin" style={{ background: v(t.color) }} aria-hidden="true">{t.emoji}</span>
              <div className="tc">
                <span className="when" style={{ background: v(t.color) }}>{t.when}</span>
                {t.now && <span className="now"><i />now</span>}
                <h3>{t.role}</h3>
                <div className="co">{t.org}</div>
                {t.points.length > 0 && (
                  <ul>
                    {t.points.map((pt) => (
                      <li key={pt} dangerouslySetInnerHTML={{ __html: pt }} />
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="eyebrow reveal">About</div>
        <h2 className="reveal">A bit about me ☕</h2>
        <div className="about">
          <div className="note reveal">
            <p>I like turning messy, real-world data into AI people can actually rely on.</p>
            <p>
              At work that means AI search for a state government portal: Azure OpenAI, Azure AI Search, and guardrails that
              return nothing rather than a confident wrong answer.
            </p>
            <p>On weekends I pick one honest question and chase it with data, like whether NYC congestion pricing really worked.</p>
          </div>
          <div className="facts">
            {facts.map(([e, t, s]) => (
              <div key={t} className="fact reveal">
                <div className="e" aria-hidden="true">{e}</div>
                <b>{t}</b>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="skills">
          {skills.map(([title, c, items]) => (
            <div key={title} className="sk reveal">
              <h3 style={{ background: v(c) }}>{title}</h3>
              <div>{items.map((s) => <span key={s}>{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const floats = [
    ["✨", { left: "4%", top: 14 }, "0s"],
    ["🤖", { right: "4%", top: 14 }, "1s"],
    ["📈", { left: "5%", bottom: 14 }, "2s"],
    ["💬", { right: "5%", bottom: 14 }, ".5s"],
  ];
  return (
    <section id="contact" style={{ paddingTop: 40 }}>
      <div className="wrap">
        <div className="contact reveal">
          {floats.map(([e, pos, delay]) => (
            <span key={e} className="float" style={{ ...pos, animationDelay: delay }} aria-hidden="true">{e}</span>
          ))}
          <h2>Let&apos;s build something useful.</h2>
          <p>Hiring for applied AI or data science? Or just want to talk RAG and evals? My inbox is open.</p>
          <div className="ctas" style={{ justifyContent: "center" }}>
            <a className="btn y" href={links.email}>Email me ✉️</a>
            <a className="btn" href={links.linkedin}>LinkedIn</a>
            <a className="btn" href={links.github}>GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span>© {new Date().getFullYear()} Trivikram Gummaraj Shivakumar Sridevi</span>
        <span>Made with Next.js, coffee, and a lot of evals ☕</span>
      </div>
    </footer>
  );
}
