import { motion } from "framer-motion";
import profileImage from "../../assets/image/push.png";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center overflow-hidden">

      {/* Left Content */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-bold leading-tight">
          Hi, I’m <span className="text-indigo-400">Pushpa Chapgain</span>
        </h1>

        <p className="mt-4 text-lg text-slate-300">
          MERN Stack Developer building scalable web apps.
          Proficient in MongoDB, Express.js, React.js, and Node.js for building
          full-stack, high-performance web applications.
        </p>

        <div className="mt-6 flex gap-4">
          <button className="px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition rounded-xl">
            Hire Me
          </button>
          <button className="px-6 py-2 border border-slate-700 hover:border-indigo-400 transition rounded-xl">
            View Work
          </button>
        </div>
      </motion.div>

      {/* Right Image - Ring Style */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex justify-center"
      >
        <div className="relative w-80 h-80">

          {/* Outer Pulsing Ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-indigo-400/70"
            animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Blinking Glow */}
          <motion.div
            className="absolute inset-0 rounded-full bg-indigo-500/30 blur-3xl"
            animate={{ opacity: [0.2, 0.6, 0.2] }}
            transition={{ duration: 2, repeat: Infinity }}
          />

          {/* Secondary Glow */}
          <motion.div
            className="absolute inset-0 rounded-full bg-purple-500/20 blur-2xl"
            animate={{ opacity: [0.15, 0.4, 0.15] }}
            transition={{ duration: 3, repeat: Infinity }}
          />

          {/* Circular Image BELOW Ring */}
          <motion.img
            src={profileImage}
            alt="Pushpa Chapgain"
            className="w-full h-full object-cover rounded-full relative z-10 shadow-2xl"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>

    </section>
  );
};

export default Hero;
