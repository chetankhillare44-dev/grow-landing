import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Main from "./components/Main";
import Footer from "./components/Footer";


export default function App() {
// theme state (useState) — passed down via props drilling
const [darkMode, setDarkMode] = useState(false);


// small UI state to demonstrate props drilling & callbacks
const [showSignupModal, setShowSignupModal] = useState(false);


const toggleTheme = () => setDarkMode((s) => !s);
const openSignup = () => setShowSignupModal(true);
const closeSignup = () => setShowSignupModal(false);


// sample features data (passed to Main)
const features = [
{
id: 1,
title: "Mutual Funds",
desc: "Curated mutual funds and SIPs for every goal.",
},
{
id: 2,
title: "Stocks",
desc: "Simple stock investing with easy-to-read charts.",
},
{
id: 3,
title: "ETFs & Gold",
desc: "Diversify with ETFs, gold and tax-efficient options.",
},
];


return (
<div className={darkMode ? "dark" : ""}>
<div className={`min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300`}>
<Navbar
brand="GrowX"
darkMode={darkMode}
toggleTheme={toggleTheme}
onGetStarted={openSignup}
/>


<Main
features={features}
darkMode={darkMode}
onGetStarted={openSignup}
/>


<Footer darkMode={darkMode} />


{/* Simple modal mockup to show prop-driven UI state (not a full accessible modal) */}
{showSignupModal && (
<div className="fixed inset-0 z-50 flex items-center justify-center">
<div className="absolute inset-0 bg-black/40" onClick={closeSignup}></div>
<div className="relative bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-xl p-6 w-[92%] max-w-lg shadow-2xl">
<div className="flex justify-between items-center mb-4">
<h3 className="text-lg font-semibold">Create your account</h3>
<button className="text-gray-500 hover:text-gray-700" onClick={closeSignup}>
✕
</button>
</div>
<p className="text-sm text-gray-600 dark:text-gray-300 mb-4">This is a demo signup modal (mock).</p>
<div className="flex gap-2">
<input className="flex-1 px-3 py-2 rounded-md border dark:border-gray-700 bg-gray-50 dark:bg-gray-900" placeholder="Email" />
<button className="px-4 py-2 rounded-md bg-green-600 text-white">Continue</button>
</div>
</div>
</div>
)}
</div>
</div>
);
}