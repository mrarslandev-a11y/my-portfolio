// src/components/About.tsx
// The About section gives visitors a short intro about you.

export default function About() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
          About Me
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed">
          I’m <span className="font-semibold">Arslan Ahmad</span>, a passionate
          Bubble.io and WordPress developer. I enjoy building{" "}
          <span className="font-medium">clean, modern, and scalable websites</span>{" "}
          that help businesses and individuals stand out online. Beyond coding,
          I’m curious about design, problem-solving, and learning new tech to
          keep improving my craft.
        </p>
      </div>
    </section>
  )
}
