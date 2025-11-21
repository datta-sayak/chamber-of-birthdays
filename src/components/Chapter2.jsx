import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import DraggableItem from "./DraggableItem";
import Hotspot from "./Hotspot";
import { isColliding } from "./utils";
import "./Chapter1.css";

export default function Chapter2({ next, done }) {
  const unicornRef = useRef(null);
  const phoenixRef = useRef(null);
  const flobberwormRef = useRef(null);
  const mandrakeRef = useRef(null);
  const powderRef = useRef(null);
  const cauldronHotRef = useRef(null);

  const [droppedItems, setDroppedItems] = useState([]);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [showInputs, setShowInputs] = useState(false);
  const [unicornDrops, setUnicornDrops] = useState("");
  const [phoenixSparks, setPhoenixSparks] = useState("");
  const [feedback, setFeedback] = useState("");
  const [shakeItem, setShakeItem] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showGreenSmoke, setShowGreenSmoke] = useState(false);

  const handleWrongItem = (itemType) => {
    setShakeItem(itemType);
    setShowGreenSmoke(true);
    setWrongAttempts(prevCount => {
      const newCount = prevCount + 1;
      if (newCount >= 2) {
        setShowHint(true);
      }
      return newCount;
    });
    
    setTimeout(() => {
      setShakeItem("");
      setShowGreenSmoke(false);
    }, 1500);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (droppedItems.length < 2 && cauldronHotRef.current) {
        // Check Unicorn Tears (correct)
        if (unicornRef.current && isColliding(unicornRef.current, cauldronHotRef.current) && !droppedItems.includes("unicorn")) {
          setDroppedItems(prev => [...prev, "unicorn"]);
          setFeedback("Unicorn tears shimmer in the cauldron...");
        }
        // Check Phoenix Feather (correct)
        else if (phoenixRef.current && isColliding(phoenixRef.current, cauldronHotRef.current) && !droppedItems.includes("phoenix")) {
          setDroppedItems(prev => [...prev, "phoenix"]);
          setFeedback("Phoenix essence ignites with golden flame...");
        }
        // Check wrong items
        else if (flobberwormRef.current && isColliding(flobberwormRef.current, cauldronHotRef.current)) {
          handleWrongItem("flobberworm");
          setFeedback("The cauldron fizzes with green smoke!");
        }
        else if (mandrakeRef.current && isColliding(mandrakeRef.current, cauldronHotRef.current)) {
          handleWrongItem("mandrake");
          setFeedback("The cauldron fizzes with green smoke!");
        }
        else if (powderRef.current && isColliding(powderRef.current, cauldronHotRef.current)) {
          handleWrongItem("powder");
          setFeedback("The cauldron fizzes with green smoke!");
        }
      }
    }, 200);

    return () => clearInterval(id);
  }, [droppedItems]);

  useEffect(() => {
    if (droppedItems.length === 2 && droppedItems.includes("unicorn") && droppedItems.includes("phoenix")) {
      setShowInputs(true);
      setFeedback("Both ingredients are in. Now, determine the correct proportions...");
    }
  }, [droppedItems]);

  function handleSubmit(e) {
    e.preventDefault();
    const unicorn = parseInt(unicornDrops);
    const phoenix = parseInt(phoenixSparks);

    if (isNaN(unicorn) || isNaN(phoenix)) {
      setFeedback("Enter valid numbers for both ingredients.");
      return;
    }

    if (unicorn > phoenix) {
      setFeedback("Perfect! The potion glows golden — the healing overpowers the flame!");
      done && done();
      setTimeout(() => next && next(), 2000);
    } else {
      setFeedback("The cauldron sputters. Snape: 'Try different proportions. Healing must dominate.'");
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
        CHAPTER 2 — Potions Dungeon
      </motion.h2>

      <div className="parchment-box">
        <p className="narration" style={{ fontStyle: "italic", marginBottom: 15, fontSize: 14 }}>
          Snape's potions table. Multiple bottles gleam in the dim dungeon light.
        </p>

        <strong>
            <blockquote className="riddle">
                “Phoenix essence must never outmeasure the tears of a unicorn.<br />
                One burns, one heals — the healing must dominate."
            </blockquote>
        </strong>

        <div style={{ position: "relative", height: 320, marginTop: 15, display: "flex", gap: 20 }}>
          {/* Cauldron Hotspot */}
          <div
            style={{
              position: "absolute",
              right: 40,
              top: 50,
              width: 140,
              height: 140,
              borderRadius: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--muted)",
              boxShadow: droppedItems.length === 2 ? "0 0 30px rgba(255, 215, 0, 0.8)" : "0 4px 12px rgba(0,0,0,0.3)",
              transition: "box-shadow 0.3s"
            }}
          >
            <Hotspot ref={cauldronHotRef} visible={false} style={{ position: "absolute", inset: 0, borderRadius: "50%" }} />
            <img src="/cauldron.webp" alt="cauldron-pot" style={{ height: 100 }} />
            <div style={{ position: "absolute", bottom: 10, textAlign: "center", fontSize: 9, color: "#4a2e18", fontWeight: 600 }}>
              {droppedItems.length}/2
            </div>
          </div>

          {/* Unicorn Tears (correct) */}
          <DraggableItem ref={unicornRef} name="unicorn">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 10,
                boxShadow: showHint ? "0 0 20px rgba(65, 105, 225, 0.8)" : "none",
                transition: "box-shadow 0.3s",
                opacity: droppedItems.includes("unicorn") ? 0 : 1
              }}
              animate={shakeItem === "unicorn" ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <img src="/Unicorn-tears.png" alt="Unicorn Tears" style={{ width: 100, height: 100, display: "block" }} />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Unicorn Tears</div>
            </motion.div>
          </DraggableItem>
          
          {/* Phoenix Feather (correct) */}
          <DraggableItem ref={phoenixRef} name="phoenix">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 10,
                boxShadow: showHint ? "0 0 20px rgba(255, 69, 0, 0.8)" : "none",
                transition: "box-shadow 0.3s",
                opacity: droppedItems.includes("phoenix") ? 0 : 1
              }}
              animate={shakeItem === "phoenix" ? { x: [-5, 5, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <img src="/Phoenix-feather.webp" alt="Phoenix Feather" style={{ width: 100, height: 100, display: "block" }} />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Phoenix Feather</div>
            </motion.div>
          </DraggableItem>

          {/* Flobberworm Mucus (decoy) */}
          <DraggableItem ref={flobberwormRef} name="flobberworm">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 10,
                opacity: shakeItem === "flobberworm" ? 0.3 : 1,
                transition: "opacity 0.5s"
              }}
              animate={shakeItem === "flobberworm" ? { x: [-5, 5, -5, 5, 0], opacity: [1, 0.3, 0] } : {}}
              transition={{ duration: 0.6 }}
            >
              <img src="/Knotgrass.webp" alt="Knotgrass" style={{ width: 100, height: 100, display: "block" }} />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Knotgrass</div>
            </motion.div>
          </DraggableItem>

          {/* Mandrake Root (decoy) */}
          <DraggableItem ref={mandrakeRef} name="mandrake">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 10,
                opacity: shakeItem === "mandrake" ? 0.3 : 1,
                transition: "opacity 0.5s"
              }}
              animate={shakeItem === "mandrake" ? { x: [-5, 5, -5, 5, 0], opacity: [1, 0.3, 0] } : {}}
              transition={{ duration: 0.6 }}
            >
              <img src="/Mandrake-root.webp" alt="Mandrake Root" style={{ width: 100, height: 100, display: "block" }} />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Mandrake Root</div>
            </motion.div>
          </DraggableItem>

          {/* Fairy Wings (decoy) */}
          <DraggableItem ref={powderRef} name="powder">
            <motion.div 
              style={{ 
                textAlign: "center", 
                userSelect: "none", 
                background: "white", 
                borderRadius: 10, 
                padding: 10,
                opacity: shakeItem === "powder" ? 0.3 : 1,
                transition: "opacity 0.5s"
              }}
              animate={shakeItem === "powder" ? { x: [-5, 5, -5, 5, 0], opacity: [1, 0.3, 0] } : {}}
              transition={{ duration: 0.6 }}
            >
              <img src="/Fairy.webp" alt="Fairy Wings" style={{ width: 100, height: 100, display: "block" }} />
              <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>Fairy Wings</div>
            </motion.div>
          </DraggableItem>

          {/* Green smoke effect - full screen overlay */}
          {showGreenSmoke && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 0.7, 0.5, 0]
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                pointerEvents: "none",
                background: "radial-gradient(circle at 50% 40%, rgba(50, 205, 50, 0.4), rgba(144, 238, 144, 0.2), transparent)",
                filter: "blur(20px)",
                zIndex: 1000
              }}
            />
          )}
          
          {/* Smoke particles */}
          {showGreenSmoke && (
            <>
              {[
                { left: "35%", x: [-30, -80], y: [0, -250], delay: 0, size: 70 },
                { left: "45%", x: [20, 100], y: [0, -300], delay: 0.1, size: 90 },
                { left: "55%", x: [-10, -120], y: [0, -200], delay: 0.05, size: 80 },
                { left: "65%", x: [40, 150], y: [0, -280], delay: 0.15, size: 75 },
                { left: "40%", x: [0, -50], y: [0, -350], delay: 0.08, size: 85 },
                { left: "50%", x: [-20, 80], y: [0, -220], delay: 0.12, size: 95 },
                { left: "60%", x: [30, -100], y: [0, -310], delay: 0.06, size: 65 },
                { left: "48%", x: [10, 120], y: [0, -270], delay: 0.18, size: 100 }
              ].map((particle, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.3, x: particle.x[0], y: particle.y[0] }}
                  animate={{ 
                    opacity: [0, 0.8, 0.6, 0], 
                    scale: [0.3, 1.2, 2, 3],
                    x: particle.x,
                    y: particle.y
                  }}
                  transition={{ 
                    duration: 1.8, 
                    ease: "easeOut",
                    delay: particle.delay 
                  }}
                  style={{
                    position: "fixed",
                    left: particle.left,
                    top: "50%",
                    fontSize: particle.size,
                    pointerEvents: "none",
                    filter: "blur(12px)",
                    color: "#32cd32",
                    textShadow: "0 0 30px #32cd32, 0 0 60px #90ee90",
                    zIndex: 1001
                  }}
                >
                  
                </motion.div>
              ))}
            </>
          )}
        </div>

        {/* Feedback */}
        {feedback && !showInputs && (
          <motion.p 
            className="feedback" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ marginTop: 16 }}
          >
            {feedback}
          </motion.p>
        )}

        {showInputs && (
          <motion.div 
            style={{ marginTop: 20 }}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p style={{ marginBottom: 12, fontSize: 15, color: "#4a2e18", fontWeight: 600 }}>
              Set the proportions:
            </p>
            <form onSubmit={handleSubmit} className="riddle-form">
              <input
                type="number"
                value={unicornDrops}
                onChange={(e) => setUnicornDrops(e.target.value)}
                placeholder="Unicorn Drops"
                style={{ flex: 1 }}
              />
              <input
                type="number"
                value={phoenixSparks}
                onChange={(e) => setPhoenixSparks(e.target.value)}
                placeholder="Phoenix Sparks"
                style={{ flex: 1 }}
              />
              <button type="submit" className="magic-btn">
                Mix
              </button>
            </form>
            {feedback && <p className="feedback" style={{ marginTop: 12 }}>{feedback}</p>}
          </motion.div>
        )}
      </div>
    </div>
  );
}
