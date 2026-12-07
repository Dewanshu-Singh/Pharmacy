import { useEffect, useRef, useState } from "react";
import AdmissionsFaqSection from "./components/AdmissionsFaqSection";
import CampusGallerySection from "./components/CampusGallerySection";
import ComparisonTable from "./components/ComparisonTable";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import LabsSection from "./components/LabsSection";
import ProgramExplorer from "./components/ProgramExplorer";
import { PROGRAMS } from "./data/pharmacyData";

const VALID_KEYS = new Set(PROGRAMS.map((p) => p.key));

export default function App() {
  const [activeProgramKey, setActiveProgramKey] = useState("d-pharm");
  const [selectedFormProgram, setSelectedFormProgram] = useState("B.Pharm");
  const nameInputRef = useRef(null);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "").toLowerCase();
    if (VALID_KEYS.has(hash)) {
      setActiveProgramKey(hash);
    }
  }, []);

  const handleSelectProgramTab = (key, shouldScroll = false) => {
    if (!VALID_KEYS.has(key)) return;
    setActiveProgramKey(key);
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", `#${key}`);
    }
    if (shouldScroll) {
      document.getElementById("programs")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleApplyForProgram = (programCode) => {
    setSelectedFormProgram(programCode);
    document.getElementById("apply-form")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 420);
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection
          selectedFormProgram={selectedFormProgram}
          onFormProgramChange={setSelectedFormProgram}
          onJumpToProgram={(key) => handleSelectProgramTab(key, true)}
          nameInputRef={nameInputRef}
        />

        <ProgramExplorer
          activeProgramKey={activeProgramKey}
          onSelectTab={(key) => handleSelectProgramTab(key, false)}
          onApplyForProgram={handleApplyForProgram}
        />

        <ComparisonTable onApplyForProgram={handleApplyForProgram} />

        <LabsSection />

        <CampusGallerySection />

        <AdmissionsFaqSection />
      </main>

      <Footer />
    </>
  );
}
