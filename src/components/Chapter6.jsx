import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../components/Chapter1.css";
import DraggableItem from "./DraggableItem";
import Hotspot from "./Hotspot";
import { isColliding } from "./utils";

export default function Chapter6({ next, done }) {
  const [pedestalSet, setPedestalSet] = useState(false);
  const [ownerInput, setOwnerInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [highlightCloak, setHighlightCloak] = useState(false);
  const [showDoorway, setShowDoorway] = useState(false);
  const [shakeItem, setShakeItem] = useState("");

  const cloakRef = useRef(null);
  const wandRef = useRef(null);
  const stoneRef = useRef(null);
  const pedestalRef = useRef(null);

  const handleWrongHallow = (hallowType) => {
    setShakeItem(hallowType);
    setFeedback("Not all Hallows grant protection.");
    setWrongAttempts(prev => {
      const newCount = prev + 1;
      if (newCount >= 3) {
        setHighlightCloak(true);
      }
      return newCount;
    });
    
    setTimeout(() => {
      setShakeItem("");
    }, 1500);
  };

  const handleOwnerSubmit = (e) => {
    e.preventDefault();
    const answer = ownerInput.trim().toLowerCase().replace(/\s+/g, "");
    
    if (answer === "harrypotter" || answer === "harry") {
      setFeedback("The pedestal glows... The true master of Death!");
      setShowDoorway(true);
      done();
      setTimeout(next, 2500);
    } else {
      setFeedback("Think of the boy who lived... who conquered Death without seeking it.");
    }
  };

  useEffect(() => {
    if (pedestalSet) return;

    const checkCloak = setInterval(() => {
      const cloakEl = cloakRef.current;
      const pedestalEl = pedestalRef.current;

      if (cloakEl && pedestalEl && isColliding(cloakEl, pedestalEl)) {
        setPedestalSet(true);
        setFeedback("Pedestal glows bright gold...");
        clearInterval(checkCloak);
      }
    }, 200);

    return () => clearInterval(checkCloak);
  }, [pedestalSet]);

  useEffect(() => {
    const id = setInterval(() => {
      if (pedestalSet || !pedestalRef.current) return;

      if (wandRef.current && isColliding(wandRef.current, pedestalRef.current)) {
        handleWrongHallow("wand");
      } else if (stoneRef.current && isColliding(stoneRef.current, pedestalRef.current)) {
        handleWrongHallow("stone");
      }
    }, 200);

    return () => clearInterval(id);
  }, [pedestalSet]);

  return (
    <div className="chapter chapter1-root">
      <motion.h2
        className="chapter-title"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        CHAPTER 6 — Astronomy Tower
      </motion.h2>

      <div className="parchment-box">
        <p className="narration" style={{ fontStyle: "italic", marginBottom: 15, fontSize: 14 }}>
          The Astronomy Tower under a silver moon. Three glowing artifact silhouettes lie on the stone floor. A pedestal with an ancient inscription plate waits at the back.
        </p>

        <strong>
          <blockquote className="riddle">
            “Woven from moonlit magic,<br/>
            I’ve guarded one family for ages.<br/>
            Neither Death nor Dark Lord can pierce my veil.<br/>
            Silent in battle, safe in sorrow—<br/>
            a father’s final gift, hiding you from all eyes.<br/>
            Who am I?"
          </blockquote>
        </strong>

        {!pedestalSet ? (
          <>
            <div style={{ position: "relative", height: 320, marginTop: 20, display: "flex", gap: 20 }}>
              {/* Pedestal Hotspot */}
              <div
                style={{
                  position: "absolute",
                  right: 60,
                  top: 50,
                  width: 140,
                  height: 140,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: pedestalSet ? "rgba(255, 215, 0, 0.2)" : "var(--muted)",
                  borderRadius: 8,
                  boxShadow: pedestalSet 
                    ? "0 0 30px rgba(255, 215, 0, 0.8)" 
                    : "0 4px 12px rgba(0,0,0,0.3)",
                  transition: "all 0.3s"
                }}
              >
                <Hotspot ref={pedestalRef} visible={false} style={{ position: "absolute", inset: 0 }} />
                <div style={{ 
                  fontSize: 10, 
                  color: pedestalSet ? "#d4af37" : "#4a2e18", 
                  fontWeight: 600, 
                  marginTop: 8,
                  textAlign: "center"
                }}>
                  {pedestalSet ? "ACTIVATED" : "Pedestal"}
                </div>
              </div>

              {/* Invisibility Cloak (correct) */}
              <DraggableItem ref={cloakRef} name="cloak">
                <motion.div 
                  style={{ 
                    textAlign: "center", 
                    userSelect: "none", 
                    background: "white", 
                    borderRadius: 10, 
                    padding: 10,
                    filter: highlightCloak ? "drop-shadow(0 0 15px rgba(212, 175, 55, 0.9))" : "none",
                    opacity: pedestalSet ? 0 : 1,
                    transition: "all 0.3s"
                  }}
                  animate={shakeItem === "cloak" ? { x: [-5, 5, -5, 5, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <img 
                    src="/invisibility-cloak.webp" 
                    alt="Invisibility Cloak" 
                    style={{ width: 100, height: 100, display: "block" }} 
                  />
                  <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Invisibility Cloak</div>
                </motion.div>
              </DraggableItem>

              {/* Elder Wand (decoy) */}
              <DraggableItem ref={wandRef} name="wand">
                <motion.div 
                  style={{ 
                    textAlign: "center", 
                    userSelect: "none", 
                    background: "white", 
                    borderRadius: 10, 
                    padding: 10
                  }}
                  animate={shakeItem === "wand" ? { x: [-5, 5, -5, 5, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <img 
                    src="/wlder-wand.webp" 
                    alt="Elder Wand" 
                    style={{ width: 100, height: 100, display: "block" }} 
                  />
                  <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Elder Wand</div>
                </motion.div>
              </DraggableItem>

              {/* Resurrection Stone (decoy) */}
              <DraggableItem ref={stoneRef} name="stone">
                <motion.div 
                  style={{ 
                    textAlign: "center", 
                    userSelect: "none", 
                    background: "white", 
                    borderRadius: 10, 
                    padding: 10
                  }}
                  animate={shakeItem === "stone" ? { x: [-5, 5, -5, 5, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  <img 
                    src="/stone.png" 
                    alt="Resurrection Stone" 
                    style={{ width: 100, height: 100, display: "block" }} 
                  />
                  <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Resurrection Stone</div>
                </motion.div>
              </DraggableItem>

              {/* Hint after multiple wrong attempts */}
              {wrongAttempts >= 2 && !pedestalSet && (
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
                    fontWeight: 600,
                    maxWidth: 200
                  }}
                >
                  {wrongAttempts >= 4 
                    ? "The cloak belonged to the youngest Peverell... Can you find it now?"
                    : "One Hallow hides, one commands, one returns. Choose the one that protects."}
                </motion.div>
              )}
            </div>

            {/* Feedback */}
            {feedback && !pedestalSet && (
              <motion.p 
                className="feedback"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ marginTop: 16 }}
              >
                {feedback}
              </motion.p>
            )}
          </>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            style={{ marginTop: 20, minHeight: 280 }}
          >
            <div>
              <p className="narration">
                The pedestal glows bright gold. An inscription appears:
              </p>
                <strong>
                    <blockquote className="riddle">
                        “Speak the name of the true owner who mastered Death without seeking power."
                    </blockquote>
                </strong>
            </div>

            <form onSubmit={handleOwnerSubmit} style={{ marginTop: 15 }}>
              <input
                type="text"
                value={ownerInput}
                onChange={(e) => setOwnerInput(e.target.value)}
                placeholder="Who is the true master?"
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
                autoFocus
              />
              <button type="submit" className="magic-btn">
                Speak Name
              </button>
            </form>

            {feedback && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="feedback"
                style={{ marginTop: 12 }}
              >
                {feedback}
              </motion.p>
            )}

            <AnimatePresence>
              {showDoorway && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  style={{
                    marginTop: 20,
                    textAlign: "center"
                  }}
                >
                  <motion.div
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ duration: 2 }}
                    style={{ fontSize: 48, filter: "drop-shadow(0 0 20px silver)" }}
                  >
                    🌟✨🚪
                  </motion.div>
                  <p style={{ fontSize: 14, color: "#d4af37", fontStyle: "italic", marginTop: 10 }}>
                    A silver doorway opens... The path to Chapter 7 is clear.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
