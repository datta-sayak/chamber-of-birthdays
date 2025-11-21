import React, { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Chapter1 from "./Chapter1";
import Chapter2 from "./Chapter2";
import Chapter3 from "./Chapter3";
import Chapter4 from "./Chapter4";
import Chapter5 from "./Chapter5";
import Chapter6 from "./Chapter6";
import Chapter7 from "./Chapter7";
import LoadingScreen from "./LoadingScreen";
import BirthdayPage from "./BirthdayPage";

export default function Chapters( {backToMenu} ) {
    const [chapter, setChapter] = useState(1);
    const [showLoading, setShowLoading] = useState(false);
    const [completedChapter, setCompletedChapter] = useState(null);
    const [showFinale, setShowFinale] = useState(false);
    const [isComplete, setIsComplete] = useState(() => {
    const saved = localStorage.getItem("done");
        try {
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

  const changeBtnColor = (n) => {
    setIsComplete( (e) => {
        const newCompleted = e.includes(n) ? e : [...e, n];
        localStorage.setItem("done", JSON.stringify(newCompleted));
        return newCompleted;
    })
  }

  const handleChapterComplete = (chapterNum) => {
    changeBtnColor(chapterNum);
    
    if (chapterNum === 7) {
      setShowFinale(true);
    } else {
      setCompletedChapter(chapterNum);
      setShowLoading(true);
    }
  };

  const handleLoadingComplete = () => {
    setShowLoading(false);
    const nextChapter = completedChapter + 1;
    setCompletedChapter(null);
    setChapter(nextChapter);
  };

  const goNext = () => setChapter((c) => Math.min(7, c + 1));
  const goPrev = () => setChapter((c) => Math.max(1, c - 1));
  const jump = (n) => setChapter(n);
 
  if (showFinale) {
    return <BirthdayPage />;
  }

  return (
    <div className="chapters-wrapper">
      <audio autoPlay loop volume="0.3">
        <source src='/hedwig-music.m4a' type="audio/mp4" />
      </audio>
      <AnimatePresence>
        {showLoading && completedChapter && (
          <LoadingScreen 
            chapterCompleted={completedChapter} 
            onComplete={handleLoadingComplete}
          />
        )}
      </AnimatePresence>

      <nav className="chap-nav">
        {[1, 2, 3, 4, 5, 6, 7].map( (n) => (
            <button 
              key={n} 
              onClick={() => jump(n)} 
              className={`${isComplete.includes(n) ? "completed" : ""} ${chapter === n ? "active" : ""}`}
            >
              {n}
            </button>
        ))}
      </nav>

      <div className="chapter-area">
        {chapter === 1 && <Chapter1 next={goNext} prev={backToMenu} done={() => handleChapterComplete(1)} />}
        {chapter === 2 && <Chapter2 next={goNext} prev={goPrev} done={() => handleChapterComplete(2)}/>}
        {chapter === 3 && <Chapter3 next={goNext} prev={goPrev} done={() => handleChapterComplete(3)}/>}
        {chapter === 4 && <Chapter4 next={goNext} prev={goPrev} done={() => handleChapterComplete(4)}/>}
        {chapter === 5 && <Chapter5 next={goNext} prev={goPrev} done={() => handleChapterComplete(5)}/>}
        {chapter === 6 && <Chapter6 next={goNext} prev={goPrev} done={() => handleChapterComplete(6)}/>}
        {chapter === 7 && <Chapter7 next={goNext} prev={goPrev} done={() => handleChapterComplete(7)}/>}
      </div>
    </div>
  );
}