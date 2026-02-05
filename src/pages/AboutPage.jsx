import { motion } from "framer-motion";
import aboutImg from "../assets/image/about.png";

const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-2 gap-14 items-center">

        {/* IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glow Background */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30"></div>

          {/* Image */}
          <img
            src={aboutImg}
            alt="About Pushpa"
            className="relative rounded-3xl shadow-2xl object-cover w-full max-h-[450px]"
          />
        </motion.div>

        {/* TEXT SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-extrabold mb-6 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>

          <p className="text-slate-300 leading-relaxed mb-4">
            Hi, I’m{" "}
            <span className="text-indigo-400 font-semibold">Pushpa</span>, a
            passionate{" "}
            <span className="text-purple-400">Full-Stack Developer</span> who
            loves building modern, scalable, and beautiful web applications.
          </p>

          <p className="text-slate-400 leading-relaxed mb-4">
            I work mainly with the <strong>MERN stack</strong> and focus on clean
            UI, smooth animations, and performance-driven development.
          </p>

          <p className="text-slate-400 leading-relaxed mb-8">
            My goal is to transform ideas into real-world digital products that
            create meaningful impact.
          </p>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { label: "Projects", value: "15+" },
              { label: "Experience", value: "6 month" },
              { label: "Tech Stack", value: "MERN" },
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.1 }}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4"
              >
                <h3 className="text-2xl font-bold text-indigo-400">
                  {item.value}
                </h3>
                <p className="text-sm text-slate-400">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
