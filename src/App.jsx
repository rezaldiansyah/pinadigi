import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-primary min-h-screen text-white selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        {/* Placeholders for subsequent sections */}
        <Services />
        <About />
        <section id="portfolio" className="min-h-screen flex items-center justify-center bg-secondary/30 relative">
          <div className="absolute inset-0 z-0 opacity-20">
            {/* Optional background pattern for portfolio */}
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(#3b82f6 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          </div>
          <div className="z-10 text-center">
            <h2 className="text-3xl font-bold text-gray-500 mb-2">Selected Works</h2>
            <p className="text-gray-400">Case studies coming soon.</p>
          </div>
        </section>
        <Contact />
      </main>
      <footer className="py-8 text-center text-gray-400 border-t border-white/10">
        <p>© 2025 Pinara Digital. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
