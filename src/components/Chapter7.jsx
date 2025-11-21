import React, { useState } from "react";
import { motion } from "framer-motion";
import { NAME } from "../name";
import "../components/Chapter1.css";

export default function Chapter7({ done }) {
  const [nameInput, setNameInput] = useState("");
  const [feedback, setFeedback] = useState("");
  const [scrambledName] = useState(() => {
    let scrambled;
    const original = NAME.toUpperCase();
    do {
      scrambled = original.split('').sort(() => Math.random() - 0.5).join('');
    } while (scrambled === original);
    return scrambled.split('').join('   ');
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const answer = nameInput.trim().toLowerCase();
    
    if (answer === NAME.toLowerCase()) {
      setFeedback("The mirror blazes with silver light... The chamber recognizes its honored one!");
      done();
    } else {
      setFeedback("This chamber glows for the one who walked all seven paths.");
    }
  };

  return (
    <div className="chapter chapter1-root">
      <motion.h2
        className="chapter-title"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        CHAPTER 7 — The Chamber of Echoes
      </motion.h2>

      <div className="parchment-box">
        <p className="narration" style={{ fontStyle: "italic", marginBottom: 10 }}>
          {NAME} steps into a silent chamber deep beneath Hogwarts. The walls ripple like liquid silver, reflecting not faces, but feelings—moments of courage, curiosity, joy, and triumph from the journey so far.
        </p>

        <p className="narration" style={{ fontStyle: "italic", marginBottom: 10 }}>
          At the center hovers the <strong>Mirror of the Seventh Path</strong>, ancient, glowing, alive. When { NAME } approaches, the mirror stirs, as if recognizing you.
        </p>

        <strong>
          <blockquote className="riddle">
            “Through trials of shadow and starlight,<br/>
            you walked with steady heart.<br/>
            Every chamber has whispered your name,<br/>
            though you never heard it spoken.<br/>
            Now tell me, traveler—<br/>
            for whom does this final chamber shine tonight?"
          </blockquote>
        </strong>

        <div style={{
          backgroundColor: "var(--muted)",
          padding: 5,
          textAlign: "center"
        }}>
          <p style={{ fontStyle: "italic", color: "#5a4a3a" }}>
            Beneath the words appear the scrambled letters:
          </p>
          <p style={{ fontSize: 32, letterSpacing: 16, fontWeight: "bold", color: "#4a4a4a", marginBottom: 5 }}>
            {scrambledName}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ marginTop: 10 }}>
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Who is the honored one?"
            className="magic-input"
            style={{
              width: "100%",
              padding: "10px 14px",
              fontSize: 14,
              border: "2px solid #8b7355",
              borderRadius: 6,
              background: "#fef9f0",
              marginBottom: 12,
              textAlign: "center",
              letterSpacing: 4,
              fontWeight: 600
            }}
            autoFocus
          />
          <button type="submit" className="magic-btn">
            Speak the Name
          </button>
        </form>

        {feedback && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="feedback"
            style={{ marginTop: 15, textAlign: "center", fontSize: 14 }}
          >
            {feedback}
          </motion.p>
        )}
      </div>
    </div>
  );
}
