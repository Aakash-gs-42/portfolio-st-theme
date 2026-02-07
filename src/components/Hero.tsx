import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio-data';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-dark">
            {/* Background Gradient Orbs */}
            <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse delay-700" />

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-xl md:text-2xl text-gray-400 mb-4 font-mono">Hello, I'm</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white tracking-tight">
                        {personalInfo.name}
                    </h1>
                    <h3 className="text-2xl md:text-4xl font-semibold text-gradient mb-8">
                        {personalInfo.title}
                    </h3>
                    <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 leading-relaxed">
                        {personalInfo.shortBio}
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="projects"
                            smooth={true}
                            duration={500}
                            className="group bg-white hover:bg-red-100 text-primary px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2 cursor-pointer shadow-lg hover:shadow-white/30"
                        >
                            View My Work
                            <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>

                        <a
                            href="/resume/GS_Aakash_Resume.pdf"
                            download="G S Aakash.pdf"
                            className="bg-transparent border border-white hover:bg-white hover:text-primary text-white px-8 py-3 rounded-full font-medium transition-all flex items-center gap-2"
                        >
                            <FiDownload />
                            Download Resume
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
            >
                <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-gray-400 rounded-full animate-scroll" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
