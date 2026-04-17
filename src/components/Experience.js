const EXPERIENCES = [
  {
    role: "Frontend Developer Intern",
    company: "Tech Startup PH",
    period: "Jun 2023 – Dec 2023",
    location: "Baguio City, PH (Hybrid)",
    bullets: [
      "Built and maintained React components for a customer-facing dashboard used by 500+ users.",
      "Collaborated with the design team to implement responsive layouts using Tailwind CSS.",
      "Reduced page load time by 30% through code splitting and lazy loading.",
    ],
  },
  {
    role: "Freelance Web Developer",
    company: "Self-employed",
    period: "Jan 2022 – Present",
    location: "Remote",
    bullets: [
      "Designed and developed 10+ websites for local small businesses and NGOs.",
      "Delivered projects on time using agile workflows and regular client check-ins.",
      "Stack: React, Next.js, Tailwind CSS, Firebase.",
    ],
  },
];

function SectionHeading({ title }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h2>
      <div className="mt-2 h-1 w-12 bg-blue-600 rounded-full" />
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <SectionHeading title="Experience" />
      <div className="relative border-l-2 border-blue-200 dark:border-blue-800 pl-8 space-y-10">
        {EXPERIENCES.map((exp) => (
          <div key={exp.role} className="relative">
            {/* Timeline dot */}
            <span className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-blue-600 border-2 border-white dark:border-gray-900" />

            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{exp.location}</p>
                </div>
                <span className="inline-block text-sm bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full h-fit">
                  {exp.period}
                </span>
              </div>
              <ul className="space-y-2">
                {exp.bullets.map((b) => (
                  <li key={b} className="flex gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
