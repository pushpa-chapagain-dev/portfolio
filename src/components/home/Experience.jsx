import { motion } from "framer-motion";

const experiences = [
  {
    role: "MERN Stack Developer",
    company: "Freelance / Personal Projects",
    duration: "2023 - Present",
    description:
      "Building full-stack MERN applications with authentication, REST APIs, dashboards, and modern UI using React & Tailwind CSS.",
  },
  {
    role: "Frontend Developer",
    company: "Self Learning & Practice",
    duration: "2022 - 2023",
    description:
      "Focused on React.js, component-based architecture, responsive design, and improving UI/UX with animations.",
  },
  {
    role: "Web Development Learner",
    company: "Online Platforms",
    duration: "2021 - 2022",
    description:
      "Started my journey with HTML, CSS, JavaScript, and gradually moved into modern web technologies.",
  },
];

const Experience = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-28 overflow-hidden">

      {/* ===== Background ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-20" />

      {/* Floating Balls (Glow Effect) */}
      <motion.div
        className="absolute top-20 left-10 w-32 h-32 bg-indigo-500/30 rounded-full blur-3xl -z-10"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-purple-500/30 rounded-full blur-3xl -z-10"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* ===== Heading ===== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold">
          My <span className="text-indigo-400">Experience</span>
        </h2>
        <p className="text-slate-300 mt-4 max-w-2xl mx-auto">
          A journey of continuous learning, building real-world projects, and
          growing as a MERN Stack Developer.
        </p>
      </motion.div>

      {/* ===== Timeline ===== */}
      <div className="relative max-w-3xl mx-auto">

        {/* Vertical Line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-slate-700" />

        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`relative mb-16 flex ${
              index % 2 === 0 ? "justify-start" : "justify-end"
            }`}
          >
            {/* Ball Indicator */}
            <motion.div
              className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-indigo-400 rounded-full shadow-lg shadow-indigo-500/50"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />

            {/* Card */}
            <div className="w-full sm:w-[45%] bg-slate-800/60 backdrop-blur border border-slate-700 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-indigo-400">
                {exp.role}
              </h3>
              <p className="text-sm text-slate-400 mb-2">
                {exp.company} • {exp.duration}
              </p>
              <p className="text-slate-300 text-sm leading-relaxed">
                {exp.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
