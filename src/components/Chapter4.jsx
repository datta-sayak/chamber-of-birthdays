import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import DraggableItem from "./DraggableItem";
import Hotspot from "./Hotspot";
import { isColliding } from "./utils";
import "./Chapter1.css";

export default function Chapter4({ next, done }) {
  const slytherinRef = useRef(null);
  const gryffindorRef = useRef(null);
  const ravenclawRef = useRef(null);
  const hufflepuffRef = useRef(null);
  const doorHotRef = useRef(null);

  const [placedItem, setPlacedItem] = useState(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showUnscramble, setShowUnscramble] = useState(false);
  const [unscrambleInput, setUnscrambleInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [shakeItem, setShakeItem] = useState("");

  const handleWrongItem = (itemType) => {
    setShakeItem(itemType);
    setWrongAttempts(prevCount => {
      const newCount = prevCount + 1;
      if (newCount >= 2) {
        setShowHint(true);
      }
      return newCount;
    });
    
    setTimeout(() => {
      setShakeItem("");
    }, 1500);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (!placedItem && doorHotRef.current) {
        if (slytherinRef.current && isColliding(slytherinRef.current, doorHotRef.current)) {
          setPlacedItem("slytherin");
          setShowUnscramble(true);
          setFeedback("The serpent lock glows green...");
        }
        // Check wrong items
        else if (gryffindorRef.current && isColliding(gryffindorRef.current, doorHotRef.current)) {
          handleWrongItem("gryffindor");
          setFeedback("The door hisses angrily! Wrong house!");
        }
        else if (ravenclawRef.current && isColliding(ravenclawRef.current, doorHotRef.current)) {
          handleWrongItem("ravenclaw");
          setFeedback("The door hisses angrily! Wrong house!");
        }
        else if (hufflepuffRef.current && isColliding(hufflepuffRef.current, doorHotRef.current)) {
          handleWrongItem("hufflepuff");
          setFeedback("The door hisses angrily! Wrong house!");
        }
      }
    }, 200);

    return () => clearInterval(id);
  }, [placedItem]);

  function handleSubmit(e) {
    e.preventDefault();
    const input = unscrambleInput.trim().toLowerCase();

    if (input === "serpent") {
      setFeedback("Ssssss... The door hisses open! You may pass!");
      done && done();
      setTimeout(() => next && next(), 2500);
    } else {
      setFeedback("It slithers in silence and watches from stone.");
    }
  }

  return (
    <div className="chapter chapter1-root">
      <motion.h2
        className="chapter-title"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        CHAPTER 4 — Forbidden Corridor
      </motion.h2>

      <div className="parchment-box">
        <p className="narration" style={{ fontStyle: "italic", marginBottom: 15, fontSize: 14 }}>
          A stone doorway looms before you, its serpent-shaped lock glinting in the torchlight.
        </p>

        <strong>
            <blockquote className="riddle">
                “Silent in the shadows, cunning in the stone,<br/>
                I guard the secrets few have ever known.<br/>
                Which house claims the serpent as its own?”
            </blockquote>
        </strong>

        <div style={{ position: "relative", height: 320, marginTop: 15, display: "flex", gap: 20 }}>
          <div
            style={{
              position: "absolute",
              right: 60,
              top: 40,
              width: 160,
              height: 200,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              filter: placedItem === "slytherin" 
                ? "drop-shadow(0 0 15px rgba(50, 205, 50, 0.8))"
                : "none",
              transition: "all 0.5s"
            }}
          >
            <Hotspot ref={doorHotRef} visible={false} style={{ position: "absolute", inset: 0 }} />
            <img src="/serpant-door.webp" alt="Serpent Lock" style={{ width: 100, height: 100, objectFit: "contain", filter: "drop-shadow(0 4px 8px rgba(0, 0, 0, 0.8))" }} />
            <div style={{ 
              fontSize: 11, 
              color: placedItem === "slytherin" ? "#90ee90" : "#999", 
              fontWeight: 600, 
              marginTop: 8,
              textAlign: "center"
            }}>
              {placedItem === "slytherin" ? "ACTIVATED" : "Serpent Lock"}
            </div>
          </div>

          {/* Slytherin (correct) */}
          <DraggableItem
            ref={slytherinRef}
            name="slytherin"
          >
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 8,
                filter: showHint && !placedItem ? "drop-shadow(0 0 10px rgba(50, 205, 50, 0.9))" : "none",
                opacity: placedItem === "slytherin" ? 0 : 1,
                transition: "all 0.3s"
              }}
              animate={shakeItem === "slytherin" ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <img 
                src="/Filled-Slytherin.svg" 
                alt="slytherin" 
                style={{ width: 100, height: 100, display: "block" }} 
              />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Slytherin</div>
            </motion.div>
          </DraggableItem>

          {/* Gryffindor (decoy) */}
          <DraggableItem
            ref={gryffindorRef}
            name="gryffindor"
          >
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 8
              }}
              animate={shakeItem === "gryffindor" ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <img 
                src="/Filled-Gryffindor.svg" 
                alt="gryffindor" 
                style={{ width: 100, height: 100, display: "block" }}  
              />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Gryffindor</div>
            </motion.div>
          </DraggableItem>

          {/* Ravenclaw (decoy) */}
          <DraggableItem
            ref={ravenclawRef}
            name="ravenclaw"
          >
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 8
              }}
              animate={shakeItem === "ravenclaw" ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <img 
                src="/Filled-Ravenclaw.svg" 
                alt="ravenclaw" 
                style={{ width: 100, height: 100, display: "block" }}  
              />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Ravenclaw</div>
            </motion.div>
          </DraggableItem>

          {/* Hufflepuff (decoy) */}
          <DraggableItem
            ref={hufflepuffRef}
            name="hufflepuff"
          >
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 8
              }}
              animate={shakeItem === "hufflepuff" ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <img 
                src="/Filled-Hufflepuff.svg" 
                alt="hufflepuff" 
                style={{ width: 100, height: 100, display: "block" }} 
              />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Hufflepuff</div>
            </motion.div>
          </DraggableItem>

          {/* Hint after 2 wrong attempts */}
          {showHint && !placedItem && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              style={{
                position: "absolute",
                left: 20,
                top: 5,
                background: "#fffef5",
                padding: 8,
                borderRadius: 4,
                fontSize: 11,
                border: "2px solid var(--accent)",
                boxShadow: "0 0 15px rgba(255, 215, 0, 0.5)",
                color: "#4a2e18",
                fontWeight: 600
              }}
            >
              The silent one is sculpted. Pattern: S _ _ _ _ _ _
            </motion.div>
          )}
        </div>

        {/* Feedback */}
        {feedback && !showUnscramble && (
          <motion.p 
            className="feedback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ marginTop: 16 }}
          >
            {feedback}
          </motion.p>
        )}

        {/* Unscramble Puzzle */}
        {showUnscramble && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
           <strong>
                <blockquote className="riddle">
                    “Name the creature that represents the cunning house.”
                </blockquote>
                <blockquote>
                    S R P N E T E
                </blockquote>
            </strong> 

            <form onSubmit={handleSubmit} className="riddle-form">
              <input
                type="text"
                value={unscrambleInput}
                onChange={(e) => setUnscrambleInput(e.target.value)}
                placeholder="Unscramble the letters"
                style={{ flex: 1 }}
                autoFocus
              />
              <button type="submit" className="magic-btn">
                Speak
              </button>
            </form>
            {feedback && <p className="feedback" style={{ marginTop: 12 }}>{feedback}</p>}
          </motion.div>
        )}

      </div>
    </div>
  );
}