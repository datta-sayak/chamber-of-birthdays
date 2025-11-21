import React, { useMemo, useEffect } from "react";
import { NAME } from "../name";
import "./BirthdayPage.css";

export default function BirthdayPage() {
  const stars = useMemo(() => {
    return [...Array(500)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      width: `${Math.random() * 3 + 1}px`,
      height: `${Math.random() * 3 + 1}px`,
      animationDelay: `${Math.random() * 3}s`
    }));
  }, []);

  useEffect(() => {
    const handleBeforeUnload = () => {
      localStorage.setItem("done", JSON.stringify([]));
      localStorage.setItem("gameStarted", "false");
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);


  return (
    <div className="birthday-finale-root">

      <audio autoPlay loop volume="0.3">
        <source src='/birthday-music.m4a' type="audio/mp4" />
      </audio>

      {[...Array(10)].map((_, i) => (
        <img key={i} src='/candle.webp' className={`finale-candle finale-candle-${i}`} alt="Floating candle" />
      ))}

      <div className="finale-container" style={{ position: "relative" }}>
        <img src="/paper.webp" alt="Parchment" className="finale-paper-bg" />

        <div className="finale-content">
          <p className="finale-text">
          </p>
          
          <div className="finale-title">
            Happy Birthday, {NAME}
          </div>

          <p className="finale-blessing">
            Many many happy returns of the day !! <br/>
            Always stay happy & healthy<br/>
            and may god always bless you with courage, guide your steps<br/>
            May wisdom light your path, may magic follow wherever you wander.
          </p>

        </div>
        {/* Bottom inscription that moves with the parchment */}
        <div
          style={{
            position: "absolute",
            left: "80%",
            bottom: "0%",
            transform: "translateX(-50%)",
            color: "#3a2817",
            fontWeight: 700,
            fontSize: 18,
            zIndex: 2,
            whiteSpace: "nowrap"
          }}
        >
          Warm wishes from Sayak
        </div>
      </div>

      <div className="sky finale-sky" aria-hidden="true">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.width,
              height: star.height,
              animationDelay: star.animationDelay
            }}
          ></div>
        ))}
      </div>
    </div>
  );
}
