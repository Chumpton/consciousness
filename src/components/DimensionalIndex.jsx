import React from 'react';
import { chapters } from '../data/chapters';
import './DimensionalIndex.css';

const DimensionalIndex = ({ activeIndex, scrollProgress, onClick }) => {
    return (
        <div className="dim-index-container">
            {/* Background Line */}
            <div className="dim-line" />

            {/* Filling Progress Line */}
            <div
                className="dim-line-fill"
                style={{ height: `${scrollProgress * 100}%` }}
            />

            {chapters.map((chapter, index) => {
                const isActive = activeIndex === index;
                return (
                    <div
                        key={chapter.id}
                        className={`dim-notch-container ${isActive ? 'active' : ''}`}
                        onClick={() => onClick(index)}
                    >
                        <div className={`dim-label mono ${isActive ? 'active' : ''}`}>
                            {chapter.notchId}
                        </div>
                        <div className={`dim-notch ${isActive ? 'active' : ''}`} />
                    </div>
                );
            })}
        </div>
    );
};

export default DimensionalIndex;
