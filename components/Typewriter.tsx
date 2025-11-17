"use client";

import { useEffect, useState } from "react";

const DEFAULT_WORDS = ["interfaces", "expériences", "produits", "outils"];

interface TypewriterProps {
  words?: string[];
  typingSpeed?: number;
  pauseBetweenWords?: number;
}

export function Typewriter({
  words = DEFAULT_WORDS,
  typingSpeed = 75,
  pauseBetweenWords = 1600
}: TypewriterProps) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (words.length === 0) {
      return undefined;
    }

    const currentWord = words[index % words.length];
    const isWordComplete = displayed === currentWord;
    const isWordEmpty = displayed.length === 0;

    let timeout = typingSpeed;

    if (isDeleting) {
      timeout = typingSpeed / 2;
    }

    if (isWordComplete && !isDeleting) {
      timeout = pauseBetweenWords;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (isWordComplete) {
          setIsDeleting(true);
        } else {
          const nextLength = displayed.length + 1;
          setDisplayed(currentWord.slice(0, nextLength));
        }
      } else if (isWordEmpty) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % words.length);
      } else {
        const nextLength = Math.max(0, displayed.length - 1);
        setDisplayed(currentWord.slice(0, nextLength));
      }
    }, timeout);

    return () => window.clearTimeout(timer);
  }, [displayed, index, isDeleting, pauseBetweenWords, typingSpeed, words]);

  return (
    <span className="relative inline-flex items-center">
      <span className="pr-1">{displayed}</span>
      <span className="h-6 w-[2px] animate-pulse bg-[#ffd166]" aria-hidden />
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}
