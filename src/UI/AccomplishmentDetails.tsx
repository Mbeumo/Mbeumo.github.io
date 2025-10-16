import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";

interface Repo {
    id: number;
    name: string;
    html_url: string;
    description: string;
    topics?: string[];
}

export const uiDesigns = [
    {
        id: 1,
        title: "Dashboard Overview",
        img: "/ui-designs/dashboard.png",
        desc: "A clean analytics dashboard with dark mode and responsive layout.",
    },
    {
        id: 2,
        title: "Invoice Page",
        img: "/ui-designs/invoice-page.png",
        desc: "An elegant billing page with dynamic table interactions.",
    },
    {
        id: 3,
        title: "Transfer Modal",
        img: "/ui-designs/modal-design.png",
        desc: "Beautiful modal component with smooth animations and glassmorphism.",
    },
];

export const AccomplishmentDetail: React.FC = () => {
    const { category } = useParams<{ category: string }>();
    const [repos, setRepos] = useState<Repo[]>([]);
    const [videos, setVideos] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // 🔹 Fetch GitHub Repositories
    useEffect(() => {
        if (category === "fullstack") {
            fetch("https://api.github.com/users/<your-github-username>/repos")
                .then((res) => res.json())
                .then((data) => {
                    const filtered = data.filter((repo: Repo) =>
                        repo.topics?.includes("fullstack") ||
                        repo.name.toLowerCase().includes("app")
                    );
                    setRepos(filtered);
                })
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [category]);

    // 🔹 Fetch YouTube Videos
    useEffect(() => {
        if (category === "fullstack") {
            const API_KEY = "<YOUR_YOUTUBE_API_KEY>";
            const CHANNEL_ID = "<YOUR_CHANNEL_ID>";

            fetch(
                `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=6`
            )
                .then((res) => res.json())
                .then((data) => setVideos(data.items || []))
                .catch(console.error);
        }
    }, [category]);

    return (
        <motion.div
            key={category}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className="w-full min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-gray-100 p-6 pt-24"
        >
            {/* 🔙 Back Button */}
            <div className="mb-8 flex items-center justify-between">
                <Link
                    to="/#accomplishments"
                    className="text-cyan-400 hover:text-cyan-300 transition-colors font-semibold flex items-center gap-1"
                >
                    ← Back
                </Link>
            </div>

            {/* 🔹 Title */}
            <h2 className="text-3xl sm:text-4xl font-bold mb-10 capitalize bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                {category?.replace("-", " ")} Showcase
            </h2>

            {/* === FULLSTACK === */}
            {category === "fullstack" && (
                <>
                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl font-semibold text-cyan-400 mb-6"
                    >
                        GitHub Projects
                    </motion.h3>

                    {loading ? (
                        <p className="text-gray-400">Loading projects...</p>
                    ) : (
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                            {repos.map((repo) => (
                                <motion.a
                                    key={repo.id}
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.03 }}
                                    className="bg-gray-800/60 hover:bg-gray-800 transition-all p-5 rounded-xl border border-gray-700 shadow-sm"
                                >
                                    <h3 className="text-lg font-semibold text-cyan-300">
                                        {repo.name}
                                    </h3>
                                    <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                                        {repo.description || "No description"}
                                    </p>
                                </motion.a>
                            ))}
                        </div>
                    )}

                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-2xl font-semibold text-cyan-400 mb-6"
                    >
                        Demo Videos
                    </motion.h3>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {videos.slice(0, 6).map((video, i) => (
                            <motion.iframe
                                key={i}
                                width="100%"
                                height="220"
                                className="rounded-xl border border-gray-700 shadow-lg"
                                src={`https://www.youtube.com/embed/${video.id.videoId}`}
                                allowFullScreen
                                whileHover={{ scale: 1.02 }}
                            />
                        ))}
                    </div>
                </>
            )}

            {/* === CREATIVE UI DESIGN === */}
            {category === "design" && (
                <>
                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl mb-6 font-semibold text-pink-400"
                    >
                        UI Showcase
                    </motion.h3>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {uiDesigns.map((item) => (
                            <motion.div
                                key={item.id}
                                whileHover={{ scale: 1.03 }}
                                transition={{ duration: 0.2 }}
                                className="bg-gray-800/40 p-4 rounded-xl border border-gray-700 shadow-md hover:shadow-cyan-500/10"
                            >
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="rounded-lg mb-3 w-full h-48 object-cover border border-gray-700"
                                />
                                <h4 className="text-lg font-semibold">{item.title}</h4>
                                <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </>
            )}

            {/* === AUTOMATION SYSTEMS === */}
            {category === "automation" && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center text-gray-400 mt-20"
                >
                    <p className="text-lg">Automation workflows and system demos coming soon 🚀</p>
                </motion.div>
            )}
        </motion.div>
    );
};

export default AccomplishmentDetail;
