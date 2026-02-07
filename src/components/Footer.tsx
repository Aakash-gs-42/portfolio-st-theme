import { Link } from 'react-scroll';
import { FiArrowUp, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { personalInfo } from '../data/portfolio-data';

const Footer = () => {
    return (
        <footer className="bg-black py-12 border-t border-red-900/30">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
                {/* <div className="text-center md:text-left">
                    <h3 className="text-2xl font-bold font-display text-white mb-2 tracking-widest text-neon">AAKASH_DEV</h3>
                    <p className="text-gray-500 text-xs font-mono uppercase">© {new Date().getFullYear()} / HAWKINS LABS / All rights reserved.</p>
                </div> */}

                <div className="flex gap-6">
                    <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-red-500 transition-colors"><FiLinkedin size={24} /></a>
                    <a href="mailto:aakashganesh13@gmail.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-red-500 transition-colors"><FiMail size={24} /></a>
                    <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-red-500 transition-colors"><FiGithub size={24} /></a>
                </div>

                <Link
                    to="hero"
                    smooth={true}
                    duration={500}
                    className="bg-red-900/20 p-3 text-red-500 hover:text-white hover:bg-red-600 transition-all cursor-pointer border border-red-900/50 hover:border-red-500"
                >
                    <FiArrowUp size={24} />
                </Link>
            </div>
        </footer>
    );
};

export default Footer;
