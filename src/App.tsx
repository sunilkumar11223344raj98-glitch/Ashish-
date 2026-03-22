/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Testimonials from './components/Testimonials';
import VideoSection from './components/VideoSection';
import WhatsAppFAB from './components/WhatsAppFAB';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative min-h-screen font-sans text-white selection:bg-brand-orange/30">
      {/* Animated Background */}
      <div className="animated-bg"></div>
      
      {/* Content */}
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Testimonials />
        <VideoSection />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
