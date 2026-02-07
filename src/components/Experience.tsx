import { motion } from 'framer-motion';
import { workExperience } from '../data/portfolio-data';
import { FiBriefcase } from 'react-icons/fi';

const Experience = () => {
    return (
        <section id="experience" className="section-padding bg-dark relative overflow-hidden">
            {/* Vines Background */}
            <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-5 pointer-events-none"></div>

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-5xl font-display font-bold mb-16 text-center  tracking-widest uppercase"
                >
                    Work Experience
                </motion.h2>

                <div className="relative border-l-2 border-red-900/50 ml-4 md:ml-10 space-y-16">
                    {workExperience.map((job, index) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-16 group"
                        >
                            {/* Christmas Light Node */}
                            <div className={`absolute -left-[9px] md:-left-[11px] top-6 w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-gray-800 z-10 transition-all duration-500
                                bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.6)] group-hover:shadow-[0_0_25px_rgba(251,191,36,1)]
                                animate-pulse`}
                            />

                            <div className="bg-gray-900/80 p-8 rounded-sm border border-red-900/30 hover:border-red-600/50 transition-all hover:bg-black hover:shadow-[0_0_30px_rgba(220,38,38,0.15)] relative overflow-hidden active:scale-[0.99] duration-200">
                                {/* Scanline overlay */}
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-0 pointer-events-none bg-[length:100%_2px,3px_100%]"></div>

                                <div className="relative z-10">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                                        <div>
                                            <h3 className="text-2xl md:text-3xl font-display text-red-500 tracking-wider flex items-center gap-3">
                                                <FiBriefcase className="text-red-600" />
                                                {job.company}
                                            </h3>
                                            <p className="text-white-400 font-mono mt-1 text-lg">{job.position}</p>
                                        </div>
                                        <div className="text-left mt-4 md:mt-0">
                                            <p className="text-sm font-mono text-red-500 border border-red-500 px-3 py-1 bg-red-900/10 inline-block">
                                                {job.duration}
                                            </p>
                                            <p className="text-xs text-white-600 mt-2 font-mono uppercase tracking-widest">{job.location}</p>
                                        </div>
                                    </div>

                                    <ul className="space-y-3 mb-6">
                                        {job.achievements.map((item, i) => (
                                            <li key={i} className="flex items-start text-white-400 font-mono text-sm leading-relaxed">
                                                <span className="text-red-600 mr-3 mt-1.5 text-xs">►</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
