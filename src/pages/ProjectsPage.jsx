import { motion } from "framer-motion";

const projects = [
  {
    title: "MERN Authentication System",
    description:
      "Secure authentication system with JWT, role-based access control, and REST APIs.",
    image: "/projects/project1.png",
    live: "#",
    github: "#",
  },
  {
    title: "E-Commerce Web App",
    description:
      "Full-featured e-commerce platform with payments, cart, admin dashboard.",
    image: "/projects/project2.png",
    live: "#",
    github: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio built with React, Tailwind CSS, and Framer Motion.",
    image: "/projects/project3.png",
    live: "#",
    github: "#",
  },
  {
    title: "Task Management App",
    description:
      "Productivity app with drag & drop, real-time updates, and authentication.",
    image: "/projects/project4.png",
    live: "#",
    github: "#",
  },
  {
    title: "Blog Platform",
    description:
      "Markdown-based blog platform with admin panel and SEO optimization.",
    image: "/projects/project5.png",
    live: "#",
    github: "#",
  },
  {
    title: "Realtime Chat App",
    description:
      "Socket.IO based real-time chat application with modern UI.",
    image: "/projects/project6.png",
    live: "#",
    github: "#",
  },
];

const Projects = () => {
  return (
    <section className="relative overflow-hidden py-28 px-6">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-20" />

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-32 left-10 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, 50, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold">
            My <span className="text-indigo-400">Projects</span>
          </h2>
          <p className="text-slate-400 mt-5 max-w-2xl mx-auto">
            A showcase of projects that reflect my expertise, creativity,
            and passion for full-stack development.
          </p>
        </motion.div>

        {/* PROJECT GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl overflow-hidden shadow-xl hover:shadow-indigo-500/30 transition"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover"
                  whileHover={{ scale: 1.12 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-indigo-400 mb-2">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    className="px-4 py-2 text-sm rounded-lg bg-indigo-500 hover:bg-indigo-600 transition"
                  >
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    className="px-4 py-2 text-sm rounded-lg border border-slate-600 hover:border-indigo-400 transition"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
