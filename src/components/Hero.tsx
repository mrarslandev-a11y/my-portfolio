// src/components/Hero.tsx
import Image from "next/image"

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-4 bg-gray-50">
      {/* Profile photo */}
      <Image
        src="/arslan.jpg" // 👉 replace with your photo later
        alt="Arslan Ahmad"
        width={150}
        height={150}
        className="rounded-full border-4 border-purple-600 shadow-lg"
      />

      {/* Name */}
      <h1 className="mt-6 text-4xl font-bold text-gray-900">
        Arslan Ahmad
      </h1>

      {/* Tagline */}
      <h2 className="mt-2 text-xl text-purple-600 font-semibold">
        Bubble.io & WordPress Developer
      </h2>

      {/* Bio */}
      <p className="mt-4 max-w-xl text-gray-600">
        I’m a passionate Bubble.io and WordPress developer who enjoys creating modern, functional, and user-friendly websites. 
        When I’m not coding, I like exploring new tools, experimenting with design, and staying updated on the latest in web technology.
      </p>
    </section>
  )
}
