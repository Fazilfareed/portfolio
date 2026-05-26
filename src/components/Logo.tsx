import { useState, useEffect } from "react";

const text = "MOHOMAD FAZIL";

function TypingName() {
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && index < text.length) {
      timeout = setTimeout(() => {
        setDisplayText(text.slice(0, index + 1));
        setIndex(index + 1);
      }, 120);
    } else if (isDeleting && index > 0) {
      timeout = setTimeout(() => {
        setDisplayText(text.slice(0, index - 1));
        setIndex(index - 1);
      }, 80);
    } else if (index === text.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500); // wait before deleting
    } else if (index === 0) {
      setIsDeleting(false);
    }

    return () => clearTimeout(timeout);
  }, [index, isDeleting]);

  return (
    <div className="font-display text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-violet">
      {displayText}
      <span className="animate-pulse">|</span>
    </div>
  );
}

export default TypingName;
