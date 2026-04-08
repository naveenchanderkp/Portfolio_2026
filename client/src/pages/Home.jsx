import { Helmet } from 'react-helmet-async';
import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { Hero } from '../components/sections/Hero.jsx';
import { About } from '../components/sections/About.jsx';
import { Skills } from '../components/sections/Skills.jsx';
import { Projects } from '../components/sections/Projects.jsx';
import { Experience } from '../components/sections/Experience.jsx';
import { Contact } from '../components/sections/Contact.jsx';
import { Partners } from '../components/sections/Partners.jsx';
import { PROFILE } from '../data/profile.js';

export function Home() {
  return (
    <>
      <Helmet>
        <title>{PROFILE.name} | {PROFILE.role}</title>
        <meta
          name="description"
          content={`${PROFILE.name} — ${PROFILE.role} in ${PROFILE.location}. React, Node.js, MongoDB.`}
        />
        <meta property="og:title" content={`${PROFILE.name} | Portfolio`} />
        <meta property="og:description" content={PROFILE.tagline} />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="min-h-screen bg-white dark:bg-zinc-950">
        <Navbar />
        <main>
          <Hero />
          <Partners />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
