import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import IntroSplash from './components/IntroSplash';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Explore from './pages/Explore';
import Community from './pages/Community';
import { I18nProvider } from './i18n';

/**
 * App
 * Sets up the site's pages: a landing Home page, About, Contact, the full 3D
 * Explore page, and the Community space. HashRouter is used instead of
 * BrowserRouter so the app also works correctly when opened directly from a
 * static file server (no server-side routing config needed).
 *
 * I18nProvider wraps everything: the language chosen on the community's
 * sign-in page applies to the whole site, and sets `dir="rtl"` for Arabic.
 */
export default function App() {
  return (
    <I18nProvider>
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
              <Route path="/community" element={<Community />} />
            </Routes>
          </div>
        </div>
      </HashRouter>
    </I18nProvider>
  );
}
