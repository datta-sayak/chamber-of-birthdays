import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DraggableItem from "./DraggableItem";
import Hotspot from "./Hotspot";
import { isColliding } from "./utils";
import "./Chapter1.css";

export default function Chapter3({ next, done }) {
  const beginnersRef = useRef(null);
  const historyRef = useRef(null);
  const monsterRef = useRef(null);
  const diaryRef = useRef(null);
  const lecternHotRef = useRef(null);

  const [droppedBook, setDroppedBook] = useState(null);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [spellInput, setSpellInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [shakeBook, setShakeBook] = useState("");
  const [showKey, setShowKey] = useState(false);

  const handleWrongBook = (bookType) => {
    setShakeBook(bookType);
    setWrongAttempts(prevCount => {
      const newCount = prevCount + 1;
      if (newCount >= 2) {
        setShowHint(true);
      }
      return newCount;
    });
    
    setTimeout(() => {
      setShakeBook("");
    }, 1500);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (!droppedBook && lecternHotRef.current) {
        // Check Beginner's Book (correct)
        if (beginnersRef.current && isColliding(beginnersRef.current, lecternHotRef.current)) {
          setDroppedBook("beginners");
          setShowInput(true);
          setFeedback("The book opens to reveal a floating page...");
        }
        // Check wrong books
        else if (historyRef.current && isColliding(historyRef.current, lecternHotRef.current)) {
          handleWrongBook("history");
          setFeedback("Shhhh! The librarian glares. Wrong book!");
        }
        else if (monsterRef.current && isColliding(monsterRef.current, lecternHotRef.current)) {
          handleWrongBook("monster");
          setFeedback("SNAP! The book tries to bite! Wrong choice!");
        }
        else if (diaryRef.current && isColliding(diaryRef.current, lecternHotRef.current)) {
          handleWrongBook("diary");
          setFeedback("The diary whispers darkly... Wrong book!");
        }
      }
    }, 200);

    return () => clearInterval(id);
  }, [droppedBook]);

  function handleSubmit(e) {
    e.preventDefault();
    const input = spellInput.trim().toLowerCase();

    if (input === "leviosa" || input === "wingardium leviosa") {
      setFeedback("Perfect! The charm is revealed — objects shall rise!");
      setShowKey(true);
      done && done();
      setTimeout(() => next && next(), 2500);
    } else {
      setFeedback("Not quite. Think about the charm that makes things levitate...");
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
        CHAPTER 3 — Hogwarts Library
      </motion.h2>

      <div className="parchment-box">
        <p className="narration" style={{ fontStyle: "italic", marginBottom: 15, fontSize: 14 }}>
          The ancient library breathes with whispered knowledge. Dust motes dance in shafts of amber light.
        </p>

        <strong>
            <blockquote className="riddle">
            “Beware monsters that bite, diaries that whisper, and histories that bore.<br />
            The book you seek teaches the first charm ever taught at Hogwarts."
            </blockquote>
        </strong>

        <div style={{ position: "relative", height: 320, marginTop: 15, display: "flex", gap: 20 }}>
          {/* Lectern (drop target) */}
          <div
            style={{
              position: "absolute",
              right: 60,
              top: 80,
              width: 120,
              height: 120,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s"
            }}
          >
            <Hotspot ref={lecternHotRef} visible={false} style={{ position: "absolute", inset: 0, borderRadius: "50%" }} />
            <img src="/lecturn.webp" alt="Lectern" style={{ width: 80, height: 80, objectFit: "contain", filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.6))" }} />
          </div>

          {/* Beginner's Book of Spells (correct) */}
          <DraggableItem ref={beginnersRef} defaultPosition={{ x: 50, y: 50 }} name="beginners">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none",
                filter: showHint && !droppedBook ? "drop-shadow(0 0 10px rgba(100, 149, 237, 0.9))" : "none",
                opacity: droppedBook === "beginners" ? 0 : 1,
                cursor: "grab",
                transition: "all 0.3s"
              }}
              animate={shakeBook === "beginners" ? { x: [-3, 3, -3, 3, 0] } : {}}
              transition={{ duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <img src="/spell-book.webp" alt="Beginner's Spells" style={{ width: 100, objectFit: "contain" }} />
            <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>
                    Book of Spells
                </div>
            </motion.div>
          </DraggableItem>
          
          {/* Hogwarts History (decoy) */}
          <DraggableItem ref={historyRef} defaultPosition={{ x: 170, y: 50 }} name="history">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none",
                cursor: "grab",
                transition: "all 0.3s"
              }}
              animate={shakeBook === "history" ? { x: [-3, 3, -3, 3, 0], opacity: [1, 0.3, 1] } : {}}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <img src="/hogwarts-history.webp" alt="Hogwarts History" style={{ width: 100, objectFit: "contain" }} />
            <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>
                    Hogwarts History
                </div>
            </motion.div>
          </DraggableItem>

          {/* Monster Book (decoy) */}
          <DraggableItem ref={monsterRef} defaultPosition={{ x: 290, y: 50 }} name="monster">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none",
                cursor: "grab",
                transition: "all 0.3s"
              }}
              animate={shakeBook === "monster" ? { 
                x: [-4, 4, -4, 4, 0], 
                rotate: [-5, 5, -5, 5, 0],
                opacity: [1, 0.3, 1] 
              } : {}}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <img src="/monster-book.webp" alt="Monster Book" style={{ width: 100, objectFit: "contain" }} />
            <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>
                    Monster Book
                </div>
            </motion.div>
          </DraggableItem>

          {/* Dark Diary (decoy) */}
          <DraggableItem ref={diaryRef} defaultPosition={{ x: 410, y: 50 }} name="diary">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none",
                cursor: "grab",
                transition: "all 0.3s"
              }}
              animate={shakeBook === "diary" ? { 
                x: [-3, 3, -3, 3, 0], 
                opacity: [1, 0.2, 1],
                scale: [1, 0.95, 1]
              } : {}}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <img src="/dark-diary.webp" alt="Dark Diary" style={{ width: 100, objectFit: "contain" }} />
            <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>
                    Dark Diary
                </div>
            </motion.div>
          </DraggableItem>

          {/* Hint after 2 wrong attempts */}
          {showHint && !droppedBook && (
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
              Try the beginner's volume.
            </motion.div>
          )}

          {/* Brass Key (collectible) */}
          <AnimatePresence>
            {showKey && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.8, type: "spring" }}
                style={{
                  position: "absolute",
                  right: 50,
                  top: 30,
                  fontSize: 60,
                  filter: "drop-shadow(0 0 15px rgba(255, 215, 0, 0.8))",
                  zIndex: 200
                }}
              >
                🔑
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Feedback */}
        {feedback && !showInput && (
          <motion.p 
            className="feedback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ marginTop: 16 }}
          >
            {feedback}
          </motion.p>
        )}

        {/* Spell Input */}
        {showInput && (
          <motion.div 
            style={{ marginTop: 20 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <strong>
                <blockquote className="riddle" style={{ marginBottom: 12, fontSize: 15, color: "#4a2e18", fontWeight: 600 }}>
                    Speak the charm that makes objects levitate
                </blockquote>
            </strong>
            <form onSubmit={handleSubmit} className="riddle-form">
              <input
                type="text"
                value={spellInput}
                onChange={(e) => setSpellInput(e.target.value)}
                placeholder="Enter the spell..."
                style={{ flex: 1 }}
                autoFocus
              />
              <button type="submit" className="magic-btn">
                Cast
              </button>
            </form>
            {feedback && <p className="feedback" style={{ marginTop: 12 }}>{feedback}</p>}
          </motion.div>
        )}

      </div>
    </div>
  );
}