import React, { useState } from "react";
import TradingChart from "./TradingChart";

// Reusable Feature Card
const FeatureCard = ({ title, desc }) => (
  <div className="p-6 bg-white/90 dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
    <h4 className="text-lg font-semibold mb-2 text-emerald-600">{title}</h4>
    <p className="text-sm text-gray-600 dark:text-gray-300">{desc}</p>
  </div>
);

const Main = ({ darkMode, onGetStarted }) => {
  const [features] = useState([
    {
      id: 1,
      title: "Zero Commission Investing",
      desc: "Buy and sell stocks without any hidden charges or extra fees.",
    },
    {
      id: 2,
      title: "Trusted by Millions",
      desc: "Over 10M+ investors trust GrowX for secure, reliable trading.",
    },
    {
      id: 3,
      title: "Powerful Analytics",
      desc: "Track and manage your portfolio with live insights and charts.",
    },
  ]);

  return (
    <main
      className={`transition-all duration-500 ${
        darkMode ? "bg-gray-950 text-white" : "bg-white text-gray-900"
      }`}
    >
      {/* HERO SECTION */}
      <section
        className={`relative text-center py-28 px-6 md:px-0 overflow-hidden ${
          darkMode
            ? "bg-gradient-to-br from-gray-900 via-emerald-900 to-gray-800"
            : "bg-gradient-to-br from-emerald-100 via-white to-blue-50"
        }`}
      >
        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Grow your wealth <span className="text-emerald-500">smartly</span>
          </h1>
          <p
            className={`text-lg md:text-xl mb-8 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            Invest confidently in stocks, mutual funds, and ETFs — all in one
            intuitive platform.
          </p>
          <button
            onClick={onGetStarted}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-lg transition-transform transform hover:scale-105"
          >
            Get Started
          </button>
        </div>
        <section className="container mx-auto px-6 py-16">
          <h3 className="text-3xl font-bold text-center mb-10">
            Market Snapshot
          </h3>
          <TradingChart darkMode={darkMode} />
        </section>
        {/* Decorative Vector Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg
            className="relative block w-full h-[120px]"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,32 C360,120 1080,0 1440,64 L1440 120 L0 120 Z"
              fill={darkMode ? "#0f1720" : "#ffffff"}
            />
          </svg>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className={`container mx-auto px-6 py-20 ${
          darkMode ? "bg-gray-950" : "bg-gray-50"
        }`}
      >
        <h3
          className={`text-3xl font-bold mb-10 text-center ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Why choose GrowX?
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f) => (
            <FeatureCard key={f.id} title={f.title} desc={f.desc} />
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section
        className={`py-16 px-6 text-center ${
          darkMode
            ? "bg-gradient-to-r from-emerald-900 to-gray-900"
            : "bg-gradient-to-r from-emerald-500 to-green-600 text-white"
        }`}
      >
        <h4 className="text-3xl font-bold mb-4">
          Ready to start investing with GrowX?
        </h4>
        <p
          className={`text-sm mb-6 ${
            darkMode ? "text-gray-300" : "text-emerald-50"
          }`}
        >
          Open an account in minutes and begin your journey to financial
          freedom.
        </p>
        <button
          onClick={onGetStarted}
          className={`px-8 py-3 rounded-lg font-semibold shadow-md transition-transform transform hover:scale-105 ${
            darkMode
              ? "bg-emerald-600 hover:bg-emerald-700 text-white"
              : "bg-white text-emerald-600 hover:bg-gray-100"
          }`}
        >
          Create Account
        </button>
      </section>
    </main>
  );
};

export default Main;
