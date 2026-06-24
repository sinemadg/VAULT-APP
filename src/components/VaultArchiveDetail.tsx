import React, { useState, useEffect } from "react";
import { ArrowLeft, Clock } from "lucide-react";

interface VaultArchiveDetailProps {
  onBackToFeed: () => void;
}

export default function VaultArchiveDetail({ onBackToFeed }: VaultArchiveDetailProps) {
  // Real-time responsive countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    hours: 3,
    minutes: 22,
    seconds: 11
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let h = prev.hours;
        let m = prev.minutes;
        let s = prev.seconds;

        if (s > 0) {
          s--;
        } else {
          s = 59;
          if (m > 0) {
            m--;
          } else {
            m = 59;
            if (h > 0) {
              h--;
            } else {
              // Reset to keep the visual effect alive
              h = 3;
              m = 22;
              s = 11;
            }
          }
        }
        return { hours: h, minutes: m, seconds: s };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatUnit = (val: number) => String(val).padStart(2, "0");

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#e5e2df] font-mono selection:bg-[#c0cab5] selection:text-[#131312] pb-32">
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#222222]">
        <div className="flex items-center h-16 px-6 max-w-7xl mx-auto">
          {/* Parent of BACK TO FEED targeted by xpath: //span[contains(text(), 'BACK TO FEED')]/.. */}
          <button
            onClick={onBackToFeed}
            className="flex items-center gap-2 group cursor-pointer text-[#8f9289] hover:text-[#c0cab5] transition-colors focus:outline-none"
          >
            <span className="material-symbols-outlined text-[#8f9289] group-hover:text-[#c0cab5] transition-colors">
              arrow_back
            </span>
            <span className="font-mono text-xs tracking-widest font-bold">
              BACK TO FEED
            </span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="pt-24 px-6 max-w-2xl mx-auto space-y-12">
        {/* Header Section */}
        <header className="space-y-4">
          <h1 className="font-serif text-3xl md:text-5xl text-[#e5e2df] tracking-tight uppercase font-light leading-tight">
            RAW SILK // ARCHIVE 01
          </h1>
          <p className="text-xs text-[#c5c7be] tracking-[0.25em] font-bold">
            PRESENTED BY NEU_FORM STUDIO
          </p>
          <div className="flex gap-3 flex-wrap pt-2">
            <span className="border border-[#4a5343] bg-[#4a5343]/10 px-3 py-1 text-[10px] tracking-widest font-bold text-[#c0cab5] uppercase">
              [ Avant-Garde Fashion ]
            </span>
            <span className="border border-[#4a5343] bg-[#4a5343]/10 px-3 py-1 text-[10px] tracking-widest font-bold text-[#c0cab5] uppercase">
              [ Invite Only ]
            </span>
          </div>
        </header>

        {/* Hero Image Container */}
        <div className="relative w-full aspect-[4/5] border border-[#222222] overflow-hidden bg-[#131312]">
          <img
            src="https://lh3.googleusercontent.com/aida/AP1WRLuVHzEjpr9rbdT6wFUYbe6yRhfBo0prmoShqBek0fjH3SHe97we-OP7paMKiXbgr7yoQj1zXNytXZamxuXJ3Jy9QhX93g96CTyMAR27VSZQQOkUZLMSt2IGTx8sGlX3aysHM2wVr2VmLPC2uDDgvBrsbsZAQYsQWpVUtR_NbDyxppJpqkNQLjJcN2tQkcGdqsSg5cfj1cNEVOFDgqKO-W66vORuH3lEE69zRktghBEfRb-8bLUsN-O3"
            alt="RAW SILK // ARCHIVE 01 Editorial"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale brightness-90 hover:brightness-100 transition-all duration-700"
          />
        </div>

        {/* Sensory Description */}
        <section className="py-6 border-b border-[#222222]">
          <p className="font-serif text-xl md:text-2xl italic leading-relaxed text-[#e5e2df] font-light">
            &ldquo;An exclusive, off-schedule pop-up runway showing the upcoming fall archive collection. Raw industrial layout, soundtracked by live experimental industrial noise music.&rdquo;
          </p>
        </section>

        {/* Location Unlock Countdown Module */}
        <section className="space-y-4">
          <div className="relative w-full aspect-video md:aspect-[2/1] border border-[#222222] bg-[#131312] overflow-hidden flex flex-col justify-center items-center">
            {/* Ambient visual overlay - pixel-mask simulated pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#c0cab5 1px, transparent 1px)",
                backgroundSize: "6px 6px"
              }}
            />

            {/* Simulated Blurred Map Graphic */}
            <div className="absolute inset-0 grayscale opacity-20 filter blur-sm pointer-events-none">
              <div className="absolute top-1/3 left-1/3 w-32 h-32 bg-[#4a5343] rounded-full blur-2xl" />
              <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-[#c0cab5] rounded-full blur-3xl" />
            </div>

            {/* Real Counter Box */}
            <div className="relative border-2 border-[#e5e2df] bg-[#0B0B0B] p-6 text-center max-w-xs w-full">
              <p className="text-[10px] tracking-[0.2em] text-[#8f9289] font-bold mb-3 uppercase">
                LOCATION UNLOCKS IN
              </p>
              <div className="text-xl md:text-2xl font-bold tracking-widest text-[#e5e2df]">
                {formatUnit(timeLeft.hours)}h : {formatUnit(timeLeft.minutes)}m : {formatUnit(timeLeft.seconds)}s
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center border-b border-[#222222] pb-4 text-xs">
            <span className="text-[#8f9289] tracking-widest uppercase font-bold">COORDINATES</span>
            <span className="text-[#e5e2df] tracking-wider font-bold">[ ENCRYPTED ]</span>
          </div>
        </section>

        {/* Tactical Metadata Grid */}
        <section className="grid grid-cols-2 gap-px bg-[#222222] border border-[#222222] text-xs">
          <div className="bg-[#0B0B0B] p-6 space-y-2">
            <p className="text-[#8f9289] tracking-widest uppercase font-bold">DATE</p>
            <p className="text-[#e5e2df] font-bold tracking-wider">NOV 24, 2024</p>
          </div>
          <div className="bg-[#0B0B0B] p-6 space-y-2">
            <p className="text-[#8f9289] tracking-widest uppercase font-bold">DOORS</p>
            <p className="text-[#e5e2df] font-bold tracking-wider">22:00 HRS</p>
          </div>
          <div className="bg-[#0B0B0B] p-6 col-span-2 space-y-2">
            <p className="text-[#8f9289] tracking-widest uppercase font-bold">DRESS CODE</p>
            <p className="text-[#c0cab5] font-bold tracking-wider">
              ARCHIVE SILHOUETTES / MONOCHROMATIC
            </p>
          </div>
        </section>
      </main>

      {/* Fixed Tactical Bottom Footer Action Bar */}
      <div className="fixed bottom-0 left-0 w-full p-6 bg-[#0B0B0B]/90 backdrop-blur-md border-t border-[#222222] z-50">
        <div className="max-w-2xl mx-auto">
          <button
            onClick={() => alert("Initiating token-key allocation request...")}
            className="w-full bg-[#4a5343] text-[#e5e2df] py-5 font-bold text-xs tracking-[0.2em] transition-all duration-300 hover:bg-[#e5e2df] hover:text-[#0b0b0b] active:scale-[0.98]"
          >
            SECURE ENTRY PASS
          </button>
        </div>
      </div>
    </div>
  );
}
