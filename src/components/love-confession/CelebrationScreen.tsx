import { motion } from "framer-motion";
import { ConfettiExplosion } from "./ConfettiExplosion";
import { RingAnimation } from "./RingAnimation";
import { PersonalizationConfig } from "./types";

interface CelebrationScreenProps {
  config: PersonalizationConfig;
}

export const CelebrationScreen = ({ config }: CelebrationScreenProps) => {
  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center z-40"
      style={{
        background: "linear-gradient(135deg, #1a0a1e 0%, #2d1b36 25%, #1a0a1e 50%, #0d1b2a 75%, #1a0a1e 100%)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <ConfettiExplosion />
      
      {/* Glowing background effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,105,180,0.3) 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 text-center px-6 max-w-2xl">
        {/* Success emoji burst */}
        <motion.div
          className="text-6xl mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.5, 1] }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          🎉💕🎉
        </motion.div>

        {/* Main celebration text */}
        <motion.h1
          className="text-5xl md:text-7xl font-bold mb-6"
          style={{
            background: "linear-gradient(135deg, #ff69b4, #ff1493, #ff6b6b, #ffd700)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter: "drop-shadow(0 0 30px rgba(255,105,180,0.5))",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          YES! 💖
        </motion.h1>

        {/* Partner name */}
        <motion.p
          className="text-2xl md:text-3xl text-pink-300 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          {config.partnerName && `${config.partnerName}, `}I knew you would say yes!
        </motion.p>

        {/* Ring animation */}
        {config.showRing && (
          <motion.div
            className="my-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <RingAnimation />
          </motion.div>
        )}

        {/* Final message in elegant frame */}
        <motion.div
          className="relative p-8 mt-8 rounded-2xl"
          style={{
            background: "linear-gradient(135deg, rgba(255,105,180,0.2) 0%, rgba(255,20,147,0.1) 100%)",
            border: "2px solid rgba(255,105,180,0.4)",
            boxShadow: "0 0 40px rgba(255,105,180,0.3)",
          }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, type: "spring" }}
        >
          <motion.p
            className="text-3xl md:text-4xl font-bold text-white"
            style={{
              textShadow: "0 0 20px rgba(255,105,180,0.8)",
            }}
          >
            {config.finalMessage}
          </motion.p>
        </motion.div>

        {/* Heart shower */}
        <motion.div
          className="mt-8 text-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          💕 Forever Together 💕
        </motion.div>
      </div>
    </motion.div>
  );
};
