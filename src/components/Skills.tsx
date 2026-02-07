import { motion } from 'framer-motion';
import { skills } from '../data/portfolio-data';

const Skills = () => {
    return (
        <section id="skills" className="section-padding bg-dark relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-1/2 right-0 w-96 h-96 bg-red-900/10 rounded-full blur-3xl -z-10 animate-pulse"></div>

            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-5xl font-display font-bold mb-16 text-center text-white-600  tracking-widest uppercase"
                >
                    Skills
                </motion.h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {Object.entries(skills).map(([category, items], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-gray-900 border-2 border-red-900/40 p-6 relative group hover:border-red-500 transition-colors"
                        >
                            {/* Retro Arcade Corners */}
                            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-red-500 group-hover:w-full group-hover:h-full transition-all duration-500"></div>
                            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-red-500 group-hover:w-full group-hover:h-full transition-all duration-500"></div>

                            <h3 className="text-xl font-display text-red-500 mb-6 tracking-widest uppercase text-center">{category}</h3>
                            <div className="flex flex-wrap gap-3 justify-center">
                                {items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="bg-red-900/20 text-red-200 px-3 py-1 font-mono text-sm border border-red-900/50 hover:bg-red-600 hover:text-white hover:border-red-500 transition-all cursor-default uppercase tracking-wider hover:shadow-[0_0_10px_rgba(239,68,68,0.5)]"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
