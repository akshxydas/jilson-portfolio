import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Phone } from 'lucide-react';
import { personal } from '../../data';
import './About.css';

const About = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2, delayChildren: 0.1 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="about" className="section about-section">
            <div className="container">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    className="about-grid"
                >
                    {/* Left Column */}
                    <div className="about-left">
                        <motion.div variants={itemVariants} className="section-label">
                            Overview
                        </motion.div>
                        <motion.h2 variants={itemVariants} className="section-title left-align">
                            About <span>Me</span>
                        </motion.h2>

                        <motion.p variants={itemVariants} className="about-bio">
                            I am a passionate Data Scientist dedicated to solving complex problems through data.
                            With a strong foundation in Machine Learning and data analytics, I specialize in building end-to-end pipelines,
                            predictive models, and comprehensive visualizations that drive strategic decision-making.
                            Always eager to learn and adapt to new technologies, I strive to turn raw information into compelling stories.
                        </motion.p>

                        <motion.div variants={itemVariants} className="about-info-row">
                            <div className="info-item">
                                <MapPin className="info-icon" size={20} />
                                <span>{personal.location}</span>
                            </div>
                            <div className="info-item">
                                <Mail className="info-icon" size={20} />
                                <span>{personal.email}</span>
                            </div>
                            <div className="info-item">
                                <Phone className="info-icon" size={20} />
                                <span>{personal.phone}</span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column */}
                    <div className="about-right">
                        <motion.div variants={itemVariants} className="about-card">
                            <div className="avatar-container">
                                <div className="avatar-circle">
                                    <span>JSV</span>
                                </div>
                            </div>

                            <div className="stats-container">
                                <div className="stat-item">
                                    <h3 className="stat-number">2+</h3>
                                    <p className="stat-label">ML Projects</p>
                                </div>
                                <div className="stat-item">
                                    <h3 className="stat-number">5+</h3>
                                    <p className="stat-label">Technologies</p>
                                </div>
                                <div className="stat-item">
                                    <h3 className="stat-number">1</h3>
                                    <p className="stat-label">Certification</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
