import { motion } from "framer-motion";

const skills = [
  "MongoDB",
  "Express.js",
  "React.js",
  "Node.js",
  "Tailwind CSS",
  "JavaScript",
  "Git & GitHub",
  "REST APIs",
];

const Skills = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-28 overflow-hidden">

      {/* ===== Background ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-20" />

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-10 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* ===== Content ===== */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative"
      >
        <h2 className="text-4xl font-bold text-center mb-6">
          My <span className="text-indigo-400">Skills</span>
        </h2>

        <p className="text-slate-300 text-center max-w-2xl mx-auto mb-14 leading-relaxed">
          These are the technologies I use to build scalable, high-performance,
          and user-friendly MERN stack applications with modern UI/UX.
        </p>

        {/* Skill Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              whileHover={{ scale: 1.1 }}
              viewport={{ once: true }}
              className="relative p-6 rounded-2xl bg-slate-800/60 backdrop-blur border border-slate-700 text-center cursor-pointer hover:border-indigo-400 hover:shadow-indigo-500/30 hover:shadow-xl transition"
            >
              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl bg-indigo-500/10 opacity-0 hover:opacity-100 blur-xl transition" />

              <span className="relative z-10 text-slate-200 font-medium text-lg">
                {skill}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;
