// src/components/Projects.tsx
// The Projects section shows a grid of your work.
// Right now we’ll add placeholder cards.

export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A clean and modern personal site built with Next.js & Tailwind.",
      tech: ["Next.js", "Tailwind", "Vercel"],
      link: "#"
    },
    {
      title: "WordPress Business Site",
      description: "Custom WordPress theme for a small business.",
      tech: ["WordPress", "PHP", "Elementor"],
      link: "#"
    },
    {
      title: "Bubble.io App",
      description: "A no-code SaaS prototype built using Bubble.io.",
      tech: ["Bubble.io", "JavaScript"],
      link: "#"
    },
  ]

  return (
    <section className="py-16">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-10">
          Projects
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <p className="text-sm text-gray-500 mb-4">
                {project.tech.join(" • ")}
              </p>
              <a
                href={project.link}
                className="text-blue-600 hover:underline text-sm"
              >
                View Project →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
