export default function AboutMe() {
  return (
    <section id="about" className="flex flex-col md:flex-row items-center gap-10">
      {/* Avatar placeholder */}
      <div className="w-36 h-36 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center text-5xl shrink-0">
        🧑‍💻
      </div>

      <div>
        <p className="text-sm font-medium text-blue-600 dark:text-blue-400 uppercase tracking-widest mb-2">
          Hello, I'm
        </p>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
          Your Name
        </h1>
        <p className="text-xl text-blue-600 dark:text-blue-400 font-medium mb-4">
          Full-Stack Developer & Designer
        </p>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl">
          I'm a passionate developer who loves building clean, user-friendly web
          applications. I enjoy turning complex problems into simple, beautiful
          solutions. When I'm not coding, you'll find me exploring new
          technologies or working on personal projects.
        </p>
        <div className="flex gap-3 mt-6">
          <a
            href="#contact"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors text-sm"
          >
            Get in touch
          </a>
          <a
            href="#experience"
            className="px-5 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg font-medium hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-sm"
          >
            View my work
          </a>
        </div>
      </div>
    </section>
  );
}
