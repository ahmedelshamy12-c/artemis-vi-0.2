import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import IntroSplash from './components/IntroSplash';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Explore from './pages/Explore';

/**
 * App
 * Sets up the site's pages: a landing Home page, About, Contact, and the
 * full 3D Explore page. HashRouter is used instead of BrowserRouter so the
 * app also works correctly when opened directly from a static file server
 * (no server-side routing config needed) — handy for simple deployment.
 */
export default function App() {
  return (
    <HashRouter>
      <IntroSplash />
      <div className="relative w-screen h-screen overflow-hidden bg-space-black flex flex-col">
        <Navbar />
        <div className="flex-1 min-h-0">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/explore" element={<Explore />} />
          </Routes>
        </div>
      </div>
    </HashRouter>
  );
}
