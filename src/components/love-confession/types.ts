export interface Stage {
  id: number;
  question: string;
  subtext: string;
  emoji: string;
}

export interface PersonalizationConfig {
  partnerName: string;
  yourName: string;
  finalMessage: string;
  showRing: boolean;
}

export const defaultConfig: PersonalizationConfig = {
  partnerName: "My Love",
  yourName: "",
  finalMessage: "Will you marry me? 💍",
  showRing: true,
};

export const stages: Stage[] = [
  {
    id: 1,
    question: "Do You Love Me?",
    subtext: "Please click Yes or No to continue...",
    emoji: "💕",
  },
  {
    id: 2,
    question: "Are You Sure?",
    subtext: "Think carefully before you answer...",
    emoji: "🤔",
  },
  {
    id: 3,
    question: "Really Really Sure?",
    subtext: "This is your last chance to reconsider...",
    emoji: "😏",
  },
  {
    id: 4,
    question: "Like, REALLY Sure?",
    subtext: "I need to know you mean it!",
    emoji: "🥺",
  },
  {
    id: 5,
    question: "Promise?",
    subtext: "Cross your heart?",
    emoji: "💖",
  },
  {
    id: 6,
    question: "Forever & Always?",
    subtext: "One more click and magic happens...",
    emoji: "✨",
  },
];
