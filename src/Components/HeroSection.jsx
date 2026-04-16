import React from "react";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";
import { useNavigate } from "react-router-dom";

export default function HeroSection() {

  const navigate = useNavigate();

  return (
    <section className="w-full min-h-screen bg-background text-text-primary flex items-center justify-center px-6">

      <div className="max-w-3xl text-center space-y-8">

        {/* Top Label */}
        <div className="text-xs uppercase tracking-[0.2em] text-text-muted">
          KumbhAI • AI-Powered Public Safety System
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Reuniting People
          <br />
          <span className="text-primary">
            in Crowds of Millions
          </span>
        </h1>

        {/* Subtext */}
        <p className="text-text-secondary text-lg leading-relaxed">
          KumbhAI uses real-time AI to identify lost individuals and belongings
          through facial recognition, clothing analysis, and intelligent matching —
          enabling faster response, improved coordination, and safer crowd management.
        </p>

        <div className="flex justify-center gap-4 pt-4">
          <PrimaryButton onClick={ () => {
            navigate("/lost")
          }}>
            Report Missing
          </PrimaryButton>

          <SecondaryButton onClick={ () => {
            navigate("/find")
          }}>
            Find your item
          </SecondaryButton>
        </div>

        <div className="pt-8">
          <div className="w-24 h-[2px] bg-primary mx-auto opacity-60"></div>
        </div>

        {/* Supporting Points */}
        <div className="flex justify-center gap-8 text-sm text-text-muted pt-4">
          <span>Real-Time AI Matching</span>
          <span>Faster Response</span>
          <span>Safer Crowd Control</span>
        </div>

      </div>
    </section>
  );
}