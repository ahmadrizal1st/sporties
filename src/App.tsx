import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Facilities from './components/Facilities';
import Training from './components/Training';
import Pricing from './components/Pricing';
import Team from './components/Team';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-gray-50 text-slate-900 font-sans antialiased p-[10px]">
      <Navbar />
      <Hero />
      <main>
        <Features />
        <Facilities />
        <Training />
        <Pricing />
        <Team />
      </main>
      <Footer />
    </div>
  );
}

export default App;
