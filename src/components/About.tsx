import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolio-data';

const About = () => {
    return (
        <section id="about" className="section-padding bg-dark relative">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, k: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid md:grid-cols-2 gap-12 items-center"
                >
                    {/* Image Column */}
                    <div className="flex justify-center md:justify-start lg:justify-center">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-red-600 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-gray-800 shadow-2xl">
                                <img
                                    src="/images/profile.webp"
                                    alt={personalInfo.name}
                                    className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Aakash+G+S&background=random&size=400';
                                    }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Content Column */}
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6 flex items-center gap-3">
                            <span className="text-gradient">About Me</span>
                        </h2>

                        <p className="text-gray-300 text-lg leading-relaxed mb-8">
                            {personalInfo.bio}
                        </p>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 hover:border-primary/50 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-1">{personalInfo.yearOfExperience}</h3>
                                <p className="text-gray-400 text-sm">Years Experience</p>
                            </div>
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 hover:border-primary/50 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-1">{personalInfo.numberOfCompaniesWorked}</h3>
                                <p className="text-gray-400 text-sm">Companies</p>
                            </div>
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 hover:border-primary/50 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-1">{personalInfo.numberOfProjects}</h3>
                                <p className="text-gray-400 text-sm">Major Projects</p>
                            </div>
                            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700 hover:border-primary/50 transition-colors">
                                <h3 className="text-3xl font-bold text-white mb-1">24/7</h3>
                                <p className="text-gray-400 text-sm">Commitment</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
