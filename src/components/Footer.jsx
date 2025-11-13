import React from "react";


const Footer = ({ darkMode }) => {
return (
<footer className={`pt-10 pb-12 ${darkMode ? "bg-gray-900" : "bg-white"}`}>
<div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
<div>
<div className="flex items-center gap-3">
<div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold">G</div>
<div>
<div className={`font-semibold ${darkMode ? "text-white" : "text-gray-900"}`}>GrowX</div>
<div className={`text-sm ${darkMode ? "text-gray-300" : "text-gray-500"}`}>Invest smartly, invest simply.</div>
</div>
</div>
</div>


<div className="flex gap-10 md:justify-center">
<div>
<div className={`font-medium mb-2 ${darkMode ? "text-gray-200" : "text-gray-800"}`}>Product</div>
<ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
<li>Mutual Funds</li>
<li>Stocks</li>
<li>Gold</li>
</ul>
</div>


<div>
<div className={`font-medium mb-2 ${darkMode ? "text-gray-200" : "text-gray-800"}`}>Company</div>
<ul className="text-sm text-gray-500 dark:text-gray-400 space-y-2">
<li>About</li>
<li>Careers</li>
<li>Help</li>
</ul>
</div>
</div>


<div className="text-sm text-gray-500 dark:text-gray-400">
<div className={`mb-2 ${darkMode ? "text-gray-200" : "text-gray-800"}`}>Contact</div>
<div>Email: support@growx.demo</div>
<div className="mt-4">© {new Date().getFullYear()} GrowX — Demo landing</div>
</div>
</div>
</footer>
);
};


export default Footer;