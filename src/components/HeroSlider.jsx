import { useState, useEffect, useCallback, useRef } from 'react';
import { useApi } from '../hooks/useApi.js';

export default function HeroSlider() {
  const { data: slides } = useApi('/api/hero-sliders');
  const [current, setCurrent] = useState(0);
  const [prevSlide, setPrevSlide] = useState(null);
  const [key, setKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const intervalRef = useRef(null);
  const items = slides || [];

  const next = useCallback(() => {
    if (items.length < 2) return;
    setPrevSlide(current);
    setCurrent((c) => (c + 1) % items.length);
    setKey((k) => k + 1);
  }, [current, items.length]);

  const goTo = (i) => {
    if (i === current || items.length < 2) return;
    setPrevSlide(current);
    setCurrent(i);
    setKey((k) => k + 1);
  };

  const resetInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (items.length < 2 || isHovered) return;
    intervalRef.current = setInterval(next, 7000);
  }, [next, items.length, isHovered]);

  useEffect(() => {
    resetInterval();
    return () => clearInterval(intervalRef.current);
  }, [resetInterval]);

  useEffect(() => {
    setCurrent(0);
    setPrevSlide(null);
    setKey(0);
  }, [slides]);

  if (!items.length) return null;

  const slide = items[current];

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Current slide with Ken Burns */}
      <div key={`curr-${key}`} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${slide.imageUrl})`,
            animation: 'kenBurns 22s ease-out forwards',
          }}
        />
      </div>

      {/* Previous slide fading out */}
      {prevSlide !== null && (
        <div className="absolute inset-0 z-[1] pointer-events-none" style={{ animation: 'heroFadeOut 1.4s ease-in-out forwards' }}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${items[prevSlide].imageUrl})`,
              transform: 'scale(1.12)',
            }}
          />
        </div>
      )}

      {/* Refined overlay — deeper at bottom for text readability */}
      <div className="absolute inset-0 z-[2]" style={{
        background: `
          linear-gradient(180deg,
            rgba(21,29,78,0.5) 0%,
            rgba(21,29,78,0.2) 25%,
            rgba(21,29,78,0.08) 50%,
            rgba(21,29,78,0.4) 80%,
            rgba(21,29,78,0.85) 100%
          )
        `,
      }} />

      {/* Radial vignette */}
      <div className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 55%, rgba(21,29,78,0.35) 100%)',
        }}
      />

      {/* Dots */}
      {items.length > 1 && (
        <div className="absolute bottom-32 md:bottom-36 inset-x-0 flex justify-center gap-2 z-10">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-500 ${
                i === current
                  ? 'w-8 h-2 bg-gold-500 shadow-lg shadow-gold-500/40'
                  : 'w-2 h-2 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
