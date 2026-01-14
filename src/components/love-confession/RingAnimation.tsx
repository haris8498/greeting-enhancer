import { motion } from "framer-motion";

export const RingAnimation = () => {
  return (
    <motion.div
      className="relative inline-block"
      initial={{ scale: 0, rotate: -180 }}
      animate={{
        scale: [0, 1.2, 1],
        rotate: [-180, 10, 0],
      }}
      transition={{
        duration: 1.5,
        times: [0, 0.6, 1],
        ease: "easeOut",
      }}
    >
      <motion.div
        className="text-8xl"
        animate={{
          y: [0, -10, 0],
          rotateZ: [-5, 5, -5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          filter: "drop-shadow(0 0 30px rgba(255, 215, 0, 0.8))",
        }}
      >
        💍
      </motion.div>
      
      {/* Sparkles around the ring */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl"
          style={{
            top: "50%",
            left: "50%",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
            x: Math.cos((i * Math.PI * 2) / 8) * 80,
            y: Math.sin((i * Math.PI * 2) / 8) * 80,
          }}
          transition={{
            duration: 1.5,
            delay: 0.5 + i * 0.1,
            repeat: Infinity,
            repeatDelay: 1,
          }}
        >
          ✨
        </motion.div>
      ))}
    </motion.div>
  );
};
