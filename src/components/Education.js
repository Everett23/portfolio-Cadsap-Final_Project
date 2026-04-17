const EDUCATION = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University of the Philippines",
    year: "2020 – 2024",
    description:
      "Focused on software engineering, data structures, and web development. Graduated with honors.",
    gpa: "3.8 / 4.0",
  },
  {
    degree: "Senior High School — STEM Strand",
    school: "Baguio City National High School",
    year: "2018 – 2020",
    description:
      "Completed the Science, Technology, Engineering, and Mathematics track with distinction.",
    gpa: "98 / 100",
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

export default function Education() {
  return (
    <section id="education">
      <SectionHeading title="Education" />
      <div className="space-y-6">
        {EDUCATION.map((item) => (
          <div
            key={item.degree}
            className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {item.degree}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium">{item.school}</p>
              </div>
              <div className="text-right shrink-0">
                <span className="inline-block text-sm bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full">
                  {item.year}
                </span>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">GPA: {item.gpa}</p>
              </div>
            </div>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
