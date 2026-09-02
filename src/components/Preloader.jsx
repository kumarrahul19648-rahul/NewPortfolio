import React, { useState, useEffect } from 'react';

export default function Preloader({ onLoaded, soundEnabled }) {
  const [count, setCount] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setCount(100);
        setTimeout(() => {
          setIsLoaded(true);
          if (onLoaded) onLoaded();
          setTimeout(() => {
            setIsHidden(true);
          }, 900);
        }, 300);
      } else {
        setCount(current);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [onLoaded]);

  if (isHidden) return null;

  return (
    <div className={`preloader ${isLoaded ? 'loaded' : ''}`} aria-hidden="true">
      <div className="preloader-curtain curtain-left"></div>
      <div className="preloader-curtain curtain-right"></div>
      <div className="preloader-content">
        <span className="preloader-logo">RAHUL KUMAR // DEVELOPER</span>
        <div className="preloader-counter">{count < 10 ? `0${count}` : count}%</div>
        <div className="preloader-bar-wrap">
          <div className="preloader-bar" style={{ width: `${count}%` }}></div>
        </div>
      </div>
    </div>
  );
}
