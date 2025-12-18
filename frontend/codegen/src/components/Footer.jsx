import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

const icons = [
  {
    label: "GitHub",
    href: "https://github.com/LucasLatsch",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/lucaslatsch",
    icon: Linkedin,
  },
  {
    label: "Email",
    href: "mailto:bello-lucas@hotmail.com",
    icon: Mail,
  },
];

const Footer = () => {
  return (
    <footer className="bg-transparent py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center gap-4">
        {/* Ícones */}
        <div className="flex gap-6">
          {icons.map(({ href, icon: Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ y: -4, scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-base-content/70 hover:text-primary transition-colors"
            >
              <Icon size={22} />
            </motion.a>
          ))}
        </div>

        {/* Texto */}
        <p className="text-sm text-base-content/60 text-center">
          © {new Date().getFullYear()} Lucas.dev — Front-End Developer
        </p>
      </div>
    </footer>
  );
};

export default Footer;
