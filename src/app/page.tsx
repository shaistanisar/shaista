"use client";

import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky blue-500 via-blue-600 to-green-500 px-6 py-10 text-white">
      
      {/* Header */}
      <div className="text-center mb-14">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide drop-shadow-lg">
          ✨ shaista<span className="text-pink-200">nisar</span> ✨
        </h1>
        <p className="mt-4 text-xl opacity-90 italic">
          AI Developer • Glassmorphism Design
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center mb-16">
        <div className="rounded-full bg-white/20 backdrop-blur-xl p-3 border border-white/30 shadow-2xl">
          <Image
            src="/ai-brain.png"
            alt="AI Brain"
            width={190}
            height={190}
            className="rounded-full"
          />
        </div>
      </div>

      {/* AI Glass Box */}
      <div className="max-w-3xl mx-auto bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 shadow-2xl mb-20">
        <h2 className="text-3xl font-bold mb-4 text-center">
          Artificial Intelligence
        </h2>
        <p className="text-center text-lg leading-relaxed opacity-90">
          Artificial Intelligence empowers machines to learn, think, and adapt.
          It enhances creativity, automates tasks, and shapes the future of
          technology in every field.
        </p>
      </div>

      {/* About Section */}
      <section className="mb-20">
        <h2 className="text-4xl font-bold text-center mb-12">
          AI in Today’s World
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="glass-card">
            <h3>Education</h3>
            <p>
              Smart learning systems help students grow with personalized
              content and instant feedback.
            </p>
          </div>

          <div className="glass-card">
            <h3>Healthcare</h3>
            <p>
              AI supports diagnosis, medical imaging, and better patient care.
            </p>
          </div>

          <div className="glass-card">
            <h3>Business</h3>
            <p>
              Automation, analytics, and AI-driven decisions boost productivity.
            </p>
          </div>

          <div className="glass-card">
            <h3>Creativity</h3>
            <p>
              AI generates designs, ideas, and content with artistic innovation.
            </p>
          </div>

        </div>
      </section>

      {/* Services */}
      <section>
        <h2 className="text-4xl font-bold text-center mb-12">
          Services
        </h2>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="glass-card text-center">
            <h3>AI Development</h3>
            <p>
              Intelligent solutions built with modern AI technologies.
            </p>
          </div>

          <div className="glass-card text-center">
            <h3>Web Development</h3>
            <p>
              Beautiful, responsive websites using Next.js & Tailwind CSS.
            </p>
          </div>

          <div className="glass-card text-center">
            <h3>Creative Innovation</h3>
            <p>
              Turning ideas into elegant and smart digital experiences.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <p className="text-center mt-20 text-lg italic opacity-80">
      🌸 Powered by AI ✨
      </p>
    </main>
  );
}