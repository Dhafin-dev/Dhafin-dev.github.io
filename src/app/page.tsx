import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { WorkSection } from "@/components/WorkSection";
import { SysLabSection } from "@/components/SysLabSection";
import { TwoWorldsLedger } from "@/components/TwoWorldsLedger";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WorkSection />
      <SysLabSection />
      <TwoWorldsLedger />
    </>
  );
}
