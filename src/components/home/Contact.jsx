import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { useRef, useState } from "react";

const Contact = () => {
  const formRef = useRef();
  const [success, setSuccess] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        formRef.current,
        "YOUR_PUBLIC_KEY"
      )
      .then(
        () => {
          setSuccess(true);
          formRef.current.reset();
        },
        (error) => {
          console.error(error.text);
        }
      );
  };

  return (
    <section className="relative max-w-7xl mx-auto px-6 py-28 overflow-hidden">

      {/* Background */}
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

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold">
          Contact <span className="text-indigo-400">Me</span>
        </h2>
        <p className="text-slate-300 mt-4 max-w-xl mx-auto">
          Let’s connect! Feel free to send me a message and I’ll reply as soon as possible.
        </p>
      </motion.div>

      {/* Form */}
      <motion.form
        ref={formRef}
        onSubmit={sendEmail}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto bg-slate-800/60 backdrop-blur border border-slate-700 rounded-2xl p-8 space-y-6 shadow-xl"
      >

        <div className="grid md:grid-cols-2 gap-6">
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-400 outline-none transition"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-400 outline-none transition"
          />
        </div>

        <textarea
          name="message"
          required
          rows="5"
          placeholder="Your Message"
          className="w-full p-4 rounded-xl bg-slate-900 border border-slate-700 focus:border-indigo-400 outline-none transition resize-none"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-full py-4 rounded-xl bg-indigo-500 hover:bg-indigo-600 transition font-semibold text-lg"
        >
          Send Message 🚀
        </motion.button>

        {success && (
          <p className="text-green-400 text-center mt-4">
            ✅ Message sent successfully!
          </p>
        )}
      </motion.form>
    </section>
  );
};

export default Contact;
