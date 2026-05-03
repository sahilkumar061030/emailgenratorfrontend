import { useState } from "react";
import Navbar   from "../components/layout/Navbar";
import Footer   from "../components/layout/Footer";
import BackgroundEffects    from "../components/sections/BackgroundEffects";
import HeroSection          from "../components/sections/HeroSection";
import StatsSection         from "../components/sections/StatsSection";
import FeaturesSection      from "../components/sections/FeaturesSection";
import HowItWorksSection    from "../components/sections/HowItWorksSection";
import TestimonialsSection  from "../components/sections/TestimonialsSection";
import PricingSection       from "../components/sections/PricingSection";
import CTASection           from "../components/sections/CTASection";

// Generator
import EmailGenerator from "../components/generator/EmailGenerator";

// Theme
import { useTheme } from "../hooks/useTheme";

// ─── Home ─────────────────────────────────────────────────────────────────────
// Clean page shell — just compose sections, no logic lives here.
export default function Home() {
  const { dark, theme: t, vars, toggleTheme } = useTheme();
  const [genOpen, setGenOpen] = useState(false);

  return (
    <>
      {/* ── Global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&family=Syne:wght@400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html  { scroll-behavior: smooth; }
        body  { font-family: 'DM Sans', sans-serif; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
        section { scroll-margin-top: 80px; }
        select option { background: #0b1225; color: #f0f4ff; }

        ::-webkit-scrollbar       { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(99,120,255,0.2); border-radius: 2px; }

        @keyframes blink   { 0%,100%{opacity:1}  50%{opacity:0.4} }
        @keyframes spin    { to{transform:rotate(360deg)} }
        @keyframes fadeUp  { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
        @keyframes floatY  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes modalBgIn { from{opacity:0} to{opacity:1} }
        @keyframes modalIn   { from{opacity:0;transform:scale(0.92) translateY(20px)} to{opacity:1;transform:scale(1) translateY(0)} }

        .float-anim { animation: floatY 6s ease-in-out infinite; }

        .shimmer-hd {
          background: linear-gradient(90deg, var(--accent) 0%, var(--accent2) 40%, var(--accent) 80%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .accent-grad {
          background: linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Responsive nav visibility */
        @media (max-width: 767px) {
          .nav-desktop { display: none !important; }
          .nav-login   { display: none !important; }
          .hamburger   { display: flex !important; }
        }
        @media (min-width: 768px) {
          .hamburger { display: none !important; }
          .nav-login { display: block !important; }
        }
      `}</style>

      {/* ── Root container with CSS variables ── */}
      <div
        style={{
          ...vars,
          background: t.bg,
          color:      t.text,
          minHeight:  "100vh",
          transition: "background 0.4s, color 0.4s",
        }}
      >
        <BackgroundEffects dark={dark} />

        <Navbar
          dark={dark}
          onToggle={toggleTheme}
          onGenerate={() => setGenOpen(true)}
        />

        <HeroSection      onGenerate={() => setGenOpen(true)} />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <PricingSection   onGenerate={() => setGenOpen(true)} />
        <CTASection       onGenerate={() => setGenOpen(true)} />

        <Footer />

        {/* Email Generator Modal */}
        {genOpen && (
          <EmailGenerator
            dark={dark}
            onClose={() => setGenOpen(false)}
          />
        )}
      </div>
    </>
  );
}
