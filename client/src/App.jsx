import Header from "./components/layout/Header";
import Hero from "./components/layout/Hero";
import About from "./components/layout/About";
import Projects from "./components/layout/Projects";
import Skills from "./components/layout/Skills";
import Contact from "./components/layout/Contact";

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <footer className="border-t border-white/5 py-6 text-center text-gray-500 text-sm">
        Praful Balerao.
      </footer>
    </div>
  );
}

export default App;
