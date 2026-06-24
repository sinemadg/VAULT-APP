import React, { useState } from "react";
import { Bolt, Grid3X3, Search, User, Sparkles, Terminal } from "lucide-react";
import { SessionRelease, MoodResponse } from "../types";

interface VaultMemberDashboardProps {
  onGoBack: () => void;
  onViewArchive: () => void;
}

const SESSION_RELEASES: SessionRelease[] = [
  {
    id: "session-04",
    tag: "Ambient Techno",
    title: "KINETIC SHADOWS // Session 04",
    subtitle: "KINETIC SHADOWS // Session 04",
    description: "An immersive auditory journey exploring the boundaries of structural silence and mechanical pulse.",
    date: "12.06",
    time: "22:00",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCCCkZ7jOpKUd5UF33KEZc24L9qqsbyqXdCZDid2z9AeTIGUIiuKvEF7jAceTX3HiAvdBgYVVCEYzqfXHTaqwiAtrTWx5JxMKbUqnYRohO4w1Ot0q0pwS-vdUQpixu9HNthvg3FrIeJK3m4hu70qzezY-BgL2Pau6bfoZ_vTsGnHrJIMca-r0YBe460HOKRw3SzhLILa63JqqLI8BsjXWK5urqy62p2KmuPSQ-lyoCb1Ra1A2L8LeWmRcL2fNU1717c8MMkZxU0CQ",
    actionText: "ENTER"
  },
  {
    id: "archive-01",
    tag: "Avant-Garde Fashion",
    title: "RAW SILK // ARCHIVE 01",
    subtitle: "RAW SILK // ARCHIVE 01",
    description: "Curated exhibition of architectural garments, focusing on heavy textures and structural silhouettes.",
    date: "14.06",
    time: "19:30",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhtBljBURnyWtVOkwlGI6_P5TZcf7Gv6BBV5L-9oYZujjAOIDr6lO5_QgUyF5EE7dCM3ssaKHzr0CMLRc3hQTGruoPtooHav_bhxn3xvhhIBJ41h5xLuVa65_FyBzXV-6n0QT8FX24yjfOVnrZcbYcA94Mo4TbCmaWkcl2qa_gEvDepMdPuM2vjAgbQx5Z3Ria6HwctRe_ZtyJCs-aJX4mouHVHz66VZpk6lTS8AlI1x396IEaxp2Rka6QvGg28U_j_Gy5cdPzgg",
    actionText: "VIEW ARCHIVE"
  },
  {
    id: "session-05",
    tag: "Deep House",
    title: "ECHOES IN THE PENTHOUSE",
    subtitle: "ECHOES IN THE PENTHOUSE",
    description: "Private gathering at the monolith residence. High-fidelity acoustics and nocturnal vistas.",
    date: "15.06",
    time: "23:00",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCzQWAP8GGxR3tibLaImwSJXOBSy61lD-1XoYDal1H7aJbV3ztV06RO7MinFm-8Y2kZp1EOpGKMxzUV5K8ZMgPpkQ8okByNhkGbXJ-nTBPhcC6LBQgdfMUMmBVS1LXfiQDXYX42PlcirdWvzlV9ei1MrY0YbyC7wZtpT5e3CjPcM8D3nwpoMmllcQ_q-xplkR8trjR8xWSEa48kDiRwGVp6Dz78bnt2UHybvKaJDFO9rZNOTKIsW8YKSjmYQIMsTU4G3uIrCEdCUA",
    actionText: "RSVP"
  }
];

export default function VaultMemberDashboard({ onGoBack, onViewArchive }: VaultMemberDashboardProps) {
  const [moodInput, setMoodInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<MoodResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!moodInput.trim() || aiLoading) return;

    setAiLoading(true);
    setAiResponse(null);
    setErrorMessage("");

    try {
      const res = await fetch("/api/vibe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mood: moodInput }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Authentication or evaluation failure.");
      }

      const data: MoodResponse = await res.json();
      setAiResponse(data);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "VAULT Core was unreachable. Re-authenticating system...");
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#e5e2df] font-mono selection:bg-[#c0cab5] selection:text-[#131312] pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-[#131312] border-b-2 border-[#222222]">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            {/* Clickable material menu hamburger trigger */}
            <span
              className="material-symbols-outlined text-[#c0cab5] text-2xl cursor-pointer hover:text-[#e5e2df] transition-all duration-300"
              onClick={onGoBack}
            >
              menu
            </span>
            <h1 className="font-serif text-2xl font-bold tracking-tighter text-[#e5e2df] uppercase">VAULT</h1>
          </div>
          <div className="font-mono text-xs md:text-sm text-[#c0cab5] tracking-widest font-bold">
            MEMBER #042 // INVITES AVAILABLE: 1
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="pt-24 px-6 max-w-7xl mx-auto space-y-16">
        {/* Welcome / Header Section */}
        <section className="border-b border-[#222222] pb-8 space-y-2">
          <p className="text-xs text-[#c0cab5] uppercase tracking-[0.2em] font-bold">CURRENT ACCESS STATUS</p>
          <h2 className="font-serif text-3xl md:text-5xl font-light uppercase tracking-widest text-[#e5e2df]">
            SESSION RELEASES
          </h2>
        </section>

        {/* Event List (Brutalist Architecture) */}
        <section className="space-y-8">
          {SESSION_RELEASES.map((session, idx) => (
            <article
              key={session.id}
              className={`flex flex-col md:flex-row border border-[#222222] bg-[#131312] transition-all duration-300 ${
                activeArticleId === session.id ? "border-[#c0cab5]" : "hover:border-[#333333]"
              }`}
              onMouseEnter={() => setActiveArticleId(session.id)}
              onMouseLeave={() => setActiveArticleId(null)}
            >
              {/* Flush Image Column */}
              <div className="w-full md:w-2/5 h-64 md:h-auto min-h-[250px] relative overflow-hidden border-b md:border-b-0 md:border-r border-[#222222]">
                <img
                  src={session.imageUrl}
                  alt={session.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:scale-105 transition-all duration-700"
                />
                <div className="absolute top-4 left-4 bg-[#1b1c1a]/95 border border-[#222222] px-3 py-1 text-[10px] uppercase font-bold tracking-widest text-[#c0cab5]">
                  [ {session.tag} ]
                </div>
              </div>

              {/* Text / Data Column */}
              <div className="w-full md:w-3/5 p-6 md:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <h3 className="font-serif text-xl md:text-2xl font-light tracking-widest text-[#e5e2df] uppercase">
                    {session.title}
                  </h3>
                  <p className="text-sm text-[#c5c7be]/80 leading-relaxed max-w-xl font-mono">
                    {session.description}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-[#1b1c1a]">
                  <div className="font-mono text-xs md:text-sm text-[#c0cab5] tracking-widest">
                    DATE: {session.date} // {session.time}
                  </div>
                  {session.actionText === "VIEW ARCHIVE" ? (
                    <button
                      onClick={onViewArchive}
                      className="px-6 py-3 bg-[#4a5343] text-[#e5e2df] font-bold tracking-widest text-xs uppercase hover:bg-[#e5e2df] hover:text-[#0b0b0b] transition-all duration-300"
                    >
                      VIEW ARCHIVE
                    </button>
                  ) : (
                    <button
                      onClick={() => alert(`Initiating direct transmission to ${session.title}...`)}
                      className="px-6 py-3 bg-transparent border border-[#4a5343] text-[#c0cab5] font-bold tracking-widest text-xs uppercase hover:bg-[#4a5343] hover:text-[#e5e2df] transition-all duration-300"
                    >
                      {session.actionText}
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* AI Vibe-Finder Terminal Portal */}
        <section className="border border-[#222222] bg-[#131312] p-6 md:p-8 relative">
          <div className="absolute top-0 right-0 p-3 flex items-center gap-2 text-[10px] text-[#4a5343]">
            <Terminal className="w-3.5 h-3.5 animate-pulse text-[#c0cab5]" />
            <span className="tracking-widest font-bold">CORE INTELLIGENCE V3.5</span>
          </div>

          <div className="space-y-6 max-w-3xl">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold text-[#c0cab5] tracking-widest uppercase">
                <Sparkles className="w-3 h-3 text-[#c0cab5]" /> AI VIBE-FINDER
              </span>
              <h3 className="font-serif text-xl uppercase tracking-widest text-[#e5e2df]">
                Describe your mood to find a hidden space...
              </h3>
              <p className="text-xs text-[#c5c7be]/60 uppercase tracking-wider">
                Our neural core analyzes tactile keywords to grant custom clearances and secret silo coordinates.
              </p>
            </div>

            <form onSubmit={handleAskAI} className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                value={moodInput}
                onChange={(e) => setMoodInput(e.target.value)}
                placeholder="E.g., Somber concrete textures, minimalist industrial rain, analog basslines..."
                className="flex-grow bg-[#0b0b0b] border border-[#222222] focus:border-[#c0cab5] px-4 py-4 text-xs md:text-sm font-mono text-[#e5e2df] placeholder:text-[#353533] focus:outline-none focus:ring-0"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="bg-[#4a5343] hover:bg-[#e5e2df] hover:text-[#0b0b0b] px-8 py-4 font-bold text-xs tracking-widest uppercase text-[#e5e2df] transition-colors duration-300 disabled:opacity-50"
              >
                {aiLoading ? "ANALYZING..." : "ASK AI"}
              </button>
            </form>

            {/* AI Response Display Terminal */}
            {aiLoading && (
              <div className="border border-[#c0cab5] bg-[#0b0b0b] p-6 space-y-2 animate-pulse">
                <p className="text-xs text-[#c0cab5] font-bold tracking-widest font-mono">
                  &gt; CONNECTING SECURE NEURAL CHANNELS...
                </p>
                <p className="text-[11px] text-[#8f9289] font-mono">
                  &gt; RUNNING FREQUENCY DECONVOLUTION ON RAW MOOD IMPULSES
                </p>
                <div className="h-1 bg-[#222222] overflow-hidden">
                  <div className="h-full bg-[#c0cab5] w-1/3 animate-infinite-slide" />
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="border border-[#ffb4ab] bg-[#1a1c1a] p-4 text-xs font-mono text-[#ffb4ab] uppercase tracking-wider">
                &gt; SYSTEM ERROR: {errorMessage}
              </div>
            )}

            {aiResponse && (
              <div className="border-2 border-[#c0cab5] bg-[#0b0b0b] p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-[#222222] pb-2">
                  <span className="text-xs text-[#c0cab5] font-bold tracking-widest uppercase">
                    &gt; ACCESS CLEARANCE RECORDED
                  </span>
                  <span className="text-[10px] text-[#8f9289]">STATUS: VERIFIED</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                  <div className="space-y-3">
                    <div>
                      <p className="text-[#8f9289] text-[10px] tracking-widest uppercase font-bold">
                        INTERPRETED VIBE
                      </p>
                      <p className="text-[#e5e2df] font-serif italic text-sm mt-1">
                        &ldquo;{aiResponse.vibe}&rdquo;
                      </p>
                    </div>
                    <div>
                      <p className="text-[#8f9289] text-[10px] tracking-widest uppercase font-bold">
                        RECOMMENDED EXCLUSIVE INSTALLATION
                      </p>
                      <p className="text-[#c5c7be] mt-1 font-mono font-medium">
                        {aiResponse.recommendation}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3 border-t md:border-t-0 md:border-l border-[#222222] pt-4 md:pt-0 md:pl-6">
                    <div>
                      <p className="text-[#8f9289] text-[10px] tracking-widest uppercase font-bold">
                        SUBTERRANEAN COORDINATES
                      </p>
                      <p className="text-[#c0cab5] mt-1 font-mono font-bold tracking-wider">
                        {aiResponse.secretCoordinates}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#8f9289] text-[10px] tracking-widest uppercase font-bold">
                        UNIQUE PASSCODE KEY
                      </p>
                      <p className="inline-block mt-2 px-3 py-1 border border-[#c0cab5] text-[#c0cab5] bg-[#4a5343]/10 font-mono tracking-widest font-bold">
                        {aiResponse.passcode}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Bottom Navigation for Mobile Screens */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 bg-[#131312] border-t-2 border-[#222222] md:hidden">
        <button className="flex flex-col items-center justify-center bg-[#c0cab5] text-[#131312] p-2 aspect-square w-12 hover:opacity-90">
          <Grid3X3 className="w-5 h-5" />
        </button>
        <button className="flex flex-col items-center justify-center text-[#8f9289] hover:text-[#e5e2df] p-2 aspect-square w-12 transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="flex flex-col items-center justify-center text-[#8f9289] hover:text-[#e5e2df] p-2 aspect-square w-12 transition-colors">
          <Bolt className="w-5 h-5" />
        </button>
        <button className="flex flex-col items-center justify-center text-[#8f9289] hover:text-[#e5e2df] p-2 aspect-square w-12 transition-colors">
          <User className="w-5 h-5" />
        </button>
      </nav>

      {/* Footer for Desktop */}
      <footer className="hidden md:flex flex-col md:flex-row justify-between items-center p-8 w-full gap-4 bg-[#131312] border-t border-[#222222] mt-24">
        <div className="text-[11px] tracking-[0.2em] text-[#c0cab5] font-bold">
          ©2026 VAULT MONOLITH
        </div>
        <div className="flex gap-8 font-mono text-[11px] tracking-wider">
          <a href="#vibe-finder" className="text-[#8f9289] hover:text-[#e5e2df] transition-colors">
            AI VIBE-FINDER
          </a>
          <a href="#access" className="text-[#8f9289] hover:text-[#e5e2df] transition-colors">
            ACCESS
          </a>
          <a href="#terms" className="text-[#8f9289] hover:text-[#e5e2df] transition-colors">
            TERMS
          </a>
        </div>
      </footer>
    </div>
  );
}
