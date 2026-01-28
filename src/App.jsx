import React, { useState, useRef, useEffect } from 'react';
import Scene from './components/Scene';
import Narrative from './components/Narrative';
import Navbar from './components/Navbar';
import InfoPanel from './components/InfoPanel';
import './App.css';

function App() {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeTab, setActiveTab] = useState(null);
    const scrollContainerRef = useRef(null);

    const handleScroll = () => {
        if (!scrollContainerRef.current) return;
        const { scrollTop, scrollHeight, clientHeight } = scrollContainerRef.current;
        const maxScroll = scrollHeight - clientHeight;
        const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
        setScrollProgress(progress);
    };

    // Intro Logic
    const INTRO_THRESHOLD = 0.15;
    const showIntro = scrollProgress < INTRO_THRESHOLD;

    // Main UI (Navbar, Right Panel) fades in after intro
    const showMainUI = scrollProgress >= 0.1;

    // Remap progress for the main journey (0.15 -> 1.0 becomes 0.0 -> 1.0)
    const journeyProgress = Math.max(0, (scrollProgress - INTRO_THRESHOLD) / (1 - INTRO_THRESHOLD));

    // Intro Text Opacity: START at 1, fade out by 0.12
    const introOpacity = Math.max(0, 1 - (scrollProgress / 0.12));

    // Canvas (The Dot) Opacity: HIDDEN at start, fades in between 0.10 and 0.15
    const canvasOpacity = Math.min(Math.max((scrollProgress - 0.10) / 0.05, 0), 1);

    return (
        <div className="app-container">
            {/* Intro Text Overlay */}
            <div
                className="intro-overlay"
                style={{
                    opacity: introOpacity,
                    pointerEvents: 'none',
                    display: scrollProgress > 0.15 ? 'none' : 'flex'
                }}
            >
                <h1 className="intro-title glow-text">THIS IS CONSCIOUSNESS</h1>
                <img src="/intro_diagram.png" alt="Dimensional Progression" className="intro-diagram" />
            </div>

            {/* Scroll/Start Indicator */}
            <div
                className="scroll-indicator"
                style={{
                    opacity: introOpacity, // Sync with intro text
                    pointerEvents: 'none'
                }}
            >
                <div className="scroll-mouse">
                    <div className="scroll-wheel" />
                </div>
                <span className="scroll-text mono">INITIALIZE</span>
            </div>

            <header className="fixed-header" style={{ opacity: showMainUI ? 1 : 0, transition: 'opacity 1s ease' }}>
                <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
            </header>

            {activeTab && (
                <InfoPanel type={activeTab} onClose={() => setActiveTab(null)} />
            )}

            <main className="main-layout">

                {/* Left Side: 3D Scene */}
                <section
                    className="canvas-section"
                    style={{ opacity: canvasOpacity }}
                >
                    {/* We pass journeyProgress so the scene starts at 0D only after intro */}
                    <Scene scrollProgress={journeyProgress} />
                </section>

                {/* Right Side: Narrative Display (Fixed) */}
                <section
                    className="narrative-section"
                    style={{ opacity: showMainUI ? 1 : 0, transition: 'opacity 1s ease' }}
                >
                    <Narrative scrollProgress={journeyProgress} />
                </section>

                {/* Invisible Scroll Driver */}
                <div
                    id="scroll-container"
                    ref={scrollContainerRef}
                    className="scroll-driver"
                    onScroll={handleScroll}
                >
                    {/* Increased height to accommodate intro space */}
                    <div style={{ height: '1200vh' }}></div>
                </div>

            </main>
        </div>
    );
}

export default App;
