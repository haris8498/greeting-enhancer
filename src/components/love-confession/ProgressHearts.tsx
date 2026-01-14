import { motion } from "framer-motion";

interface ProgressHeartsProps {
  currentStage: number;
  totalStages: number;
}

export const ProgressHearts = ({ currentStage, totalStages }: ProgressHeartsProps) => {
  return (
    <div className="flex items-center justify-center gap-2 mb-8">
      {Array.from({ length: totalStages }, (_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0 }}
          animate={{
            scale: i < currentStage ? 1 : 0.6,
            opacity: i < currentStage ? 1 : 0.3,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 20,
            delay: i * 0.1,
          }}
          className="text-2xl"
        >
          {i < currentStage ? "❤️" : "🤍"}
        </motion.div>
      ))}
    </div>
  );
};
