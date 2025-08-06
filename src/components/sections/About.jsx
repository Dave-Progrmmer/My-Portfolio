import React from "react";
import RevealOnScroll from "../RevealOnScroll";
const frontendSkills = [
  "React",
  "Vue",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
];
const backendSkills = [
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "REST APIs",
  "JWT Auth",
  "Prisma",
];

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center justify-center py-20"
    >
        <RevealOnScroll>
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-violet-800 to-purple-500 bg-clip-text text-transparent text-center">
          About Me
        </h2>

        <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
          <p className="text-gray-300 mb-6 ">
            Results-driven software developer with a strong foundation in full-stack web development. Experienced in designing, building, and deploying scalable applications using modern technologies. Adept at collaborating in team environments, solving complex problems, and delivering high-quality solutions that drive business value.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {frontendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-violet-500 text-white py-1 px-3 rounded-full text-sm hover:bg-violet-500/20 hover:text-violet-500 hover:shadow-[0_2px_8px_rgba(139,92,246,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-xl p-6 hover:translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {backendSkills.map((tech, key) => (
                  <span
                    key={key}
                    className="bg-purple-500 text-white py-1 px-3 rounded-full text-sm hover:bg-purple-500/20 hover:text-purple-500 hover:shadow-[0_2px_8px_rgba(168,85,247,0.2)] transition"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-bold mb-4"> 🏫 Education</h3>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                <strong>Self-Taught Developer</strong>
                <p className="text-gray-400 mt-1 text-sm">
                  Committed to continuous learning through online courses, technical documentation, and hands-on projects. Demonstrated ability to quickly master new technologies and apply them to real-world challenges.
                </p>
              </li>
              <li className="mt-3">
                <strong>Certifications & Courses</strong>
                <p className="text-gray-400 mt-1 text-sm">
                  Completed comprehensive coursework in web development, JavaScript, React, and backend technologies from platforms such as freeCodeCamp, Codecademy, and Udemy. Earned certifications in Responsive Web Design, JavaScript Algorithms, and Full-Stack Development.
                </p>
              </li>
            </ul>
          </div>
          <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
            <h3 className="text-xl font-bold mb-4"> 💼 Projects & Professional Experience</h3>
            <div className="space-y-4 text-gray-300">
              <p>
                Developed and deployed multiple full-stack web applications, collaborating with other developers and stakeholders to deliver robust solutions. Experience includes designing RESTful APIs, implementing authentication, and optimizing performance for production environments.
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mt-2">
                <li>
                  <strong>Portfolio Website:</strong> Designed and developed a personal portfolio to showcase technical skills and project accomplishments, utilizing React, Tailwind CSS, and Netlify for deployment.
                </li>
                <li>
                  <strong>Full-Stack Applications:</strong> Built and maintained several web applications using React, Node.js, Express, and PostgreSQL/MongoDB, including a task management tool and a blog platform with user authentication.
                </li>
                <li>
                  <strong>Open Source Contributions:</strong> Actively contributed to open source projects, collaborating with the developer community to resolve issues, add features, and improve documentation.
                </li>
                <li>
                  <strong>Team Collaboration:</strong> Worked with remote teams using Git, GitHub, and Agile methodologies to deliver features on schedule and maintain code quality.
                </li>
              </ul>
              <p className="text-gray-400 mt-2 text-sm">
                Eager to leverage my technical expertise, collaborative mindset, and passion for software development in a professional environment. Ready to contribute to impactful projects and grow as part of a forward-thinking team.
              </p>
            </div>
          </div>
        </div>
      </div>
      </RevealOnScroll>
    </section>
  );
};

export default About;
