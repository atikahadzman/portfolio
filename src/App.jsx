import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './layout/Navbar';
import About from './About';
import Banner from './Banner';
import Experiences from './Experiences';
import Projects from './Projects';
import Footer from './Footer';
import Notes from "./pages/Notes";
import Wordpress from "./pages/Notes/Wordpress";

function Home() {
    return (
        <>
            <section id="home" className="mb-20">
                <Banner />
            </section>

            <section id="about" className="mb-20">
                <About />
            </section>

            <section id="experiences" className="mb-20">
                <Experiences />
            </section>

            <section id="projects" className="mb-20">
                <Projects />
            </section>
        </>
    );
}

function App() {
    // disable right click
    // useEffect(() => {
    //     const disable = (e) => e.preventDefault();
    //     document.addEventListener("contextmenu", disable);
    //     return () => document.removeEventListener("contextmenu", disable);
    // }, []);

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 pt-20">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/notes" element={<Notes />} />
                    <Route path="/wordpress" element={<Wordpress />}/>
                </Routes>
            </main>

            <footer className="mt-5 mb-10">
                <Footer />
            </footer>
        </div>
    );
}

export default App;
