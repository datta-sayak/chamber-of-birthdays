import React, { useEffect } from "react";
import { motion } from "framer-motion";
import "./LoadingScreen.css";
import { NAME } from "../name";

const loadingMessages = [
  {
    chapter: 1,
    message: `“Welcome to Hogwarts, ${NAME}. May your journey be as magical as your birthday.”`
  },
  {
    chapter: 2,
    message: `“Your wand has chosen you, ${NAME}. May it guide you to a year filled with wonder.”`
  },
  {
    chapter: 3,
    message: `“The Hat sees courage in you, ${NAME}. May your new year shine with the bravery you carry.”`
  },
  {
    chapter: 4,
    message: `“Every page you turn writes new magic. Happy Birthday, ${NAME} — your story grows stronger.”`
  },
  {
    chapter: 5,
    message: `“You faced fear and found light. May this year illuminate your path, ${NAME}.”`
  },
  {
    chapter: 6,
    message: `“Wisdom brews within you, ${NAME}. Step into your next year with courage and clarity.”`
  },
  {
    chapter: 7,
    message: `“Only the greatest witches and wizards reach the final trial. May this birthday bring you power, peace, and magic, ${NAME}.”`
  }
];

export default function LoadingScreen({ chapterCompleted, onComplete }) {
  const messageData = loadingMessages.find(m => m.chapter === chapterCompleted);

  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete && onComplete();
    }, 5000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!messageData) return null;

  return (
    <motion.div
      className="loading-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="loading-content">
        <motion.h2
          className="loading-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Chapter {chapterCompleted} Complete!
        </motion.h2>

        <motion.p
          className="loading-message"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          {messageData.message}
        </motion.p>

        <motion.div
          className="loading-spinner"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.5 }}
        >
          <div className="spinner-ring"></div>
          <div className="spinner-text">The quill prepares the ink.</div>
        </motion.div>
      </div>
    </motion.div>
  );
}
