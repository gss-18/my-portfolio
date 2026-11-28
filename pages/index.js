import Head from "next/head";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import { About, Contact, Footer, Journey, Marquee, Projects } from "../components/Sections";
import useReveal from "../lib/useReveal";

export default function Home() {
  useReveal();
  return (
    <>
      <Head>
        <title>Trivikram Sridevi · Data Scientist & Applied AI Engineer</title>
        <meta
          name="description"
          content="Data Scientist & Applied AI Engineer. RAG, agents, forecasting and the evals to prove they work."
        />
        <meta property="og:title" content="Trivikram Sridevi · Data Scientist & Applied AI Engineer" />
        <meta property="og:description" content="I build AI that gets it right, or tells you it can't." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Nav />
      <Hero />
      <Marquee />
      <Projects />
      <Journey />
      <About />
      <Contact />
      <Footer />
    </>
  );
}
