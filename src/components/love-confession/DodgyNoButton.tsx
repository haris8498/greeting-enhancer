import { motion } from "framer-motion";
import { useState, useRef, useCallback } from "react";

interface DodgyNoButtonProps {
  stage: number;
}

export const DodgyNoButton = ({ stage }: DodgyNoButtonProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [escapeCount, setEscapeCount] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const messages = [
    "NO ✕",
    "Nope! 😜",
    "Try again!",
    "Can't catch me!",
    "Too slow!",
    "Nice try!",
    "Hehe! 😂",
    "Never!",
    "🏃‍♂️💨",
  ];

  const escapeButton = useCallback(() => {
    const maxOffset = 150 + stage * 50;
    const newX = (Math.random() - 0.5) * maxOffset * 2;
    const newY = (Math.random() - 0.5) * maxOffset * 2;
    const newRotation = (Math.random() - 0.5) * 720;
    const newScale = Math.max(0.5, 1 - stage * 0.08);

    setPosition({ x: newX, y: newY });
    setRotation(newRotation);
    setScale(newScale);
    setEscapeCount((prev) => prev + 1);
  }, [stage]);

  const handleMouseEnter = () => {
    escapeButton();
  };

  const handleClick = () => {
    escapeButton();
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseEnter={handleMouseEnter}
      onTouchStart={handleMouseEnter}
      onClick={handleClick}
      animate={{
        x: position.x,
        y: position.y,
        scale: scale,
        rotate: rotation,
      }}
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 15,
      }}
      whileHover={{ scale: scale * 0.9 }}
      className="px-8 py-4 rounded-full font-bold text-lg bg-gradient-to-r from-gray-600 to-gray-700 text-white shadow-lg hover:shadow-xl transition-shadow select-none"
    >
      {messages[escapeCount % messages.length]}
    </motion.button>
  );
};
