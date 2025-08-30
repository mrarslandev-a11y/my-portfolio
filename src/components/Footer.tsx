// src/components/Footer.tsx
export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 mt-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <p className="mb-2">
          © {new Date().getFullYear()} Arslan Ahmad. All rights reserved.
        </p>
        <p className="space-x-4">
          <a
            href="mailto:mr.arslan.dev@gmail.com"
            className="hover:text-white"
          >
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/arslan-ahmad-4604a8285/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://wa.me/923236942503"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white"
          >
            WhatsApp
          </a>
        </p>
      </div>
    </footer>
  )
}
