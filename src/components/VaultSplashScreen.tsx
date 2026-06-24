import React, { useState, useEffect } from "react";
import { Lock } from "lucide-react";

interface VaultSplashScreenProps {
  onValidate: () => void;
}

export default function VaultSplashScreen({ onValidate }: VaultSplashScreenProps) {
  const [accessCode, setAccessCode] = useState("");
  const [isValidating, setIsValidating] = useState(false);
  const [statusText, setStatusText] = useState("VALIDATE");
  const [errorMessage, setErrorMessage] = useState("");

  const handleValidate = () => {
    if (isValidating) return;
    setIsValidating(true);
    setErrorMessage("");
    setStatusText("DECRYPTING KEY...");

    setTimeout(() => {
      setStatusText("AUTHORIZING...");
      setTimeout(() => {
        setStatusText("ACCESS GRANTED");
        setTimeout(() => {
          onValidate();
          setIsValidating(false);
          setStatusText("VALIDATE");
        }, 600);
      }, 800);
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleValidate();
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#e5e2df] flex flex-col justify-between p-6 font-mono selection:bg-[#c0cab5] selection:text-[#131312] relative overflow-hidden">
      {/* Top AppBar (Identity Anchor) */}
      <header className="flex items-center justify-between h-16 w-full max-w-7xl mx-auto border-b border-[#222222] px-2 md:px-6">
        <div className="flex items-center gap-3">
          <Lock className="w-5 h-5 text-[#c0cab5]" />
          <span className="font-serif text-xl md:text-2xl font-bold tracking-tight text-[#e5e2df]">VAULT</span>
        </div>
        <div className="text-[10px] text-[#8f9289] tracking-widest hidden md:block">
          STATUS // RESTRICTED DIRECTORY
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center px-4 relative z-10 my-12">
        {/* Central Access Card */}
        <div className="w-full max-w-md bg-[#131312] border border-[#222222] p-8 md:p-12 relative">
          {/* Accent corner line indicators to give a structural/tactical blueprints feel */}
          <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#c0cab5]" />
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#c0cab5]" />
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#c0cab5]" />
          <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#c0cab5]" />

          <div className="flex flex-col gap-8">
            {/* Heading Group */}
            <div className="space-y-3">
              <h1 className="font-serif text-2xl md:text-3xl text-[#e5e2df] uppercase font-light tracking-widest">
                UNLOCK ACCESS CODE
              </h1>
              <p className="text-xs text-[#c5c7be]/60 uppercase tracking-widest leading-relaxed">
                Enter your unique member invitation key to proceed.
              </p>
            </div>

            {/* Input Field */}
            <div className="relative border-b-2 border-[#222222] focus-within:border-[#e5e2df] pb-2 transition-all duration-300">
              <div className="flex items-center">
                <input
                  id="access-code"
                  type="text"
                  autoComplete="off"
                  value={accessCode}
                  disabled={isValidating}
                  onChange={(e) => setAccessCode(e.target.value.toUpperCase())}
                  onKeyDown={handleKeyDown}
                  placeholder="•••• •••• ••••"
                  className="bg-transparent border-none p-0 m-0 w-full font-mono text-lg md:text-xl text-[#e5e2df] placeholder:text-[#353533] uppercase tracking-[0.3em] focus:outline-none focus:ring-0"
                />
                <span className="w-2.5 h-6 bg-[#e5e2df] animate-blink ml-1" />
              </div>
            </div>

            {/* Action Button */}
            <button
              id="validate-btn"
              onClick={handleValidate}
              disabled={isValidating}
              className={`w-full py-5 text-center font-bold tracking-[0.15em] text-xs transition-all duration-300 ${
                isValidating
                  ? "bg-[#1b1c1a] text-[#8f9289] cursor-not-allowed border border-[#333333]"
                  : "bg-[#4a5343] text-[#e5e2df] hover:bg-[#e5e2df] hover:text-[#0b0b0b] cursor-pointer"
              }`}
            >
              {statusText}
            </button>

            {errorMessage && (
              <p className="text-[#ffb4ab] text-xs uppercase tracking-wider text-center">
                {errorMessage}
              </p>
            )}
          </div>
        </div>
      </main>

      {/* Footer (The Bottom Anchor) */}
      <footer className="w-full max-w-7xl mx-auto flex flex-col items-center gap-6 py-8 border-t border-[#222222] px-2">
        <nav className="flex gap-8 md:gap-12 text-[11px] tracking-[0.15em] font-bold">
          <a
            href="#membership"
            className="text-[#c5c7be] hover:text-[#c0cab5] transition-colors uppercase cursor-pointer"
          >
            APPLY FOR MEMBERSHIP
          </a>
          <a
            href="#support"
            className="text-[#c5c7be] hover:text-[#c0cab5] transition-colors uppercase cursor-pointer"
          >
            TECHNICAL SUPPORT
          </a>
        </nav>
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-[#353533] tracking-[0.2em] uppercase">
            [ VAULT INTERFACE V1.0.4 // RESTRICTED ]
          </span>
          <div className="w-16 h-[1px] bg-[#454841] mt-1" />
        </div>
      </footer>
    </div>
  );
}
