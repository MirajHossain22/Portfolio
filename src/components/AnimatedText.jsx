import React, { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Letter-by-letter reveal tied to scroll. Each letter animates opacity only (cheap to
// update); the dim state reads as grey because the text is white at low opacity.
// The text shadow lives on the paragraph instead of a filter on every letter.
function AnimatedChar({ char, progress, range }) {
  const opacity = useTransform(progress, range, [0.38, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {char}
    </motion.span>
  );
}

export default function AnimatedText({ text, className = '' }) {
  const paragraphRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.85', 'end 0.25'],
  });

  const { words, totalChars } = useMemo(() => {
    const rawWords = text.split(' ');
    let charCounter = 0;
    const mapped = rawWords.map((word) => {
      const chars = Array.from(word).map((char) => {
        const index = charCounter;
        charCounter += 1;
        return { char, index };
      });
      return { word, chars };
    });
    return { words: mapped, totalChars: Math.max(charCounter, 1) };
  }, [text]);

  return (
    <p
      ref={paragraphRef}
      className={`${className} [text-shadow:0_2px_6px_rgba(0,0,0,0.9)]`}
    >
      {/* Screen readers read this plain copy; the animated letters below are hidden from them */}
      <span className="sr-only">{text}</span>
      {words.map((wordObj, wordIndex) => (
        <span
          key={`${wordObj.word}-${wordIndex}`}
          className="inline-block whitespace-nowrap"
          aria-hidden="true"
        >
          {wordObj.chars.map(({ char, index }) => {
            const start = index / totalChars;
            const end = Math.min(1, (index + 1) / totalChars);
            return (
              <AnimatedChar
                key={`${index}-${char}`}
                char={char}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
          {wordIndex < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </p>
  );
}
