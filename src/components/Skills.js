const SKILL_CATEGORIES = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "Firebase", "REST APIs", "PostgreSQL"],
  },
  {
    category: "Tools & workflow",
    skills: ["Git & GitHub", "Figma", "VS Code", "Vercel", "Netlify", "Agile / Scrum"],
  },
  {
    category: "Soft skills",
    skills: ["Communication", "Problem solving", "Team collaboration", "Time management"],
  },
];

const CATEGORY_COLORS = {
  Frontend: "bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  Backend: "bg-teal-50 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300",
  "Tools & workflow": "bg-purple-50 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  "Soft skills": "bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

function SectionHeading({ title }) {
  return (
    <div className="mb-10">
      <h2 className="text-3xl font-bold text-gray-900 dark:text-white">{title}</h2>
      <div className="mt-2 h-1 w-12 bg-blue-600 rounded-full" />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <SectionHeading title="Skills" />
      <div className="grid md:grid-cols-2 gap-6">
        {SKILL_CATEGORIES.map(({ category, skills }) => (
          <div
            key={category}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6"
          >
            <h3 className="text-base font-semibold text-gray-900 dark:text-white mb-4">
              {category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className={`text-sm px-3 py-1 rounded-full font-medium ${CATEGORY_COLORS[category]}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
