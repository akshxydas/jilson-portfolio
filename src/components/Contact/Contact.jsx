import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Mail, MessageCircle, Send, Loader, CheckCircle, AlertCircle } from 'lucide-react';
import { personal } from '../../data';
import './Contact.css';

/* 
 * EmailJS Configuration Instructions:
 * 1. Sign up at https://www.emailjs.com/
 * 2. Add an Email Service (e.g., Gmail)
 * 3. Create an Email Template. Make sure template variables match names: {{from_name}}, {{from_email}}, {{message}}
 * 4. Replace the placeholders below with your actual IDs.
 */
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID";
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY";

const Contact = () => {
    const formRef = useRef();
    const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'

    // const sendEmail = (e) => {
    //     e.preventDefault();
    //     setStatus('loading');

    //     emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, EMAILJS_PUBLIC_KEY)
    //         .then((result) => {
    //             setStatus('success');
    //             formRef.current.reset();
    //             setTimeout(() => setStatus('idle'), 5000);
    //         }, (error) => {
    //             console.error(error.text);
    //             setStatus('error');
    //             setTimeout(() => setStatus('idle'), 5000);
    //         });
    // };

    // new Email method using make.com
    const sendEmail = async (e) => {
        e.preventDefault();
        setStatus('loading');

        const formData = new FormData(formRef.current);

        const data = {
            name: formData.get("from_name"),
            email: formData.get("from_email"),
            message: formData.get("message"),
        };

        try {
            const response = await fetch("https://hook.eu1.make.com/u95rvvdywej2ulja1mjswva1x9h1si31", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            if (response.ok) {
                setStatus('success');
                formRef.current.reset();
            } else {
                throw new Error("Failed");
            }
        } catch (error) {
            setStatus('error');
        }

        setTimeout(() => setStatus('idle'), 5000);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6 }}
                >
                    <div className="section-label">Get In Touch</div>
                    <h2 className="section-title left-align">
                        Let's <span>Connect</span>
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    className="contact-grid"
                >
                    {/* Left Column: Contact Info */}
                    <motion.div variants={itemVariants} className="contact-info">
                        <h3 className="contact-subtitle">Reach Out Directly</h3>
                        <p className="contact-desc">
                            I'm always open to discussing data science projects, creative collaborations, or potential opportunities.
                            Feel free to drop me an email or message on WhatsApp.
                        </p>

                        <a href={`mailto:${personal.email}`} className="contact-card email-card">
                            <div className="contact-icon-wrapper">
                                <Mail size={24} />
                            </div>
                            <div className="contact-card-content">
                                <p className="contact-label">Email Me At</p>
                                <p className="contact-value">{personal.email}</p>
                            </div>
                        </a>

                        <div className="whatsapp-container">
                            <a
                                href={`https://wa.me/${personal.whatsapp}?text=Hi%20Jilson!%20I%20came%20across%20your%20portfolio%20and%20would%20love%20to%20connect.`}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-whatsapp"
                            >
                                <MessageCircle size={20} /> Contact me on WhatsApp
                            </a>
                            <p className="whatsapp-note">Normally responds within a few hours.</p>
                        </div>
                    </motion.div>

                    {/* Right Column: Contact Form */}
                    <motion.div variants={itemVariants} className="contact-form-wrapper">
                        <form ref={formRef} onSubmit={sendEmail} className="contact-form">
                            <div className="form-group-row">
                                <div className="form-group">
                                    <label htmlFor="from_name">Name</label>
                                    <input type="text" id="from_name" name="from_name" required placeholder="John Doe" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="from_email">Email</label>
                                    <input type="email" id="from_email" name="from_email" required placeholder="john@example.com" />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea id="message" name="message" rows="5" required placeholder="Your message here..."></textarea>
                            </div>

                            <button
                                type="submit"
                                className={`btn-submit ${status === 'loading' ? 'loading' : ''}`}
                                disabled={status === 'loading' || status === 'success'}
                            >
                                {status === 'idle' && <><Send size={18} /> Send Message</>}
                                {status === 'loading' && <><Loader size={18} className="spin" /> Sending...</>}
                                {status === 'success' && <><CheckCircle size={18} /> Sent Successfully!</>}
                                {status === 'error' && <><AlertCircle size={18} /> Failed to Send</>}
                            </button>

                            {status === 'success' && (
                                <p className="status-message success">Thank you! I will get back to you soon.</p>
                            )}
                            {status === 'error' && (
                                <p className="status-message error">Something went wrong. Please try emailing directly.</p>
                            )}
                        </form>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
