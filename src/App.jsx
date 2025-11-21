import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MainMenu from "./components/MainMenu";
import Chapters from "./components/Chapters";

export default function App() {
  const [started, setStarted] = useState(() => {
    return localStorage.getItem("gameStarted") === "true";
  });
  
  const startGame = () => {
    setStarted(true);
    localStorage.setItem("gameStarted", "true");
  };

  const backToMenu = () => {
    setStarted(false);
    localStorage.setItem("gameStarted", "false");
  };

  return (
    <div className="app-root">
      <div className="sky" aria-hidden="true">
              {[...Array(500)].map((_, i) => (
                <div
                  key={i}
                  className="star"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                    width: `${Math.random() * 3 + 1}px`,
                    height: `${Math.random() * 3 + 1}px`,
                    animationDelay: `${Math.random() * 3}s`
                  }}
                ></div>
              ))}
            </div>
      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <MainMenu startGame={startGame} />
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Chapters backToMenu={backToMenu} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}