"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { BootScreen } from "@/components/BootScreen";
import { Background } from "@/components/Background";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ScrollProgress } from "@/components/ScrollProgress";
import { MusicToggle } from "@/components/MusicToggle";
import { EasterEggs } from "@/components/EasterEggs";
import { AchievementProvider } from "@/components/achievements/AchievementProvider";

import { Hello } from "@/sections/Hello";
import { FactoryRestore } from "@/sections/FactoryRestore";
import { CantSteal } from "@/sections/CantSteal";
import { MemoryWall } from "@/sections/MemoryWall";
import { SoftwareBugs } from "@/sections/SoftwareBugs";
import { KnownCrimes } from "@/sections/KnownCrimes";
import { OutstandingDebts } from "@/sections/OutstandingDebts";
import { Brownie } from "@/sections/Brownie";
import { NewHouse } from "@/sections/NewHouse";
import { EmployeeBenefits } from "@/sections/EmployeeBenefits";
import { EmergencyWarning } from "@/sections/EmergencyWarning";
import { DelhiIncident } from "@/sections/DelhiIncident";
import { FriendAudit } from "@/sections/FriendAudit";
import { Emergency } from "@/sections/Emergency";
import { RoastMeter } from "@/sections/RoastMeter";
import { AchievementTracker } from "@/sections/AchievementTracker";
import { FriendshipAgreement } from "@/sections/FriendshipAgreement";
import { IncomingDeliveries } from "@/sections/IncomingDeliveries";
import { PostScript } from "@/sections/PostScript";
import { ThingsIExpect } from "@/sections/ThingsIExpect";
import { Recovery } from "@/sections/Recovery";
import { DeletePersonality } from "@/sections/DeletePersonality";
import { Finale } from "@/sections/Finale";

/**
 * THE ORIGINAL ANUSHKA — single page, twenty-two acts.
 * The boot overlay gates the experience; scrolling is locked until dismissed.
 */
export default function Page() {
  const [booted, setBooted] = useState(false);

  // Freeze the page behind the boot overlay
  useEffect(() => {
    document.body.style.overflow = booted ? "" : "hidden";
    if (booted) window.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = "";
    };
  }, [booted]);

  return (
    <AchievementProvider>
      <Background />

      {booted && (
        <>
          <SmoothScroll />
          <ScrollProgress />
          <MusicToggle />
          <EasterEggs />
        </>
      )}

      {!booted && <BootScreen onOpen={() => setBooted(true)} />}

      <AnimatePresence>
        {booted && (
          <motion.main
            initial={{ opacity: 0, scale: 0.985, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10"
          >
            {/* act i — who you are */}
            <Hello />
            <FactoryRestore />
            <CantSteal />
            <MemoryWall />

            {/* act ii — the evidence against you */}
            <SoftwareBugs />
            <KnownCrimes />
            <OutstandingDebts />
            <Brownie />
            <NewHouse />
            <EmployeeBenefits />

            {/* act iii — chaos, measured */}
            <EmergencyWarning />
            <DelhiIncident />
            <FriendAudit />
            <Emergency />
            <RoastMeter />
            <AchievementTracker />

            {/* act iv — the paperwork and the landing */}
            <FriendshipAgreement />
            <IncomingDeliveries />
            <PostScript />
            <ThingsIExpect />
            <Recovery />
            <DeletePersonality />
            <Finale />
          </motion.main>
        )}
      </AnimatePresence>
    </AchievementProvider>
  );
}
