"use client";

import { useState } from "react";
import { Sound } from "@/utils/sound";
import { ExternalLink, GitFork, Star, GitCommit, ThumbsUp, MessageSquare, Share2, Activity, Award } from "lucide-react";
import { GitHub, LinkedIn } from "@/components/icons";

export default function SocialIntegrations() {
  const [activeTab, setActiveTab] = useState<"github" | "linkedin">("github");

  const pinnedRepos = [
    { name: "SwipeX", desc: "AI semantic job discovery engine and parsing pipeline.", lang: "Python", stars: 45, forks: 12 },
    { name: "smart-city-traffic", desc: "Dynamic intersection congestion detection with YOLOv8.", lang: "Python", stars: 38, forks: 8 },
    { name: "fire-smoke-segmentation", desc: "Instance boundary isolation for early threat alerts.", lang: "PyTorch", stars: 29, forks: 5 }
  ];

  const gridCells = Array.from({ length: 364 }, () => {
    const val = Math.random();
    if (val < 0.28) return 0;
    if (val < 0.58) return 1;
    if (val < 0.85) return 2;
    return 3;
  });

  const linkedinPosts = [
    {
      date: "3 days ago",
      text: "Thrilled to share my latest computer vision research! Engineered an instance segmentation pipeline using YOLOv8-Seg that isolates fire boundaries under dense forest canopies. Running live at 60 FPS on edge. 🌲🔥 #MachineLearning #ComputerVision",
      likes: 124,
      comments: 18
    },
    {
      date: "1 week ago",
      text: "Just completed my technical internship at Edunet Foundation. Assembled classification networks analyzing environmental metrics. Big thanks to the mentors for the guidance. 🚀 #DeepLearning #Internship",
      likes: 98,
      comments: 11
    }
  ];

  return (
    <section id="socials" className="relative w-full py-32 px-6 md:px-12 overflow-hidden border-t border-primary/5 select-none">
      <div className="absolute inset-0 bg-[#02040a] pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[-10%] w-[35%] h-[35%] bg-primary/5 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col gap-12">
        {/* Title */}
        <div className="flex flex-col gap-4 text-center md:text-left">
          <div className="font-mono text-xs text-primary uppercase tracking-widest">// CLOUD NETWORK SYNC</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white">
            Live <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent text-glow-emerald">Network</span> Analytics
          </h2>
          <div className="w-20 h-[2px] bg-gradient-to-r from-primary to-accent self-center md:self-start mt-1" />
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-primary/10 font-mono text-xs">
          <button
            onClick={() => { Sound.playClick(); setActiveTab("github"); }}
            className={`px-6 py-3 uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "github" ? "text-primary border-primary font-bold text-glow" : "text-zinc-500 border-transparent hover:text-zinc-300"
            }`}
          >
            <GitHub className="w-4 h-4" />
            <span>GitHub Developer Stats</span>
          </button>
          <button
            onClick={() => { Sound.playClick(); setActiveTab("linkedin"); }}
            className={`px-6 py-3 uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "linkedin" ? "text-primary border-primary font-bold text-glow" : "text-zinc-500 border-transparent hover:text-zinc-300"
            }`}
          >
            <LinkedIn className="w-4 h-4" />
            <span>LinkedIn Activity Feed</span>
          </button>
        </div>

        {/* WORKSPACE CONTENT CONTAINER */}
        <div className="min-h-[350px]">
          
          {/* GITHUB WORKSPACE */}
          {activeTab === "github" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Contribution Matrix & Repos */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                
                {/* Contribution matrix box */}
                <div className="glass-panel rounded-xl p-5 border border-primary/15 flex flex-col gap-4 bg-primary/5">
                  <div className="flex justify-between items-center font-mono text-[10px] text-zinc-300">
                    <span className="flex items-center gap-2 font-bold">
                      <GitCommit className="w-4 h-4 text-primary" />
                      <span>3,412 Commits in the last 365 Days</span>
                    </span>
                    <span className="text-primary font-bold bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                      Streak: 124 Days Active
                    </span>
                  </div>

                  {/* Contributions grid */}
                  <div className="grid grid-flow-col grid-rows-7 gap-[3px] overflow-x-auto py-2">
                    {gridCells.map((val, idx) => (
                      <div
                        key={idx}
                        className={`w-[7px] h-[7px] rounded-[1px] transition-all hover:scale-150 cursor-crosshair ${
                          val === 0 ? "bg-zinc-900" :
                          val === 1 ? "bg-primary/25" :
                          val === 2 ? "bg-primary/65" :
                          "bg-primary shadow-[0_0_6px_rgba(0,255,102,0.8)]"
                        }`}
                        title={`Commits density node: ${val}`}
                        onMouseEnter={() => Sound.playHover()}
                      />
                    ))}
                  </div>

                  <div className="flex justify-between items-center font-mono text-[8px] text-zinc-500 border-t border-primary/10 pt-2">
                    <span>JANUARY — DECEMBER</span>
                    <div className="flex items-center gap-1.5">
                      <span>Less</span>
                      <div className="w-[7px] h-[7px] bg-zinc-900 rounded-[1px]" />
                      <div className="w-[7px] h-[7px] bg-primary/25 rounded-[1px]" />
                      <div className="w-[7px] h-[7px] bg-primary/65 rounded-[1px]" />
                      <div className="w-[7px] h-[7px] bg-primary rounded-[1px]" />
                      <span>More</span>
                    </div>
                  </div>
                </div>

                {/* Pinned Repositories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-[10px]">
                  {pinnedRepos.map((repo, i) => (
                    <div
                      key={i}
                      onMouseEnter={() => Sound.playHover()}
                      className="glass-panel glass-panel-hover rounded-xl p-4 border border-primary/10 flex flex-col justify-between min-h-[140px]"
                    >
                      <div className="flex flex-col gap-2">
                        <span className="text-white font-bold text-xs uppercase tracking-wider">{repo.name}</span>
                        <p className="text-zinc-400 font-sans text-[11px] leading-relaxed">{repo.desc}</p>
                      </div>
                      <div className="flex justify-between items-center text-zinc-500 pt-3 border-t border-primary/5">
                        <span className="flex items-center gap-1 text-primary">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {repo.lang}
                        </span>
                        <div className="flex gap-2.5">
                          <span className="flex items-center gap-0.5"><Star className="w-3 h-3 text-zinc-500" />{repo.stars}</span>
                          <span className="flex items-center gap-0.5"><GitFork className="w-3 h-3 text-zinc-500" />{repo.forks}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

              {/* Right Column: Top Languages HUD */}
              <div className="lg:col-span-4 flex flex-col gap-4 font-mono text-xs">
                <div className="glass-panel rounded-xl p-5 border border-primary/10 flex flex-col gap-4">
                  <span className="text-zinc-400 font-bold uppercase tracking-wider text-[10px] border-b border-primary/10 pb-2">
                    // LANG_ANALYTICS.xml
                  </span>
                  
                  {/* SVG Language Donut Chart */}
                  <div className="flex items-center justify-center py-3 relative">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="50" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="9" />
                      <circle
                        cx="64"
                        cy="64"
                        r="50"
                        fill="transparent"
                        stroke="#00ff66"
                        strokeWidth="9"
                        strokeDasharray={`${2 * Math.PI * 50}`}
                        strokeDashoffset={`${2 * Math.PI * 50 * (1 - 0.74)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-white">74%</span>
                      <span className="text-[8px] text-zinc-400 font-bold uppercase tracking-widest">Python</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 font-mono text-[10px]">
                    <div className="flex justify-between items-center text-zinc-300">
                      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary" />Python</span>
                      <span className="font-bold">74%</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-300">
                      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-sky-400" />TypeScript</span>
                      <span className="font-bold">15%</span>
                    </div>
                    <div className="flex justify-between items-center text-zinc-300">
                      <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-violet-400" />Java</span>
                      <span className="font-bold">11%</span>
                    </div>
                  </div>

                  <a
                    href="https://github.com/puruxai"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => Sound.playClick()}
                    className="w-full text-center bg-zinc-900 border border-zinc-800 hover:border-primary/30 hover:text-primary py-2.5 rounded flex items-center justify-center gap-2 transition-all font-bold text-[10px] uppercase tracking-wider mt-1 cursor-pointer"
                  >
                    <span>Inspect GitHub Profile</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          )}

          {/* LINKEDIN WORKSPACE */}
          {activeTab === "linkedin" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Feed */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                {linkedinPosts.map((post, idx) => (
                  <div
                    key={idx}
                    onMouseEnter={() => Sound.playHover()}
                    className="glass-panel rounded-xl p-5 border border-primary/10 flex flex-col gap-3 font-sans text-xs"
                  >
                    <div className="flex justify-between items-center border-b border-primary/5 pb-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-mono text-xs font-bold">P</div>
                        <div className="flex flex-col font-mono text-[9px]">
                          <span className="text-white font-bold text-[10px]">Purusottam Dash</span>
                          <span className="text-zinc-500 uppercase tracking-widest">AI/ML Engineer Student</span>
                        </div>
                      </div>
                      <span className="font-mono text-[9px] text-zinc-500">{post.date}</span>
                    </div>

                    <p className="text-zinc-300 leading-relaxed text-[11px] font-sans">{post.text}</p>

                    <div className="border-t border-primary/5 pt-3 mt-1 flex justify-between items-center font-mono text-[9px] text-zinc-500">
                      <div className="flex gap-4">
                        <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer" onClick={() => Sound.playClick()}>
                          <ThumbsUp className="w-3.5 h-3.5" />
                          <span>{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer" onClick={() => Sound.playClick()}>
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{post.comments}</span>
                        </button>
                      </div>
                      <button className="hover:text-primary transition-colors flex items-center gap-1 cursor-pointer" onClick={() => Sound.playClick()}>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>

              {/* Sidebar Profile Card */}
              <div className="lg:col-span-4 flex flex-col gap-4 font-mono text-xs">
                <div className="glass-panel rounded-xl p-5 border border-primary/15 flex flex-col gap-4">
                  <span className="text-zinc-400 font-bold uppercase tracking-wider text-[10px] border-b border-primary/10 pb-2">
                    // LINKEDIN_PROFILE.xml
                  </span>
                  <div className="flex flex-col gap-2.5 font-mono text-[10px] text-zinc-300">
                    <div className="flex justify-between">
                      <span>Connections:</span>
                      <span className="text-primary font-bold">500+</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Profile Standing:</span>
                      <span className="text-white">All-Star</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Location:</span>
                      <span className="text-white">India</span>
                    </div>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/purusottam-dash-b51a3a329"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => Sound.playClick()}
                    className="w-full text-center bg-zinc-900 border border-zinc-800 hover:border-primary/30 hover:text-primary py-2.5 rounded flex items-center justify-center gap-2 transition-all font-bold text-[10px] uppercase tracking-wider cursor-pointer"
                  >
                    <span>Connect on LinkedIn</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}
