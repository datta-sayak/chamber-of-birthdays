import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, color } from "framer-motion";
import "../components/Chapter1.css";
import DraggableItem from "./DraggableItem";
import Hotspot from "./Hotspot";
import { isColliding } from "./utils";

export default function Chapter5({ next, done }) {
  const [cabinetUnlocked, setCabinetUnlocked] = useState(false);
  const [riddleInput, setRiddleInput] = useState("");
  const [riddleHint, setRiddleHint] = useState("");
  const [showToken, setShowToken] = useState(false);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [highlightGolden, setHighlightGolden] = useState(false);

  const goldenKeyRef = useRef(null);
  const rustyKeyRef = useRef(null);
  const beansRef = useRef(null);
  const trinketRef = useRef(null);
  const cabinetRef = useRef(null);

  const handleWrongItem = () => {
    setWrongAttempts(prev => {
      const newCount = prev + 1;
      if (newCount >= 2) {
        setHighlightGolden(true);
        setTimeout(() => setHighlightGolden(false), 2000);
      }
      return newCount;
    });
  };

  const handleRiddleSubmit = (e) => {
    e.preventDefault();
    const answer = riddleInput.trim().toLowerCase();
    
    if (answer === "phoenix") {
      setShowToken(true);
      setTimeout(() => {
        done();
        setTimeout(next, 100);
      }, 1500);
    } else {
      setRiddleHint("A bird of fire.");
      setTimeout(() => setRiddleHint(""), 3000);
    }
  };

  useEffect(() => {
    if (cabinetUnlocked) return; // Already unlocked, no need to check

    const checkGoldenKey = setInterval(() => {
      const goldenEl = goldenKeyRef.current;
      const cabinetEl = cabinetRef.current;

      if (goldenEl && cabinetEl && isColliding(goldenEl, cabinetEl)) {
        setCabinetUnlocked(true);
        clearInterval(checkGoldenKey);
      }
    }, 200);

    return () => clearInterval(checkGoldenKey);
  }, [cabinetUnlocked]);

  return (
    <div className="chapter chapter1-root">
      <motion.h2
        className="chapter-title"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        CHAPTER 5 — Room of Requirement
      </motion.h2>

      <div className="parchment-box">
        <p className="narration" style={{ fontStyle: "italic", marginBottom: 15, fontSize: 14 }}>
          A cluttered room with cabinet center stage and multiple objects arrayed.
        </p>

        <strong>
          <blockquote className="riddle">
            “To find what you need, observe what you do not."
          </blockquote>
        </strong>

        {!cabinetUnlocked ? (
          <>
            <div style={{ position: "relative", height: 280, marginTop: 20 }}>
              {/* Cabinet Hotspot */}
              <Hotspot
                ref={cabinetRef}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "40%",
                  transform: "translate(-50%, -50%)",
                  width: 120,
                  height: 140,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center"
                }}
              >
                <img src="/cabinet.png" alt="Cabinet" style={{ width: 150, objectFit: "contain" }} />
                <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600, textAlign: "center" }}>Cabinet</div>
              </Hotspot>

              {/* Draggable Items */}
              <DraggableItem
                ref={goldenKeyRef}
                style={{
                  position: "absolute",
                  left: 30,
                  top: 40,
                  cursor: "grab",
                  filter: highlightGolden ? "drop-shadow(0 0 12px gold)" : "none",
                  transition: "filter 0.3s"
                }}
                onDrop={() => {
                  const goldenEl = goldenKeyRef.current;
                  const cabinetEl = cabinetRef.current;
                  if (goldenEl && cabinetEl && isColliding(goldenEl, cabinetEl)) {
                    setCabinetUnlocked(true);
                  }
                }}
              >
                <img src="/golden-key.webp" alt="Golden Key" style={{ width: 100, objectFit: "contain" }} />
                <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600, textAlign: "center" }}>Golden Key</div>
              </DraggableItem>

              <DraggableItem
                ref={rustyKeyRef}
                style={{
                  position: "absolute",
                  left: 120,
                  top: 80,
                  cursor: "grab"
                }}
                onDrop={() => {
                  const rustyEl = rustyKeyRef.current;
                  const cabinetEl = cabinetRef.current;
                  if (rustyEl && cabinetEl && isColliding(rustyEl, cabinetEl)) {
                    handleWrongItem();
                  }
                }}
              >
                <img src="/rusty-key.webp" alt="Rusty Key" style={{ width: 100, objectFit: "contain" }} />
                <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600, textAlign: "center" }}>Wing Key</div>
              </DraggableItem>

              <DraggableItem
                ref={beansRef}
                style={{
                  position: "absolute",
                  right: 120,
                  top: 60,
                  cursor: "grab"
                }}
                onDrop={() => {
                  const beansEl = beansRef.current;
                  const cabinetEl = cabinetRef.current;
                  if (beansEl && cabinetEl && isColliding(beansEl, cabinetEl)) {
                    handleWrongItem();
                  }
                }}
              >
                <img src="/bean.webp" alt="Beans" style={{ width: 100, objectFit: "contain" }} />
                <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600, textAlign: "center" }}>Box of Bean</div>
              </DraggableItem>

              <DraggableItem
                ref={trinketRef}
                style={{
                  position: "absolute",
                  right: 30,
                  top: 120,
                  cursor: "grab"
                }}
                onDrop={() => {
                  const trinketEl = trinketRef.current;
                  const cabinetEl = cabinetRef.current;
                  if (trinketEl && cabinetEl && isColliding(trinketEl, cabinetEl)) {
                    handleWrongItem();
                  }
                }}
              >
                <img src="/trinket.webp" alt="Trinket" style={{ width: 100, objectFit: "contain" }} />
                <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600, textAlign: "center" }}>Trinket</div>
              </DraggableItem>
            </div>

            {wrongAttempts >= 1 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ fontSize: 12, color: "#8b7355", textAlign: "center", marginTop: 10 }}
              >
                {wrongAttempts === 1 ? "Not the right key..." : "Look for what shines brightest."}
              </motion.p>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ marginTop: 20 }}
          >
            <div>
              <p className="narration" style={{ fontStyle: "italic", marginBottom: 15, fontSize: 14 }}>
                The cabinet creaks open, revealing an inscription inside:
              </p>
              <strong>
              <blockquote className="riddle">
                “Three siblings share the same core. All wands made by Ollivander. One is loyalty, one destruction, one rebirth. Name the creature they come from."
              </blockquote>
              </strong>
            </div>

            <form onSubmit={handleRiddleSubmit} style={{ marginTop: 15 }}>
              <input
                type="text"
                value={riddleInput}
                onChange={(e) => setRiddleInput(e.target.value)}
                placeholder="Your answer..."
                className="magic-input"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  fontSize: 14,
                  border: "2px solid #8b7355",
                  borderRadius: 6,
                  background: "#fef9f0",
                  marginBottom: 12
                }}
              />
              {riddleHint && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ fontSize: 12, color: "#d4af37", marginBottom: 10, fontStyle: "italic" }}
                >
                  Hint: {riddleHint}
                </motion.p>
              )}
              <button type="submit" className="magic-btn">
                Submit Answer
              </button>
            </form>

          </motion.div>
        )}
      </div>
    </div>
  );
}
