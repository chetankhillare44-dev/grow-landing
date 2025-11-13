import React from "react";


const Navbar = ({ brand = "GrowX", darkMode, toggleTheme, onGetStarted }) => {
return (
<header className={`w-full sticky top-0 z-40 backdrop-blur-sm transition-colors duration-300 ${darkMode ? "bg-gray-900/60" : "bg-white/60"}`}>
<div className="container mx-auto px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white bg-gradient-to-br from-green-400 to-emerald-600 shadow">G</div>
<div>
<div className={`font-semibold ${darkMode ? "text-gray-100" : "text-gray-900"}`}>{brand}</div>
<div className={`text-xs ${darkMode ? "text-gray-300" : "text-gray-500"}`}>Invest smart</div>
</div>
</div>


<nav className="hidden md:flex gap-6 items-center text-sm">
<a href="#features" className={`hover:text-emerald-600 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>Products</a>
<a href="#how" className={`hover:text-emerald-600 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>How it works</a>
<a href="#pricing" className={`hover:text-emerald-600 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>Pricing</a>
<a href="#learn" className={`hover:text-emerald-600 ${darkMode ? "text-gray-200" : "text-gray-700"}`}>Learn</a>
</nav>


<div className="flex items-center gap-3">
<button
onClick={toggleTheme}
className={`px-3 py-2 rounded-lg border ${darkMode ? "border-gray-700 text-gray-200" : "border-gray-200 text-gray-700"} hidden sm:inline-flex`}
aria-label="Toggle theme"
>
{darkMode ? "Light" : "Dark"}
</button>


<button
onClick={onGetStarted}
className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium"
>
Get Started
</button>


{/* simple mobile menu icon (for completeness) */}
<button className={`ml-2 md:hidden p-2 rounded-md ${darkMode ? "text-gray-200" : "text-gray-700"}`} aria-label="open menu">
☰
</button>
</div>
</div>
</header>
);
};


export default Navbar;