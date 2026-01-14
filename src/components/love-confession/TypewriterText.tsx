import { motion } from "framer-motion";

interface TypewriterTextProps {
  text: string;
  className?: string;
}

export const TypewriterText = ({ text, className = "" }: TypewriterTextProps) => {
  const words = text.split(" ");

  return (
    <motion.div className={`flex flex-wrap justify-center gap-x-3 gap-y-1 ${className}`}>
      {words.map((word, wordIndex) => (
        <motion.span
          key={wordIndex}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.5,
            delay: wordIndex * 0.15,
            type: "spring",
            stiffness: 100,
          }}
          className="inline-block"
        >
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.1,
                delay: wordIndex * 0.15 + charIndex * 0.03,
              }}
              className="inline-block"
              style={{
                textShadow: "0 0 20px currentColor, 0 0 40px currentColor",
              }}
            >
              {char}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </motion.div>
  );
};
