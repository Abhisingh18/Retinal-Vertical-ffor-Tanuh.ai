import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Overview from './components/Overview';
import Goal from './components/Goal';
import Impact from './components/Impact';
import Team from './components/Team';
import { GetInvolved, Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-medical-50 font-sans text-gray-900">
      <Navbar />
      <Hero />
      <Overview />
      <Goal />
      <Impact />
      <Team />
      <GetInvolved />
      <Footer />
    </div>
  );
}

export default App;
