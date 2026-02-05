import { motion } from "framer-motion";

const projects = [
  {
    title: "MERN Authentication System",
    description:
      "Full-stack authentication system with JWT, role-based access, and secure REST APIs.",
    image: "/src/assets/projects/project1.png",
    live: "#",
    github: "#",
  },
  {
    title: "E-Commerce Web Application",
    description:
      "Modern e-commerce platform with cart, payments, admin dashboard, and responsive UI.",
    image: "/src/assets/projects/project2.png",
    live: "#",
    github: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio built with React, Tailwind CSS, and Framer Motion animations.",
    image: "/src/assets/projects/project3.png",
    live: "#",
    github: "#",
  },
];

/* 🔹 Grid Animation */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // sweep delay
    },
  },
};

/* 🔹 Card Slide Animation */
const itemVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const Projects = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-28 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-20" />

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold">
          My <span className="text-indigo-400">Projects</span>
        </h2>
        <p className="text-slate-300 mt-4 max-w-2xl mx-auto">
          A selection of projects that showcase my skills and creativity.
        </p>
      </motion.div>

      {/* 🔥 Animated Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
      >
        {projects.map((project, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ y: -10, scale: 1.03 }}
            className="group bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-indigo-500/30 transition"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <motion.img
                src={project.image}
                alt={project.title}
                className="w-full h-56 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-indigo-400 mb-2">
                {project.title}
              </h3>
              <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex gap-4">
                <a className="px-4 py-2 text-sm rounded-lg bg-indigo-500 hover:bg-indigo-600 transition">
                  Live Demo
                </a>
                <a className="px-4 py-2 text-sm rounded-lg border border-slate-600 hover:border-indigo-400 transition">
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Projects;
