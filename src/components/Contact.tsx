import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio-data';

const Contact = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

    const onSubmit = async (data: any) => {
        // Simulate form submission
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert('Message sent across the void!');
        reset();
    };

    return (
        <section id="contact" className="section-padding bg-dark relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-red-900/10 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
                <div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="text-4xl md:text-5xl font-display font-bold mb-6 text-white"
                    >
                        Make <span className="text-red-600">Contact</span>
                    </motion.h2>
                    <p className="text-gray-400 text-lg mb-12 max-w-lg font-mono">
                        Do you copy? I'm available for new missions. Over.
                    </p>

                    <div className="space-y-8">
                        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => window.location.href = `mailto:${personalInfo.email}`}>
                            <div className="bg-gray-800 p-4 border border-red-900/50 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                                <FiMail size={24} />
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm font-mono uppercase tracking-wider">Email</p>
                                <p className="font-bold text-white font-mono">{personalInfo.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group cursor-pointer">
                            <div className="bg-gray-800 p-4 border border-red-900/50 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                                <FiPhone size={24} />
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm font-mono uppercase tracking-wider">Phone</p>
                                <p className="font-bold text-white font-mono">{personalInfo.phone}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 group">
                            <div className="bg-gray-800 p-4 border border-red-900/50 text-red-500 group-hover:bg-red-600 group-hover:text-white transition-all duration-300">
                                <FiMapPin size={24} />
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm font-mono uppercase tracking-wider">Location</p>
                                <p className="font-bold text-white font-mono">{personalInfo.location}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial="initial"
                    whileInView="visible"
                    whileHover="hover"
                    viewport={{ once: true }}
                    variants={{
                        initial: { opacity: 0, scale: 0.95 },
                        visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
                        hover: { scale: 1.01, transition: { duration: 0.2 } }
                    }}
                    className="bg-black p-8 border border-gray-800 shadow-2xl relative group overflow-hidden"
                >
                    {/* Static Noise Overlay (Transmission Effect) */}
                    <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-10 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none mix-blend-overlay"></div>

                    {/* LED Status Indicator */}
                    <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
                        <span className="text-[10px] font-mono text-red-500/50 uppercase tracking-wider group-hover:text-green-500/80 transition-colors">
                            <span className="inline group-hover:hidden">Standby</span>
                            <span className="hidden group-hover:inline">Transmitting</span>
                        </span>
                        <div className="w-2 h-2 rounded-full bg-red-900 group-hover:bg-green-500 group-hover:shadow-[0_0_8px_#22c55e] transition-all duration-300"></div>
                    </div>

                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-transparent to-red-600"></div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 relative z-10">
                        <div>
                            <label className="block text-sm font-mono text-gray-500 mb-2 uppercase tracking-widest">Name</label>
                            <input
                                {...register('name', { required: true })}
                                className="w-full bg-gray-900 border border-gray-700 px-4 py-3 text-white font-mono focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                placeholder="JANE DOE"
                            />
                            {errors.name && <span className="text-red-500 text-xs mt-1 font-mono">NAME REQUIRED</span>}
                        </div>
                        <div>
                            <label className="block text-sm font-mono text-gray-500 mb-2 uppercase tracking-widest">Email</label>
                            <input
                                {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                                className="w-full bg-gray-900 border border-gray-700 px-4 py-3 text-white font-mono focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors"
                                placeholder="jane@hawkins.com"
                            />
                            {errors.email && <span className="text-red-500 text-xs mt-1 font-mono">VALID EMAIL REQUIRED</span>}
                        </div>
                        <div>
                            <label className="block text-sm font-mono text-gray-500 mb-2 uppercase tracking-widest">Message</label>
                            <textarea
                                {...register('message', { required: true })}
                                rows={4}
                                className="w-full bg-gray-900 border border-gray-700 px-4 py-3 text-white font-mono focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-colors resize-none"
                                placeholder="TRANSMISSION..."
                            />
                            {errors.message && <span className="text-red-500 text-xs mt-1 font-mono">MESSAGE REQUIRED</span>}
                        </div>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-red-700 hover:bg-red-600 text-white font-display uppercase tracking-widest py-4 transition-all flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(231,29,54,0.4)] relative overflow-hidden group/btn"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isSubmitting ? 'Transmitting...' : 'Send Transmission'} <FiSend />
                            </span>
                            {/* Button specific transmission effect */}
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                        </button>
                    </form>

                    {/* Audio Frequency Visualizer */}
                    <div className="h-8 flex items-end gap-1 opacity-30 group-hover:opacity-100 transition-opacity duration-300 mt-6 justify-center">
                        {[...Array(30)].map((_, i) => (
                            <motion.div
                                key={i}
                                className="w-1.5 bg-red-600 rounded-t-sm"
                                variants={{
                                    initial: { height: "15%" },
                                    hover: {
                                        height: ["15%", "90%", "30%", "100%", "15%"],
                                        transition: {
                                            duration: 0.6,
                                            repeat: Infinity,
                                            ease: "linear",
                                            delay: i * 0.1,
                                            repeatType: "reverse"
                                        }
                                    }
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
