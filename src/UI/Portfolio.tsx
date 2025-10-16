import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Code, CheckCircle } from "lucide-react";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const navItems = ["Home", "Accomplishments", "Contact"];

export const Portfolio: React.FC = () => {
    const form = useRef<HTMLFormElement>(null);
    const [sent, setSent] = useState(false);
    const navigate = useNavigate();

    const sendEmail = (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.current) return;
        emailjs
            .sendForm(
                "your_service_id",
                "your_template_id",
                form.current,
                "your_public_key"
            )
            .then(() => {
                setSent(true);
                setTimeout(() => setSent(false), 4000);
                form.current?.reset();
            });
    };

    const accomplishments = [
        {
            id: "fullstack",
            title: "Full-Stack Web Apps",
            desc: "Built scalable web apps with React, Django & TypeScript.",
            icon: <Code className="text-cyan-400 w-10 h-10" />,
        },
        {
            id: "automation",
            title: "Automation Systems",
            desc: "Created automated workflow engines improving productivity.",
            icon: <CheckCircle className="text-green-400 w-10 h-10" />,
        },
        {
            id: "design",
            title: "Creative UI Design",
            desc: "Designed sleek, intuitive, and accessible interfaces.",
            icon: <Mail className="text-pink-400 w-10 h-10" />,
        },
    ];

    return (
        <div className="bg-gradient-to-br from-gray-900 via-slate-900 to-black text-gray-100 min-h-screen font-sans">
            {/* NAVBAR */}
            <motion.nav
                className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-lg border-b border-gray-800"
                initial={{ y: -60 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
                    <h1 className="text-xl font-semibold tracking-wide text-cyan-400">
                        Philippe.dev
                    </h1>
                    <div className="flex gap-6">
                        {navItems.map((item) => (
                            <motion.a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                whileHover={{ scale: 1.1 }}
                                className="hover:text-cyan-400 transition"
                            >
                                {item}
                            </motion.a>
                        ))}
                    </div>
                </div>
            </motion.nav>
            <main className="flex-1 pt-20">
                {/* HERO */}
                <section
                    id="home"
                    className="flex flex-col justify-center items-center text-center pt-40 pb-32 px-6"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9 }}
                    >
                        <h2 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                            Hi, I’m Philippe — Software Engineer
                        </h2>
                        <p className="text-gray-400 max-w-xl mx-auto text-lg">
                            I design and build clean, performant applications using modern
                            technologies. Passionate about innovation, design systems, and
                            intuitive digital experiences.
                        </p>
                        <div className="flex justify-center gap-4 mt-8">
                            <a
                                href="https://github.com/"
                                className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition"
                            >
                                <Github />
                            </a>
                            <a
                                href="https://linkedin.com/"
                                className="p-3 bg-gray-800 hover:bg-gray-700 rounded-full transition"
                            >
                                <Linkedin />
                            </a>
                            <a
                                href="#contact"
                                className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-semibold transition"
                            >
                                Get in touch
                            </a>
                        </div>
                    </motion.div>
                </section>

                {/* ACCOMPLISHMENTS */}
                <section id="accomplishments" className="py-24 px-6 bg-black/20 backdrop-blur-sm">
                    <motion.h3
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-3xl font-semibold text-center mb-12"
                    >
                        <span className="text-cyan-400">My</span> Accomplishments
                    </motion.h3>

                    <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {accomplishments.map((card, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.2, duration: 0.8 }}
                                viewport={{ once: true }}
                                className="bg-gray-800/40 border border-gray-700 p-6 rounded-2xl shadow-lg hover:-translate-y-2 transition-transform cursor-pointer"
                                onClick={() => navigate(`/accomplishments/${card.id}`)}
                            >
                                <div className="mb-4">{card.icon}</div>
                                <h4 className="text-xl font-semibold mb-2">{card.title}</h4>
                                <p className="text-gray-400">{card.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>
                {/* CONTACT */}
                <section id="contact" className="py-24 px-6">
                    <motion.h3
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="text-3xl font-semibold text-center mb-12"
                    >
                        Contact <span className="text-cyan-400">Me</span>
                    </motion.h3>

                    <motion.form
                        ref={form}
                        onSubmit={sendEmail}
                        className="max-w-lg mx-auto flex flex-col gap-5 bg-gray-900/40 border border-gray-800 rounded-2xl p-8 backdrop-blur-md"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <input
                            type="text"
                            name="user_name"
                            placeholder="Your Name"
                            required
                            className="p-3 bg-gray-800 rounded-lg border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
                        />
                        <input
                            type="email"
                            name="user_email"
                            placeholder="Your Email"
                            required
                            className="p-3 bg-gray-800 rounded-lg border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
                        />
                        <textarea
                            name="message"
                            rows={5}
                            placeholder="Your Message"
                            required
                            className="p-3 bg-gray-800 rounded-lg border border-gray-700 focus:ring-2 focus:ring-cyan-500 outline-none"
                        ></textarea>
                        <button
                            type="submit"
                            className="bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg font-semibold transition"
                        >
                            Send Message
                        </button>
                        {sent && (
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-green-400 text-center mt-2"
                            >
                                Message sent successfully! ✅
                            </motion.p>
                        )}
                    </motion.form>
                </section>
            </main>

            
            {/* FOOTER */}
          <footer className="border-t border-gray-800 py-8 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Philippe.dev — Crafted with ❤️ & React.
          </footer>
        </div>
  );
};

export default Portfolio;
