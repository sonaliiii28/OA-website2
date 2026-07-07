import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TrustStrip from './components/TrustStrip/TrustStrip';
import WhoWeAre from './components/WhoWeAre/WhoWeAre';
import Services from './components/Services/Services';
import PlatformRoles from './components/PlatformRoles/PlatformRoles';
import HowItWorks from './components/HowItWorks/HowItWorks';
import SafetyTrust from './components/SafetyTrust/SafetyTrust';
import Partnerships from './components/Partnerships/Partnerships';
import About from './components/About/About';
import ContactForm from './components/ContactForm/ContactForm';
import FinalCTA from './components/FinalCTA/FinalCTA';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <WhoWeAre />
        <Services />
        <PlatformRoles />
        <HowItWorks />
        <SafetyTrust />
        <Partnerships />
        <About />
        <ContactForm />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
