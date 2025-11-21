import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import DraggableItem from "./DraggableItem";
import Hotspot from "./Hotspot";
import { isColliding } from "./utils";
import "./Chapter1.css";

export default function Chapter1({ next, prev, done }) {
  const lionRef = useRef(null);
  const slytherinRef = useRef(null);
  const ravenclawRef = useRef(null);
  const hufflepuffRef = useRef(null);
  const portraitHotRef = useRef(null);

  const [dropped, setDropped] = useState(false);
  const [secondQuesVisible, setsecondQuesVisible] = useState(false);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [inputAttempts, setInputAttempts] = useState(0);
  const [shakeEmblem, setShakeEmblem] = useState("");

  const answer = ["brave", "bravery", "courage", "fearless", "daring", "chivalry", "determination"];

  const handleWrongEmblem = (emblemType) => {
    setFeedback("This is not the mark of courage!")
    setShakeEmblem(emblemType);
    
    setTimeout(() => {
      setShakeEmblem("");
    }, 1500);
  };

  useEffect(() => {
    const id = setInterval(() => {
      if (!dropped && portraitHotRef.current) {
        if (lionRef.current && isColliding(lionRef.current, portraitHotRef.current)) {
          setDropped(true);
          setsecondQuesVisible(true);
        }
        else if (slytherinRef.current && isColliding(slytherinRef.current, portraitHotRef.current)) {
          handleWrongEmblem("slytherin");
        }
        else if (ravenclawRef.current && isColliding(ravenclawRef.current, portraitHotRef.current)) {
          handleWrongEmblem("ravenclaw");
        }
        else if (hufflepuffRef.current && isColliding(hufflepuffRef.current, portraitHotRef.current)) {
          handleWrongEmblem("hufflepuff");
        }
      }
    }, 200);

    return () => clearInterval(id);
  }, [dropped]);

  function handleSubmit(e) {
    e.preventDefault();
    const val = input.trim().toLowerCase();
    setInputAttempts((a) => a + 1);

    if (answer.includes(val)) {
      setFeedback("Well done! Welcome to Gryffindor!");
      done && done();
      setTimeout(() => next && next(), 2000);
    } else {
      setFeedback("That isn't quite right young wizard.");
      if (inputAttempts >= 1) {
        setTimeout(() => {
          setFeedback("Hint: It roars and wears the colors of flame.");
        }, 2000);
      }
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
        CHAPTER 1 — Gryffindor Common Room
      </motion.h2>

      <div className="parchment-box">
        <p className="narration" style={{ fontStyle: "italic", marginBottom: 15, fontSize: 14 }}>
          A warm red-gold common room. The Fat Lady's portrait hangs at the center, blocking the entrance.
        </p>

        <strong>
          <blockquote className="riddle">
              “Speak the house she protects.”
          </blockquote>
        </strong>

        <div style={{ position: "relative", height: 240, display: "flex" }}>
          {/* Portrait Hotspot */}
          <div
            style={{
              position: "absolute",
              right: 40,
              top: 0,
              width: 160,
              height: 200,
              borderRadius: 8,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--muted)",
              transition: "box-shadow 0.3s",
              overflow: "hidden"
            }}
          >
            <Hotspot ref={portraitHotRef} visible={false} style={{ position: "absolute", inset: 0 }} />
            <img 
              src="/fat-lady.webp" 
              alt="Fat Lady" 
              style={{ width: "90%", height: "90%", objectFit: "" }} 
              onError={(e) => { 
                e.target.style.display = 'none';
                e.target.nextSibling.textContent = "The Fat Lady";
              }} 
            />
            <div style={{ textAlign: "center", padding: 10, fontSize: 11, color: "#4a2e18" }}>
              {dropped ? "Placed" : "Drop symbol here"}
            </div>
          </div>

            {/* Gryffindor (correct) */}
            <DraggableItem
              ref={lionRef}
              name="gryffindor"
            >
              <motion.div 
                style={{ 
                  textAlign: "center", 
                  userSelect: "none", 
                  background: "white", 
                  borderRadius: 10, 
                  padding: 8,
                  transition: "box-shadow 0.3s",
                  opacity: dropped ? 0 : 1
                }}
                animate={shakeEmblem === "lion" ? { x: [-5, 5, -5, 5, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                <img 
                  src="/Filled-Gryffindor.svg" 
                  alt="gryffindor" 
                  style={{ width: 100, height: 100, display: "block" }}  
                />
                <div style={{ fontSize: 10, marginTop: 4, color: "#4a2e18", fontWeight: 600 }}>
                  Gryffindor
                </div>
              </motion.div>
            </DraggableItem>
            
            {/* Slytherin */}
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
                }}
                animate={shakeEmblem === "slytherin" ? { x: [-5, 5, -5, 5, 0] } : {}}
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

            {/* Ravenclaw */}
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
                  padding: 8, 
                }}
                animate={shakeEmblem === "ravenclaw" ? { x: [-5, 5, -5, 5, 0] } : {}}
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

            {/* Hufflepuff */}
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
                  padding: 8, 
                }}
                animate={shakeEmblem === "hufflepuff" ? { x: [-5, 5, -5, 5, 0] } : {}}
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
        </div>

        {/* Feedback */}
        {feedback && !secondQuesVisible && (
          <motion.p 
            className="feedback" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ marginTop: 16 }}
          >
            {feedback}
          </motion.p>
        )}

        {secondQuesVisible && 
          <>
            {feedback && <p className="feedback" style={{ marginTop: 12 }}>{feedback}</p>}
            <strong>
              <blockquote className="riddle">
                  What trait must one possess to wield the sword of Gryffindor?
              </blockquote>
            </strong>
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <form onSubmit={handleSubmit} className="riddle-form">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="riddle-answer"
              />
              <button type="submit" className="magic-btn">
                Cast Spell
              </button>
            </form>
          </motion.div>
        
      </>}
      <div className="button-group" style={{ paddingBottom: 15 }}>
          <button onClick={prev} className="magic-btn">Previous</button>
      </div>

      </div>
    </div>
  );
}
