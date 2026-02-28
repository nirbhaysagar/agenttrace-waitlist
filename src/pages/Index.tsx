import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import WaitlistFlow from "@/components/WaitlistFlow";
import InfoSections from "@/components/InfoSections";

const Index = () => {
  const [showWaitlist, setShowWaitlist] = useState(false);

  return (
    <>
      <HeroSection onJoinClick={() => setShowWaitlist(true)} />
      <InfoSections />
      <AnimatePresence>
        {showWaitlist && (
          <WaitlistFlow onClose={() => setShowWaitlist(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;
