// src/components/Contact.tsx
// Contact section with email, socials, and a simple form placeholder.

export default function Contact() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-6">
          Get in Touch
        </h2>
        <p className="text-gray-600 mb-8">
          I’d love to hear from you! Whether you want to discuss a project,
          collaboration, or just say hi — feel free to reach out.
        </p>

        {/* Contact Info */}
        <div className="space-y-2 mb-8">
          <p>
            📧{" "}
            <a
              href="mailto:mr.arslan.dev@gmail.com"
              className="text-blue-600 hover:underline"
            >
              mr.arslan.dev@gmail.com
            </a>
          </p>
          <p>
            💼{" "}
            <a
              href="https://www.linkedin.com/in/arslan-ahmad-4604a8285/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              LinkedIn
            </a>
          </p>
          <p>
            💬{" "}
            <a
              href="https://wa.me/923236942503"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              WhatsApp
            </a>
          </p>
        </div>

        {/* Contact Form (placeholder for now) */}
        <form className="bg-white shadow-md rounded-lg p-6 text-left">
          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700">Name</span>
            <input
              type="text"
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Your Name"
            />
          </label>
          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700">Email</span>
            <input
              type="email"
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="you@example.com"
            />
          </label>
          <label className="block mb-4">
            <span className="block text-sm font-medium text-gray-700">Message</span>
            <textarea
              rows={4}
              className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholder="Your message..."
            ></textarea>
          </label>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Send
          </button>
        </form>
      </div>
    </section>
  )
}
