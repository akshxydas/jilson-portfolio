import React, { useCallback } from 'react';
import Particles from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Github, Linkedin, ArrowDown } from 'lucide-react';
import { personal } from '../../data';
import './Hero.css';

const Hero = () => {
    const particlesInit = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    const particlesOptions = {
        background: {
            color: {
                value: 'transparent',
            },
        },
        fpsLimit: 60,
        interactivity: {
            events: {
                onHover: {
                    enable: true,
                    mode: 'grab',
                },
                resize: true,
            },
            modes: {
                grab: {
                    distance: 140,
                    links: {
                        opacity: 0.5,
                    },
                },
            },
        },
        particles: {
            color: {
                value: '#00e5ff',
            },
            links: {
                color: '#00e5ff',
                distance: 150,
                enable: true,
                opacity: 0.2,
                width: 1,
            },
            move: {
                direction: 'none',
                enable: true,
                outModes: {
                    default: 'bounce',
                },
                random: false,
                speed: 1,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 800,
                },
                value: 40,
            },
            opacity: {
                value: 0.3,
            },
            shape: {
                type: 'circle',
            },
            size: {
                value: { min: 1, max: 3 },
            },
        },
        detectRetina: true,
    };

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const childVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="hero" className="hero-section">
            <Particles id="tsparticles" init={particlesInit} options={particlesOptions} className="particles-canvas" />

            <div className="container hero-content">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="hero-text-wrapper"
                >
                    <motion.p variants={childVariants} className="hero-label">
                        Hi, my name is
                    </motion.p>

                    <motion.h1 variants={childVariants} className="hero-title">
                        Jilson Saji<br />
                        <span className="accent-text">Varghese</span>
                    </motion.h1>


                    <motion.div variants={childVariants} className="hero-badge">
                        <span className="pulse-dot"></span> Data Science | Freelancer
                    </motion.div>

                    <motion.p variants={childVariants} className="hero-bio">
                        Turning raw data into actionable insights.<br />
                        Machine Learning &middot; Python &middot; Data Visualization
                    </motion.p>

                    <motion.div variants={childVariants} className="hero-buttons">
                        <Link to="projects" smooth={true} duration={500} offset={-80} className="btn-solid">
                            View My Work
                        </Link>
                        <a href={personal.cv} download="Jilson_Saji_CV.pdf" className="btn-outline">
                            Download CV
                        </a>
                    </motion.div>

                    <motion.div variants={childVariants} className="hero-socials">
                        <a href={personal.github} target="_blank" rel="noreferrer" className="social-icon">
                            <Github size={24} />
                        </a>
                        <a href={personal.linkedin} target="_blank" rel="noreferrer" className="social-icon">
                            <Linkedin size={24} />
                        </a>
                    </motion.div>
                </motion.div>
            </div>

            <div className="scroll-indicator">
                <Link to="about" smooth={true} duration={500} offset={-80}>
                    <ArrowDown className="bounce" size={28} />
                </Link>
            </div>
        </section>
    );
};

export default Hero;
