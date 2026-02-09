import { useState } from "react";
import ConstellationBackground from "../components/ConstellationBackground";
import SkillGraphBackground from "../components/SkillGraphBackground";

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false);

  return (
    <div className="min-h-screen relative bg-[#0B0E14] overflow-hidden">

      {/* ⭐ Base Layer — Constellation */}
      <div className="absolute inset-0 z-0">
        <ConstellationBackground />
      </div>

      {/* 🧠 Middle Layer — Skill Graph */}
      <div className="absolute inset-0 z-[1]">
        <SkillGraphBackground />
      </div>

      {/* 💎 Top Layer — Auth Card */}
      <div className="relative z-10 flex items-center justify-center min-h-screen text-white">
        <div className="p-[2px] rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_40px_rgba(0,242,255,0.5)]">
          <div className="w-[420px] p-10 bg-[#0B0E14]/90 backdrop-blur-2xl rounded-3xl">

            <h2 className="text-3xl font-semibold mb-8 text-center">
              {isSignup ? "Start Your Skill Journey" : "Connect to Your Skill Network"}
            </h2>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full mb-4 p-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#00F2FF] outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full mb-4 p-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#00F2FF] outline-none"
            />

            {isSignup && (
              <input
                type="text"
                placeholder="Security Answer"
                className="w-full mb-4 p-3 rounded-lg bg-white/5 border border-white/10 focus:border-[#00F2FF] outline-none"
              />
            )}

            <button className="w-full bg-[#00F2FF] text-black font-semibold p-3 rounded-lg shadow-[0_0_15px_rgba(0,242,255,0.6)] hover:scale-[1.02] transition">
              {isSignup ? "Create Account" : "Login"}
            </button>

            <p className="mt-6 text-sm text-center text-slate-400">
              {isSignup ? "Already mapped your skills?" : "New to ForgeX?"}{" "}
              <span
                className="text-[#00F2FF] cursor-pointer hover:underline"
                onClick={() => setIsSignup(!isSignup)}
              >
                {isSignup ? "Login" : "Create an Account"}
              </span>
            </p>

          </div>
        </div>
      </div>

    </div>
  );
}