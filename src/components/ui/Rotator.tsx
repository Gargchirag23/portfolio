"use client";

import { useEffect, useState } from "react";

/** Types each phrase, pauses, erases it, then moves to the next. */
export default function Rotator({ words }: { words: string[] }) {
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let length = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (deleting) {
        length -= 1;
        if (length <= 0) {
          deleting = false;
          index = (index + 1) % words.length;
          length = 0;
        }
      } else {
        length += 1;
      }
      const word = words[index];
      setText(word.slice(0, length));

      let delay = deleting ? 28 : 55;
      if (!deleting && length >= word.length) {
        deleting = true;
        delay = 1900;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, [words]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className="text-accent">
        {text}
        <span className="caret" />
      </span>
    </>
  );
}
