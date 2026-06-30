import { Navbar } from './layouts/Navbar';
import { Hero } from './pages/landing/Hero';
import { About } from './pages/landing/About';
import { Features } from './pages/landing/Features';
import { FAQ } from './pages/landing/FAQ';
import { RegistrationForm } from './pages/landing/RegistrationForm';
import { Footer } from './layouts/Footer';
import { LanguageProvider } from './hooks/useLanguage';

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-bg-dark text-white font-sans selection:bg-primary/30 selection:text-white antialiased">
        {/* Navigation */}
        <Navbar />

        {/* Hero Section */}
        <Hero />

        {/* About / Concept Section */}
        <About />

        {/* Features Section */}
        <Features />

        {/* FAQ Section */}
        <FAQ />

        {/* Beta Registration Form */}
        <RegistrationForm />

        {/* Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;

