import { motion } from "framer-motion";
import abou from "../../assets/image/about.png";

const About = () => {
  return (
    <section className="relative max-w-7xl mx-auto px-6 py-28 overflow-hidden">

      {/* ===== Background Layers (NO IMAGES) ===== */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-20" />

      <motion.div
        className="absolute top-20 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-1/2 right-1/3 w-60 h-60 bg-pink-500/10 rounded-full blur-3xl -z-10"
        animate={{ x: [0, 25, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* ===== Content ===== */}
      <div className="relative grid md:grid-cols-2 gap-16 items-center">

        {/* Left Image (ONLY ABOUT PNG) */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-72">

            {/* Image Glow */}
            <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-3xl" />

            <motion.img
              src={abou}
              alt="Pushpa Chapgain"
              className="w-full h-full object-cover rounded-full relative z-10 shadow-2xl border-4 border-indigo-400/30"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">
            About <span className="text-indigo-400">Me</span>
          </h2>

          <p className="text-slate-300 leading-relaxed mb-4">
            I’m <span className="text-white font-medium">Pushpa Chapgain</span>, a
            passionate <span className="text-indigo-400">MERN Stack Developer</span>{" "}
            who loves transforming ideas into scalable, high-performance, and
            user-centric web applications.
          </p>

          <p className="text-slate-300 leading-relaxed mb-4">
            My journey began with curiosity and evolved into a strong focus on
            clean architecture, maintainable code, and real-world problem
            solving.
          </p>

          <p className="text-slate-300 leading-relaxed mb-8">
            I believe great software lives at the intersection of{" "}
            <span className="text-indigo-400">
              performance, design, and purpose
            </span>.
          </p>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-800/60 backdrop-blur border border-slate-700">
              <h4 className="text-indigo-400 font-semibold">Clean Code</h4>
              <p className="text-sm text-slate-300">
                Scalable & maintainable
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-800/60 backdrop-blur border border-slate-700">
              <h4 className="text-indigo-400 font-semibold">User Focused</h4>
              <p className="text-sm text-slate-300">
                Smooth UI & UX
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;
