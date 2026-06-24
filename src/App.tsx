import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { VaultScreen } from "./types";
import VaultSplashScreen from "./components/VaultSplashScreen";
import VaultMemberDashboard from "./components/VaultMemberDashboard";
import VaultArchiveDetail from "./components/VaultArchiveDetail";

export default function App() {
  const [screen, setScreen] = useState<VaultScreen>("splash");
  const [direction, setDirection] = useState<"push" | "push_back">("push");

  const navigateTo = (nextScreen: VaultScreen, transitionDir: "push" | "push_back") => {
    setDirection(transitionDir);
    setScreen(nextScreen);
  };

  // Luxury Brutalist push & push_back screen transitions
  const transitionVariants = {
    enter: (dir: "push" | "push_back") => ({
      x: dir === "push" ? "100%" : "-100%",
      opacity: 0,
    }),
    center: {
      x: "0%",
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 350, damping: 38 },
        opacity: { duration: 0.25 },
      },
    },
    exit: (dir: "push" | "push_back") => ({
      x: dir === "push" ? "-100%" : "100%",
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 350, damping: 38 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  return (
    <div className="relative w-full h-screen overflow-x-hidden bg-[#0B0B0B]">
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={screen}
          custom={direction}
          variants={transitionVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0 w-full min-h-screen"
        >
          {screen === "splash" && (
            <VaultSplashScreen
              onValidate={() => navigateTo("dashboard", "push")}
            />
          )}

          {screen === "dashboard" && (
            <VaultMemberDashboard
              onGoBack={() => navigateTo("splash", "push_back")}
              onViewArchive={() => navigateTo("detail", "push")}
            />
          )}

          {screen === "detail" && (
            <VaultArchiveDetail
              onBackToFeed={() => navigateTo("dashboard", "push_back")}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
