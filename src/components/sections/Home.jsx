import React from 'react';
import RevealOnScroll from '../RevealOnScroll';
const Home = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
        <RevealOnScroll>
      <div className="text-center z-10 px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-violet-500 via-purple-400 to-violet-300 bg-clip-text text-transparent leading-tight">
          Hi, I&apos;m Dave
        </h1>
        <p className="text-violet-300 text-xl mb-8 max-w-lg mx-auto">
          I&apos;m a passionate software developer with a love for building elegant and efficient solutions. I enjoy working across the stack, from crafting intuitive user interfaces to architecting robust backend systems. My goal is to create impactful applications that make a difference, and I&apos;m always eager to learn new technologies and take on exciting challenges.
        </p>
        <div className="flex justify-center space-x-4">
          <a
            href="#projects"
            className="bg-violet-600 text-purple-100 py-3 px-6 rounded font-medium relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-transform duration-200 hover:bg-purple-500"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="border border-purple-400 text-violet-300 py-3 px-6 rounded font-medium transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] hover:bg-violet-700 hover:text-purple-100"
          >
            Contact Me
          </a>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  );
};

export default Home;