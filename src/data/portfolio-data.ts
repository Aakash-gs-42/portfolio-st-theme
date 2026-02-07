import { FiGithub, FiLinkedin, FiMail, FiPhone } from 'react-icons/fi';

export const personalInfo = {
    name: 'Aakash G S',
    title: 'Software Engineer',
    location: 'Bangalore, India',
    email: 'aakashganesh13@gmail.com',
    phone: '+91 7530081957',
    linkedin: 'https://linkedin.com/in/aakash-g-s-2041a5194',
    github: '#', // Update with actual link
    bio: 'Software Engineer with 3 years of experience building scalable, high-performance web and mobile applications. Strong expertise in frontend and backend development, REST APIs, and performance optimization. Experienced in product-driven environments and cross-functional collaboration to deliver high-impact features.',
    shortBio: 'Building pixel-perfect, performant, and accessible digital experiences. Focused on creating scalable applications with modern technologies.',
    socialLinks: [
        { name: 'GitHub', icon: FiGithub, url: '#' },
        { name: 'LinkedIn', icon: FiLinkedin, url: 'https://linkedin.com/in/aakash-g-s-2041a5194' },
        { name: 'Email', icon: FiMail, url: 'mailto:aakashganesh13@gmail.com' },
        { name: 'Phone', icon: FiPhone, url: 'tel:+917530081957' }
    ],
    yearOfExperience: 3,
    numberOfProjects: 10,
    numberOfCompaniesWorked: 2,
};

export const workExperience = [
    {
        id: 1,
        company: 'Myntra Designs Private Ltd',
        position: 'Software Engineer',
        location: 'Bangalore, India',
        duration: 'Oct 2024 – Present',
        achievements: [
            'Improved PDP load performance by 30% through payload templatization, compression analysis and pagination',
            'Designed and implemented a recommendation widget (Regime) to group and surface related products',
            'Built product ranking indicators such as Bestseller tags',
            'Implemented concern tags and Maya pairing recommendations'
        ]
    },
    {
        id: 2,
        company: 'Tekion Corp',
        position: 'Associate Software Engineer',
        location: 'Bangalore, India',
        duration: 'Jan 2023 – Oct 2024',
        achievements: [
            'Delivered end-to-end features for Tekion mobile DMS version 3.0',
            'Built reusable core components and shared utilities',
            'Designed and implemented a tagging and notification system',
            'Collaborated with product, design, and backend teams'
        ]
    }
];

export const skills = {
    'Programming Languages': ['JavaScript', 'TypeScript', 'Python', 'Go (Golang)'],
    'Frontend': ['HTML5', 'CSS3', 'React', 'React Native', 'Redux', 'React Query', 'Tailwind CSS'],
    'Backend': ['Node.js', 'Express.js', 'Go (Golang)'],
    'Databases': ['MySQL', 'MongoDB'],
    'Core Competencies': ['Data Structures', 'Algorithms', 'Problem Solving', 'Full Stack Development']
};

export const projects = [
    {
        id: 1,
        title: 'Google Classroom Clone',
        description: 'Built a full-stack classroom management system with role-based access for teachers and students. Implemented CRUD operations, Excel-based grade uploads, and Google Sheets API integration.',
        techStack: ['MongoDB', 'Express', 'React', 'Node.js'],
        github: '#',
        liveDemo: null,
        image: '/images/projects/classroom.webp'
    },
    {
        id: 2,
        title: 'Image-Based Authentication System',
        description: 'Developed a facial recognition-based authentication system to replace traditional ID cards, improving security and user convenience.',
        techStack: ['Deep Learning', 'Python'],
        github: '#',
        liveDemo: null,
        image: '/images/projects/auth.webp'
    }
];

export const education = [
    {
        id: 1,
        institution: 'Coimbatore Institute of Technology',
        degree: 'B.E. Computer Science and Engineering',
        duration: '2019 – 2023',
        location: 'Coimbatore, Tamil Nadu',
        grade: 'CGPA: 8.45/10'
    },
    {
        id: 2,
        institution: "S T Xavier's Matric Hr Sec School",
        degree: 'Higher Secondary',
        duration: '2017',
        location: 'Tirunelveli, Tamil Nadu',
        grade: '91.08%'
    }
];

export const certifications = [
    {
        id: 1,
        name: 'Full Stack Web Development',
        issuer: 'Udemy',
        date: null
    },
    {
        id: 2,
        name: 'Backend Development and APIs',
        issuer: 'freeCodeCamp',
        date: null
    }
];
