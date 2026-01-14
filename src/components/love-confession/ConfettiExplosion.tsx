import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  emoji: string;
  size: number;
  velocity: { x: number; y: number };
}

const colors = [
  "#ff69b4",
  "#ff1493",
  "#ff6b6b",
  "#ffd700",
  "#ff85c0",
  "#ff4d94",
  "#ffb6c1",
  "#ff69b4",
];

const celebrationEmojis = [
  "💕",
  "💖",
  "💗",
  "💓",
  "💝",
  "❤️",
  "🌸",
  "✨",
  "💫",
  "🎉",
  "🎊",
  "💐",
  "🌹",
  "💍",
  "🥂",
];

export const ConfettiExplosion = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];

    // Create confetti particles
    for (let i = 0; i < 100; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const velocity = 10 + Math.random() * 20;
      newParticles.push({
        id: i,
        x: window.innerWidth / 2,
        y: window.innerHeight / 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        emoji: celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)],
        size: 20 + Math.random() * 30,
        velocity: {
          x: Math.cos(angle) * velocity,
          y: Math.sin(angle) * velocity,
        },
      });
    }

    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          initial={{
            x: particle.x,
            y: particle.y,
            scale: 0,
            opacity: 1,
          }}
          animate={{
            x: particle.x + particle.velocity.x * 30,
            y: particle.y + particle.velocity.y * 30 + 200,
            scale: [0, 1.5, 1],
            opacity: [1, 1, 0],
            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
          }}
          transition={{
            duration: 2 + Math.random(),
            ease: "easeOut",
          }}
          style={{
            position: "absolute",
            fontSize: particle.size,
          }}
        >
          {particle.emoji}
        </motion.div>
      ))}
    </div>
  );
};
