import { LoveConfession } from "@/components/love-confession/LoveConfession";

const Index = () => {
  return (
    <LoveConfession
      config={{
        partnerName: "My Love",
        finalMessage: "Will you marry me? 💍",
        showRing: true,
      }}
    />
  );
};

export default Index;
