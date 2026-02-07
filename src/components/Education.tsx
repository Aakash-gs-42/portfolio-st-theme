import { motion } from 'framer-motion';
import { education, certifications } from '../data/portfolio-data';
import { FiAward, FiBook } from 'react-icons/fi';

const Education = () => {
    return (
        <section id="education" className="section-padding bg-dark/50">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">
                {/* Education */}
                <div>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-2xl md:text-4xl font-bold mb-8 flex items-center gap-3 font-display uppercase tracking-wider text-white"
                    >
                        <FiBook className="text-red-600" /> Education
                    </motion.h2>

                    <div className="space-y-6">
                        {education.map((edu, index) => (
                            <motion.div
                                key={edu.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-gray-900 p-6 border-l-4 border-red-600 hover:bg-gray-800 transition-colors"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-lg font-bold text-white font-mono">{edu.institution}</h3>
                                    <span className="text-sm text-red-500 font-mono border border-red-900 px-2 py-1">{edu.duration}</span>
                                </div>
                                <p className="text-gray-300 font-medium mb-1 font-mono">{edu.degree}</p>
                                <p className="text-sm text-gray-500 mb-2 font-mono uppercase">{edu.location}</p>
                                <p className="text-sm text-gray-400 font-medium font-mono">Grade: <span className="text-red-400">{edu.grade}</span></p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Certifications */}
                <div>
                    <motion.h2
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-2xl md:text-4xl font-bold mb-8 flex items-center gap-3 font-display uppercase tracking-wider text-white"
                    >
                        <FiAward className="text-red-500" /> Certifications
                    </motion.h2>

                    <div className="space-y-4">
                        {certifications.map((cert, index) => (
                            <motion.div
                                key={cert.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ x: 5 }}
                                className="flex items-center gap-4 bg-gray-900 p-4 border border-gray-800 hover:border-red-600 transition-colors cursor-pointer group"
                            >
                                <div className="bg-red-900/20 p-3 text-red-500 group-hover:text-red-400 group-hover:bg-red-600/20 transition-colors">
                                    <FiAward size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white font-mono">{cert.name}</h3>
                                    <p className="text-sm text-gray-500 font-mono uppercase">{cert.issuer}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
