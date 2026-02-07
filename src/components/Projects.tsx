import { motion } from 'framer-motion';
import { projects } from '../data/portfolio-data';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const Projects = () => {
    return (
        <section id="projects" className="section-padding bg-dark relative">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-5xl font-display font-bold mb-16 text-center text-white-600 tracking-widest uppercase"
                >
                    Projects
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="bg-gray-900 border border-gray-800 hover:border-red-600 group transition-all duration-300 hover:shadow-[0_0_20px_rgba(220,38,38,0.2)]"
                        >
                            <div className="h-48 overflow-hidden bg-black relative border-b border-gray-800 group-hover:border-red-600/50 transition-colors">
                                <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors duration-500"></div>
                                <img
                                    src={project.image || "/images/projects/default.png"}
                                    alt={project.title}
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(project.title)}&background=1f2937&color=ef4444&size=400`;
                                    }}
                                />
                                <div className="absolute inset-0 bg-dark/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                                    <a href={project.github} target="_blank" rel="noreferrer" className="bg-red-600 hover:bg-red-500 p-3 text-white transition-colors">
                                        <FiGithub size={24} />
                                    </a>
                                    {project.liveDemo && (
                                        <a href={project.liveDemo} target="_blank" rel="noreferrer" className="bg-white hover:bg-gray-200 p-3 text-black transition-colors">
                                            <FiExternalLink size={24} />
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="p-6 relative">
                                <h3 className="text-xl font-display text-white mb-2 tracking-wider">{project.title}</h3>
                                <p className="text-gray-400 text-sm mb-6 line-clamp-3 leading-relaxed font-mono">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.techStack.map((tech) => (
                                        <span key={tech} className="text-xs font-mono text-red-400 border border-red-900/30 px-2 py-1 bg-red-900/10">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a href="https://github.com" target="_blank" rel="noreferrer" className="inline-flex items-center text-red-500 hover:text-white transition-colors gap-2 font-mono uppercase tracking-widest hover:shadow-[0_0_15px_rgba(239,68,68,0.5)]">
                        Access Archives <FiExternalLink />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
