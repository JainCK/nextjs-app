"use client";

import { useState, useEffect } from "react";

export default function TypewriterText({ text, speed = 40, delay = 0, className = "" }) {
  const [displayedText, setDisplayedText] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  // Initial delay
  useEffect(() => {
    let timeout;
    if (delay > 0 && !hasStarted) {
      timeout = setTimeout(() => {
        setHasStarted(true);
        setIsTyping(true);
      }, delay);
    } else if (!hasStarted) {
      setHasStarted(true);
      setIsTyping(true);
    }
    return () => clearTimeout(timeout);
  }, [delay, hasStarted]);

  // Typing effect
  useEffect(() => {
    if (!isTyping) return;
    
    if (displayedText.length < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      setIsTyping(false);
      setIsComplete(true);
    }
  }, [displayedText, isTyping, text, speed]);

  return (
    <span className={className}>
      {displayedText}
      {/* Blinking cursor */}
      <span 
        className={`inline-block w-[0.5em] h-[1em] bg-current align-middle ml-1 transition-opacity ${
          isTyping ? "animate-pulse opacity-100" : isComplete ? "opacity-0 duration-1000" : "opacity-0"
        }`} 
      />
    </span>
  );
}
