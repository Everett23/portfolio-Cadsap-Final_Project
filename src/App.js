import { useState } from "react";
import AboutMe from "./components/AboutMe";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

const NAV_LINKS = ["About", "Education", "Experience", "Skills", "Contact"];

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-300">

        {/* Navbar */}
        <header className="sticky top-0 z-50 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
              My Portfolio
            </span>
            <nav className="hidden md:flex gap-6 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {link}
                </a>
              ))}
            </nav>
            <button
              onClick={() => setDark(!dark)}
              className="text-sm px-3 py-1.5 rounded-md border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {dark ? "Light mode" : "Dark mode"}
            </button>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-5xl mx-auto px-6 py-12 space-y-24">
          <AboutMe />
          <Education />
          <Experience />
          <Skills />
          <Contact />
        </main>

        <footer className="text-center py-8 text-sm text-gray-400 dark:text-gray-500 border-t border-gray-200 dark:border-gray-700">
          © {new Date().getFullYear()} My Portfolio. Built with React & Tailwind CSS.
        </footer>

      </div>
    </div>
  );
}
