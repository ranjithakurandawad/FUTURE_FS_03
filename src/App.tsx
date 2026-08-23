import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { DoctorSection } from './components/DoctorSection';
import { ServicesSection } from './components/ServicesSection';
import { HoursSection } from './components/HoursSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

export function App() {
  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <DoctorSection />
        <ServicesSection />
        <HoursSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}

export default App;
