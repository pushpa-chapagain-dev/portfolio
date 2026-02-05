import { motion } from "framer-motion";
import emailjs from "emailjs-com";

const Contact = () => {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      e.target,
      "YOUR_PUBLIC_KEY"
    )
    .then(() => {
      alert("Message sent successfully 🚀");
      e.target.reset();
    })
    .catch(() => {
      alert("Something went wrong ❌");
    });
  };

  return (
    <section className="relative overflow-hidden py-28 px-6">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 -z-20" />

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-32 left-10 w-72 h-72 bg-indigo-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, 50, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-32 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl -z-10"
        animate={{ y: [0, -50, 0] }}
        transition={{ duration: 14, repeat: Infinity }}
      />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Let’s <span className="text-indigo-400">Work Together</span>
          </h2>

          <p className="text-slate-300 mb-6 leading-relaxed">
            I’m open to full-time roles, freelance projects, and collaborations.
            If you’re looking for a passionate MERN Stack Developer who delivers
            clean, scalable, and modern applications — let’s talk.
          </p>

          <ul className="space-y-3 text-slate-400">
            <li>✔ Fast communication</li>
            <li>✔ Clean & scalable code</li>
            <li>✔ On-time delivery</li>
            <li>✔ Long-term support</li>
          </ul>
        </motion.div>

        {/* CONTACT FORM */}
        <motion.form
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          onSubmit={sendEmail}
          className="bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-8 shadow-xl"
        >
          <h3 className="text-2xl font-semibold mb-6 text-indigo-400">
            Contact Me
          </h3>

          <div className="space-y-5">
            <input
              type="text"
              name="name"
              required
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-500 outline-none transition"
            />

            <input
              type="email"
              name="email"
              required
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-500 outline-none transition"
            />

            <textarea
              name="message"
              required
              rows="4"
              placeholder="Tell me about your project..."
              className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-500 outline-none transition resize-none"
            />

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 font-semibold transition"
            >
              Send Message 🚀
            </motion.button>
          </div>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
