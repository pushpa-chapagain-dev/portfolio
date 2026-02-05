import { Link, NavLink } from "react-router-dom";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

const navItem = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0 },
};

const Header = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-slate-900/70 border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* LOGO */}
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          Pushpa
        </motion.h1>

        {/* NAV LINKS */}
        <motion.ul
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1 }}
          className="hidden md:flex gap-8 text-sm font-medium"
        >
          {["/", "/about", "/projects", "/contact"].map((path, i) => (
            <motion.li key={i} variants={navItem}>
              <NavLink
                to={path}
                className={({ isActive }) =>
                  `relative after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-indigo-400 after:to-pink-400 after:transition-all after:duration-300 hover:after:w-full ${
                    isActive ? "text-indigo-400" : "text-gray-300"
                  }`
                }
              >
                {path === "/" ? "Home" : path.replace("/", "")}
              </NavLink>
            </motion.li>
          ))}
        </motion.ul>

        {/* SOCIAL ICONS */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex gap-4 text-xl"
        >
          {[
            { icon: <FaFacebook />, link: "https://www.facebook.com/" },
            { icon: <FaGithub />, link: "https://github.com/settings/profile" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/pushpa-chapagain-aa281b395/"},
          ].map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              whileHover={{ scale: 1.2, rotate: 5 }}
              className="text-gray-300 hover:text-indigo-400 transition drop-shadow-lg"
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>
      </nav>
    </header>
  );
};

export default Header;
