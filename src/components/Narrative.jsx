import React, { useRef, useEffect, useState } from 'react';
import { chapters } from '../data/chapters';
import DimensionalIndex from './DimensionalIndex';
import './Narrative.css';

const Narrative = ({ scrollProgress, setScrollProgress }) => {
    // We need to determine the active chapter based on scrollProgress (0 to 1)
    // Now we have 18 chapters (0-17)
    const activeIndex = Math.min(Math.floor(scrollProgress * 18), 17);
    const activeChapter = chapters[activeIndex] || chapters[0]; // fallback

    // Dummy scroll container to simulate height
    // Scene.jsx expects 0-1.
    // We'll use a tall div and window scroll or a container scroll.
    // Actually, keeping the original scroll logic in App.jsx (App handles layout).

    // Transition logic: key change on ID triggers animation

    return (
        <>
            {/* Fixed Right Panel Content */}
            <div className="narrative-display">
                <div key={activeChapter.id} className="active-chapter animate-fade-in">
                    <div className="chapter-header">
                        <h2 className="chapter-id mono">{activeChapter.title}</h2>
                        <h4 className="chapter-sub mono">// {activeChapter.subtitle}</h4>
                    </div>

                    <div className="separator" />

                    <div className="blueprint-box">
                        <span className="label mono">BLUEPRINT_</span>
                        <p className="blueprint-text">{activeChapter.blueprint}</p>
                    </div>

                    <div className="tech-desc">
                        <span className="label mono">DESCRIPTION_</span>
                        <p className="desc-text has-cursor">{activeChapter.description}</p>

                        <div style={{ height: '0.8rem' }} />

                        <span className="label mono">NUMEROLOGY_</span>
                        <p className="desc-text" style={{ color: '#aaa' }}>{activeChapter.numerology}</p>
                    </div>

                    <div className="visual-state">
                        <span className="label mono">SYSTEM_LOGIC_</span>
                        <p className="visual-text mono">{activeChapter.systemLogic}</p>

                        <div style={{ height: '0.8rem' }} />

                        <span className="label mono">EXERCISE_</span>
                        <p className="visual-text mono" style={{ color: '#fff' }}>{activeChapter.exercise}</p>
                    </div>
                </div>
            </div>

            {/* Index Rail on far right */}
            <DimensionalIndex
                activeIndex={activeIndex}
                scrollProgress={scrollProgress}
                onClick={(idx) => {
                    const el = document.getElementById('scroll-container');
                    if (el) {
                        // Calculate target scroll position
                        // Journey starts at 15% (0.15) and ends at 100% (1.0)
                        // Range is 0.85
                        const introOffset = 0.15;
                        const journeyRange = 0.85;

                        // Target within journey (0.0 to 1.0)
                        // We have 18 items.
                        const targetJourneyProgress = (idx / 18) + 0.02;

                        // Map back to global scroll progress
                        const targetScrollProgress = introOffset + (targetJourneyProgress * journeyRange);

                        const maxScroll = el.scrollHeight - el.clientHeight;

                        el.scrollTo({
                            top: targetScrollProgress * maxScroll,
                            behavior: 'smooth'
                        });
                    }
                }}
            />
        </>
    );
};

export default Narrative;
