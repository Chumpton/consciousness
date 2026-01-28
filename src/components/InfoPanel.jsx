import React from 'react';
import './InfoPanel.css';

const CONTENT = {
    resources: {
        title: "RESOURCES (THE PROOF)",
        items: [
            {
                title: "Hawkins Scale of Consciousness",
                desc: "Interactive map of log-calibrated human consciousness fields (0-1000).",
                link: "#"
            },
            {
                title: "8-Circuit Model of Consciousness",
                desc: "Timothy Leary & Robert Anton Wilson's framework for neuro-evolution.",
                link: "#"
            },
            {
                title: "Patanjali's Yoga Sutras",
                desc: "The classical technical manual for stabilizing higher states of awareness.",
                link: "#"
            },
            {
                title: "Physics of Higher Dimensions",
                desc: "Contemporary papers on string theory and holographic universe principles.",
                link: "#"
            }
        ]
    },
    exercises: {
        title: "EXERCISES (THE SHIFT)",
        items: [
            {
                title: "Peripheral Expansion",
                desc: "Shift into Circuit 5 (Somatic Intelligence) by softening visual focus to 180 degrees.",
                action: "START TIMER (5m)"
            },
            {
                title: "The Observer Shift",
                desc: "A rapid 60-second mental pivot to identify the 'Watcher' behind the thought.",
                action: "GUIDED AUDIO"
            },
            {
                title: "Heart Coherence",
                desc: "5.5s inhale / 5.5s exhale pattern to synchronize cardiac rhythm with the toroidal field.",
                action: "BREATHE"
            }
        ]
    }
};

const InfoPanel = ({ type, onClose }) => {
    if (!type || !CONTENT[type]) return null;

    const { title, items } = CONTENT[type];

    return (
        <div className="info-overlay">
            <div className="info-content glass-panel">
                <button className="close-btn" onClick={onClose}>×</button>
                <h2 className="info-title mono">{title}</h2>
                <div className="info-list">
                    {items.map((item, idx) => (
                        <div key={idx} className="info-item">
                            <h3 className="item-title">{item.title}</h3>
                            <p className="item-desc mono">{item.desc}</p>
                            {item.link && <a href={item.link} className="item-action">ACCESS SOURCE &rarr;</a>}
                            {item.action && <button className="item-action-btn">{item.action}</button>}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default InfoPanel;
