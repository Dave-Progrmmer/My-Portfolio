import React from 'react'
import RevealOnScroll from '../RevealOnScroll';
const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio to showcase my technical skills and project accomplishments. Built with React and Tailwind CSS, deployed on Netlify.",
    tech: ["React", "Tailwind CSS", "Netlify"],
    link: "https://your-portfolio-link.com",
    github: "https://github.com/yourusername/portfolio",
  },
  {
    title: "Task Manager App",
    description:
      "A full-stack web application for managing tasks with user authentication, CRUD operations, and responsive UI.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    link: "",
    github: "https://github.com/yourusername/task-manager",
  },
  {
    title: "Blog Platform",
    description:
      "A blogging platform with user accounts, post creation, and comments. Features RESTful API and JWT authentication.",
    tech: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
    link: "",
    github: "https://github.com/yourusername/blog-platform",
  },
  {
    title: "Open Source Contributions",
    description:
      "Contributed to several open source projects, resolving issues, adding features, and improving documentation.",
    tech: ["JavaScript", "React", "Node.js"],
    link: "https://github.com/yourusername?tab=overview&from=2024-01-01&to=2024-12-31",
    github: "",
  },
];

const Projects = () => {
  return (
    <section id='projects' className='min-h-screen flex items-center py-20'>
        <RevealOnScroll>
      <div className='max-w-5xl mx-auto px-4 w-full'>
        <h2 className="text-3xl font-bold mb-10 bg-gradient-to-r from-violet-800 to-purple-500 bg-clip-text text-transparent text-center">
          Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-white/10 p-6 bg-gradient-to-br from-black/60 to-violet-950/30 hover:-translate-y-1 transition-all shadow-lg flex flex-col"
            >
              <h3 className="text-xl font-bold mb-2 text-violet-300">{project.title}</h3>
              <p className="text-gray-300 mb-4 flex-1">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-violet-600/80 text-white py-1 px-3 rounded-full text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex space-x-4 mt-auto">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-violet-400 hover:text-violet-200 underline text-sm"
                  >
                    Live Demo
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-200 underline text-sm"
                  >
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      </RevealOnScroll>
    </section>
  )
}

export default Projects