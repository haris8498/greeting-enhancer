import { motion } from "framer-motion";
import { Stage, PersonalizationConfig } from "./types";
import { TypewriterText } from "./TypewriterText";
import { ProgressHearts } from "./ProgressHearts";
import { DodgyNoButton } from "./DodgyNoButton";

interface StageCardProps {
  stage: Stage;
  currentStage: number;
  totalStages: number;
  config: PersonalizationConfig;
  onYesClick: () => void;
}

export const StageCard = ({
  stage,
  currentStage,
  totalStages,
  config,
  onYesClick,
}: StageCardProps) => {
  const questionWithName = config.partnerName
    ? stage.question.replace("Me", `Me, ${config.partnerName}`)
    : stage.question;

  return (
    <motion.div
      key={stage.id}
      className="relative z-10 w-full max-w-xl mx-auto px-6"
      initial={{ opacity: 0, scale: 0.8, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -50 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
    >
      {/* Glass card */}
      <div
        className="rounded-3xl p-8 md:p-12"
        style={{
          background: "linear-gradient(135deg, rgba(255,105,180,0.15) 0%, rgba(147,51,234,0.1) 100%)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,105,180,0.3)",
          boxShadow: "0 25px 50px -12px rgba(255,105,180,0.25)",
        }}
      >
        {/* Progress hearts */}
        <ProgressHearts currentStage={currentStage} totalStages={totalStages} />

        {/* Stage emoji */}
        <motion.div
          className="text-6xl mb-6 text-center"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {stage.emoji}
        </motion.div>

        {/* Question with typewriter effect */}
        <div className="text-center mb-4">
          <TypewriterText
            text={questionWithName}
            className="text-4xl md:text-5xl font-bold text-white"
          />
        </div>

        {/* Subtext */}
        <motion.p
          className="text-center text-lg text-pink-200/80 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          {stage.subtext}
        </motion.p>

        {/* Buttons container */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative min-h-[80px]">
          {/* YES Button */}
          <motion.button
            onClick={onYesClick}
            className="px-10 py-5 rounded-full font-bold text-xl text-white shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #ff69b4 0%, #ff1493 50%, #ff6b6b 100%)",
              boxShadow: "0 10px 40px rgba(255,105,180,0.5)",
            }}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 15px 50px rgba(255,105,180,0.7)",
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                "0 10px 40px rgba(255,105,180,0.5)",
                "0 10px 60px rgba(255,105,180,0.8)",
                "0 10px 40px rgba(255,105,180,0.5)",
              ],
            }}
            transition={{
              boxShadow: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
          >
            YES ♥
          </motion.button>

          {/* Dodgy NO Button */}
          <DodgyNoButton stage={currentStage} />
        </div>
      </div>
    </motion.div>
  );
};
