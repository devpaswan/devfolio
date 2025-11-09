import React from 'react';
// Removed: import PixelBlast from './components/ui/PixelBlast'; 
import Header from './components/Header';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './App.css'; 

const App = () => {
    return (
        <div className="portfolio-app">
            
            <Header /> 
            <main>
                <Hero />
                <Skills />
                <Projects />
                <Experience />
                <Contact />
            </main>
        </div>
    );
};

export default App;