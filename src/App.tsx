import React, { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import PetFriendly from './components/PetFriendly';
import LiveGrand from './components/LiveGrand';
import Amenities from './components/Amenities';
import FloorViewer from './components/FloorViewer';
import Modal from './components/Modal';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleApplyToday = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div id="app">
      <Header scrollY={scrollY} onApplyToday={handleApplyToday} />
      <Hero scrollY={scrollY} />
      <PetFriendly />
      <LiveGrand scrollY={scrollY} />
      <Amenities />
      <FloorViewer />
      <Modal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}

export default App
