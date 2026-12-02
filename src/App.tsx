import { About } from './components/About';
import { Downloads } from './components/Downloads';
import { Faq } from './components/Faq';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { InstallGuide } from './components/InstallGuide';

export function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <Downloads />
        <InstallGuide />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
