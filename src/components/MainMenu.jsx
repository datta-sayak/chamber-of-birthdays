import React from 'react';
import { motion } from 'framer-motion';
import './MainMenu.css';
import { NAME } from '../name';

export default function MainMenu({ startGame }) {
  return (
    <div className="main-menu">
      <audio autoPlay loop volume="0.3">
        <source src='/hedwig-music.m4a' type="audio/mp4" />
      </audio>
      <div className="logo">
          <img src="logo-hp.png" alt="hp-logo" />
      </div>

      {/* Floating Candles */}
      {[...Array(10)].map((_, i) => (
        <img key={i} src='/candle.webp' className={`candle candle-${i}`} alt="Floating candle" />
      ))}

      {/* Glowing Text Panel */}
      <motion.div
        className="text-panel"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <motion.h1
          className="title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Welcome, {NAME}.
        </motion.h1>

        <p>Today, the stars align not just to mark time —<br />but to celebrate the birth of a wizard.</p>
        <p>
          The halls of Hogwarts whisper your name.<br />
          A secret quest awaits — crafted just for you.<br />
          Seven enchanted rooms lie ahead, each guarding a riddle only you can solve.<br />
          Your mouse is no longer a tool — it is your wand.<br />
          Click, drag, drop, hover — for magic reveals itself to the curious.
        </p>
        <p>
          When the seventh door opens…
          you’ll cross into true wizardry.
          Only the daring, the curious, the persistent
          earn the right to unlock the birthday spell.
          And when you do —
          Hogwarts will reveal the message it’s kept hidden,
          written in stars, sealed in enchantment,
          meant only for you.
        </p>

        <motion.button
          className="start-button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={startGame}
        >
          BEGIN ADVENTURE
        </motion.button>
      </motion.div>
    </div>
  );
}