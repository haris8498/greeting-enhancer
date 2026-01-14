import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingHearts } from "./FloatingHearts";
import { StageCard } from "./StageCard";
import { CelebrationScreen } from "./CelebrationScreen";
import { stages, defaultConfig, PersonalizationConfig } from "./types";

interface LoveConfessionProps {
  config?: Partial<PersonalizationConfig>;
}

export const LoveConfession = ({ config: userConfig }: LoveConfessionProps) => {
  const config = { ...defaultConfig, ...userConfig };
  const [currentStage, setCurrentStage] = useState(1);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleYesClick = useCallback(() => {
    if (currentStage >= stages.length) {
      setShowCelebration(true);
    } else {
      setCurrentStage((prev) => prev + 1);
    }
  }, [currentStage]);

  const currentStageData = stages.find((s) => s.id === currentStage) || stages[0];

  return (
    <div
      className="min-h-screen w-full overflow-hidden relative"
      style={{
        background: "linear-gradient(135deg, #1a0a1e 0%, #2d1b36 25%, #1a0a1e 50%, #0d1b2a 75%, #1a0a1e 100%)",
      }}
    >
      {/* Floating hearts background */}
      <FloatingHearts />

      {/* Animated gradient orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,105,180,0.2) 0%, transparent 70%)",
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(147,51,234,0.2) 0%, transparent 70%)",
          }}
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Main content */}
      <div className="relative min-h-screen flex items-center justify-center py-10">
        <AnimatePresence mode="wait">
          {showCelebration ? (
            <CelebrationScreen key="celebration" config={config} />
          ) : (
            <StageCard
              key={currentStage}
              stage={currentStageData}
              currentStage={currentStage}
              totalStages={stages.length}
              config={config}
              onYesClick={handleYesClick}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      {!showCelebration && (
        <motion.footer
          className="fixed bottom-4 left-0 right-0 text-center text-pink-300/60 text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          Made with 💖 - Click YES to see the magic!
        </motion.footer>
      )}
    </div>
  );
};
