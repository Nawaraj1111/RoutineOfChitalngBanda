import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Routine from './components/Routine';
import Hotels from './components/Hotels';
import News from './components/News';
import Attractions from './components/Attractions';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';

function App() {
  const [modalKey, setModalKey] = useState(null);

  useEffect(() => {
    if (modalKey) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [modalKey]);

  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Routine />
      <Hotels />
      <News onOpenModal={setModalKey} />
      <Attractions onOpenModal={setModalKey} />
      <Contact />
      <Footer />
      <Modal modalKey={modalKey} onClose={() => setModalKey(null)} />
    </>
  );
}

export default App;
