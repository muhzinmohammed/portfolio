import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CustomCursor } from './components/ui/CustomCursor';
import { NavBar } from './components/ui/NavBar';
import { Footer } from './components/ui/Footer';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { PageWrapper } from './components/layout/PageWrapper';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Experience } from './components/sections/Experience';
import { Education } from './components/sections/Education';
import { Skills } from './components/sections/Skills';
import { Leadership } from './components/sections/Leadership';
import { Contact } from './components/sections/Contact';
import './App.css';

function Home() {
  return (
    <PageWrapper>
      <Hero />
      <Projects />
      <Experience />
      <Education />
      <Skills />
      <Leadership />
      <Contact />
    </PageWrapper>
  );
}

function App() {
  return (
    <CustomCursor>
      <Router>
        <div className="app">
          <ScrollProgress />
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </CustomCursor>
  );
}

export default App;

