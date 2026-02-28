import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award } from 'lucide-react';
import { experience, certifications } from '../../data';
import './Experience.css';

const Experience = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
    };

    const renderIcon = (iconName) => {
        switch (iconName) {
            case 'Briefcase':
                return <Briefcase size={20} />;
            case 'GraduationCap':
                return <GraduationCap size={20} />;
            default:
                return <Briefcase size={20} />;
        }
    };

    return (
        <section id="experience" className="section experience-section">
            <div className="container" style={{ maxWidth: '900px' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label" style={{ textAlign: 'center' }}>My Journey</div>
                    <h2 className="section-title">
                        Experience & <span>Education</span>
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="timeline"
                >
                    <div className="timeline-line"></div>

                    {experience.map((item, index) => (
                        <motion.div key={item.id} variants={itemVariants} className="timeline-item">
                            <div className="timeline-icon-wrap">
                                <div className={`timeline-icon ${item.type.toLowerCase()}`}>
                                    {renderIcon(item.icon)}
                                </div>
                            </div>

                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <span className="timeline-period">{item.period}</span>
                                    <span className={`timeline-badge ${item.type.toLowerCase()}`}>
                                        {item.type}
                                    </span>
                                </div>

                                <h3 className="timeline-role">{item.role}</h3>
                                <h4 className="timeline-org">{item.organization} — {item.location}</h4>

                                <ul className="timeline-desc">
                                    {item.description.map((descItem, i) => (
                                        <li key={i}>{descItem}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Certifications Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="certifications-wrapper"
                >
                    <h3 className="sub-section-title">
                        <Award size={28} className="sub-section-icon" /> Certifications
                    </h3>

                    <div className="certifications-grid">
                        {certifications.map((cert) => (
                            <div key={cert.id} className="cert-card">
                                <div className="cert-year">{cert.year}</div>
                                <h4 className="cert-title">{cert.title}</h4>
                                <p className="cert-issuer">{cert.issuer}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default Experience;
